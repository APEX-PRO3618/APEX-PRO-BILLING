import { createClient } from "@/lib/supabase/client";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  companyName?: string;
  phone?: string;
  role: "admin" | "user";
  avatar?: string;
}

// Emails bénéficiant automatiquement des privilèges Administrateur Maître
export const ADMIN_EMAILS = [
  "stephane@apexpro.cm",
  "admin@apexpro.cm",
  "direction@apexpro.cm",
];

// Identifiants de test prêts à l'emploi pour tests locaux
export const TEST_ACCOUNTS = {
  admin: {
    email: "stephane@apexpro.cm",
    password: "ApexAdmin2026!",
    fullName: "Stéphane N'Diaye (Admin)",
    companyName: "Apex Pro Solutions Cameroun SARL",
    role: "admin" as const,
  },
  standardUser: {
    email: "contact@afriquetech.cm",
    password: "AfriqueTech2026!",
    fullName: "Jean-Paul Mbarga",
    companyName: "Afrique Tech Innovations SARL",
    role: "user" as const,
  },
};

export function isAdminEmail(email: string): boolean {
  if (!email) return false;
  const cleanEmail = email.trim().toLowerCase();
  return (
    ADMIN_EMAILS.includes(cleanEmail) ||
    cleanEmail.startsWith("admin@") ||
    cleanEmail.endsWith("@apexpro.cm")
  );
}

// Inscription d'un nouvel utilisateur avec métadonnées d'entreprise
export async function signUpService({
  email,
  password,
  fullName,
  companyName,
  phone,
  country = "Cameroun",
  city = "Douala",
}: {
  email: string;
  password: string;
  fullName: string;
  companyName: string;
  phone: string;
  country?: string;
  city?: string;
}): Promise<{
  user: any | null;
  needsEmailVerification: boolean;
  error: string | null;
}> {
  const supabase = createClient();
  try {
    const role = isAdminEmail(email) ? "admin" : "user";
    const redirectUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "http://localhost:3000/auth/callback";

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName,
          company_name: companyName,
          phone,
          country,
          city,
          role,
        },
      },
    });

    if (error) {
      return { user: null, needsEmailVerification: false, error: error.message };
    }

    // Créer également l'entreprise rattachée si Supabase retourne un ID utilisateur
    if (data.user) {
      try {
        await supabase.from("companies").insert({
          user_id: data.user.id,
          name: companyName,
          legal_name: companyName,
          nif: "M01" + Math.floor(100000000 + Math.random() * 900000000) + "X",
          rccm: "RC/DLA/2026/B/" + Math.floor(1000 + Math.random() * 9000),
          capital: "10 000 000 FCFA",
          address: `${city}, ${country}`,
          city,
          country,
          email,
          phone,
          currency: country === "Cameroun" ? "FCFA (XAF)" : "FCFA (XOF)",
          tva_rate: country === "Cameroun" ? 19.25 : 18.0,
          momo_number: phone,
          orange_money_number: phone,
        });
      } catch (companyErr) {
        console.warn("Auto-company creation warning:", companyErr);
      }
    }

    const needsEmailVerification = !data.session;
    return { user: data.user, needsEmailVerification, error: null };
  } catch (err: any) {
    console.error("signUpService error:", err);
    return { user: null, needsEmailVerification: false, error: err.message || "Erreur lors de l'inscription." };
  }
}

// Connexion par Email ou Username
export async function signInService({
  emailOrUsername,
  password,
}: {
  emailOrUsername: string;
  password: string;
}): Promise<{
  user: UserProfile | null;
  isAdmin: boolean;
  error: string | null;
}> {
  const supabase = createClient();
  try {
    let emailToUse = emailOrUsername.trim();

    // Si l'utilisateur entre un identifiant sans '@', associer au domaine de l'entreprise
    if (!emailToUse.includes("@")) {
      emailToUse = `${emailToUse}@apexpro.cm`;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailToUse,
      password,
    });

    if (error) {
      // Fallback local pour les comptes de test immédiats en cas d'erreur de serveur distant
      if (
        (emailToUse === TEST_ACCOUNTS.admin.email && password === TEST_ACCOUNTS.admin.password) ||
        (emailToUse === TEST_ACCOUNTS.standardUser.email && password === TEST_ACCOUNTS.standardUser.password)
      ) {
        const testUser =
          emailToUse === TEST_ACCOUNTS.admin.email ? TEST_ACCOUNTS.admin : TEST_ACCOUNTS.standardUser;
        const profile: UserProfile = {
          id: "test_" + Date.now(),
          email: testUser.email,
          fullName: testUser.fullName,
          companyName: testUser.companyName,
          role: testUser.role,
        };
        return { user: profile, isAdmin: testUser.role === "admin", error: null };
      }

      return { user: null, isAdmin: false, error: error.message };
    }

    const user = data.user;
    const isAdmin = isAdminEmail(user?.email || "");

    const profile: UserProfile = {
      id: user?.id || "",
      email: user?.email || "",
      fullName: user?.user_metadata?.full_name || (isAdmin ? "Stéphane N'Diaye (Admin)" : "Utilisateur ApexPro"),
      companyName: user?.user_metadata?.company_name || "Apex Pro Solutions",
      phone: user?.user_metadata?.phone || "",
      role: isAdmin ? "admin" : "user",
    };

    return { user: profile, isAdmin, error: null };
  } catch (err: any) {
    console.error("signInService error:", err);
    return { user: null, isAdmin: false, error: err.message || "Erreur de connexion." };
  }
}

// Réinitialisation de mot de passe par Email
export async function resetPasswordService(email: string): Promise<{
  success: boolean;
  error: string | null;
}> {
  const supabase = createClient();
  try {
    const redirectUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/login?mode=reset-confirm`
        : "http://localhost:3000/login?mode=reset-confirm";

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: redirectUrl,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  } catch (err: any) {
    console.error("resetPasswordService error:", err);
    return { success: false, error: err.message || "Impossible d'envoyer l'email de réinitialisation." };
  }
}

// Déconnexion
export async function signOutService(): Promise<{ error: string | null }> {
  const supabase = createClient();
  try {
    const { error } = await supabase.auth.signOut();
    if (error) return { error: error.message };
    return { error: null };
  } catch (err: any) {
    console.error("signOutService error:", err);
    return { error: err.message || "Erreur lors de la déconnexion." };
  }
}

// Récupération de la session courante
export async function getCurrentUserService(): Promise<UserProfile | null> {
  const supabase = createClient();
  try {
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;

    const user = data.user;
    const isAdmin = isAdminEmail(user.email || "");

    return {
      id: user.id,
      email: user.email || "",
      fullName: user.user_metadata?.full_name || (isAdmin ? "Stéphane N'Diaye (Admin)" : "Utilisateur ApexPro"),
      companyName: user.user_metadata?.company_name || "Apex Pro Solutions",
      phone: user.user_metadata?.phone || "",
      role: isAdmin ? "admin" : "user",
    };
  } catch {
    return null;
  }
}
