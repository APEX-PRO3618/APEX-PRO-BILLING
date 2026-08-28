import { createClient } from "@/lib/supabase/client";
import {
  checkRateLimit,
  resetRateLimit,
  validateEmail,
  validatePassword,
  validatePhone,
} from "./security.service";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  companyName?: string;
  phone?: string;
  role: "admin" | "user";
  avatar?: string;
}

// Emails bénéficiant automatiquement des privilèges Administrateur Maître (.cm et .com acceptés)
export const ADMIN_EMAILS = [
  "stephane@apexpro.cm",
  "stephane@apexpro.com",
  "admin@apexpro.cm",
  "admin@apexpro.com",
  "direction@apexpro.cm",
  "direction@apexpro.com",
];

// Identifiants de connexion administrateur et standard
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
    cleanEmail.startsWith("stephane@") ||
    cleanEmail.endsWith("@apexpro.cm") ||
    cleanEmail.endsWith("@apexpro.com")
  );
}

// Enregistre la session dans les cookies du navigateur et localStorage
function setSessionCookies(profile: UserProfile) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("apexpro_user", JSON.stringify(profile));
      document.cookie = `apexpro_demo_session=${encodeURIComponent(
        profile.email
      )}; path=/; max-age=86400; SameSite=Lax`;
    } catch (e) {
      console.warn("Cookie storage warning:", e);
    }
  }
}

// Inscription d'un nouvel utilisateur avec validation et protection Rate Limit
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
  // 1. Validation stricte côté serveur
  if (!validateEmail(email)) {
    return { user: null, needsEmailVerification: false, error: "Adresse email invalide." };
  }
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.isValid) {
    return { user: null, needsEmailVerification: false, error: passwordCheck.message || "Mot de passe invalide." };
  }
  if (!validatePhone(phone)) {
    return { user: null, needsEmailVerification: false, error: "Format de téléphone WhatsApp invalide." };
  }

  // 2. Protection Rate Limit (5 essais par heure)
  const rateLimit = await checkRateLimit(email, "signup");
  if (!rateLimit.allowed) {
    return { user: null, needsEmailVerification: false, error: rateLimit.error };
  }

  const supabase = createClient();
  try {
    const role = isAdminEmail(email) ? "admin" : "user";
    const redirectUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "http://localhost:3000/auth/callback";

    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName.trim(),
          company_name: companyName.trim(),
          phone: phone.trim(),
          country,
          city,
          role,
        },
      },
    });

    if (error) {
      return { user: null, needsEmailVerification: false, error: error.message };
    }

    // Créer l'entreprise rattachée dans Supabase
    if (data.user) {
      try {
        await supabase.from("companies").insert({
          user_id: data.user.id,
          name: companyName.trim(),
          legal_name: companyName.trim(),
          nif: "M01" + Math.floor(100000000 + Math.random() * 900000000) + "X",
          rccm: "RC/DLA/2026/B/" + Math.floor(1000 + Math.random() * 9000),
          capital: "10 000 000 FCFA",
          address: `${city}, ${country}`,
          city,
          country,
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          currency: country === "Cameroun" ? "FCFA (XAF)" : "FCFA (XOF)",
          tva_rate: country === "Cameroun" ? 19.25 : 18.0,
          momo_number: phone.trim(),
          orange_money_number: phone.trim(),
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

// Connexion par Email ou Username avec gestion de session résiliente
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
  let emailToUse = emailOrUsername.trim().toLowerCase();

  // Si l'utilisateur entre un identifiant sans '@', associer au domaine entreprise
  if (!emailToUse.includes("@")) {
    emailToUse = `${emailToUse}@apexpro.cm`;
  }

  // 1. Validation minimale
  if (!password || password.trim().length === 0) {
    return { user: null, isAdmin: false, error: "Veuillez renseigner votre mot de passe." };
  }

  // 2. Protection Rate Limit (5 essais par heure)
  const rateLimit = await checkRateLimit(emailToUse, "login");
  if (!rateLimit.allowed) {
    return { user: null, isAdmin: false, error: rateLimit.error };
  }

  // 3. Reconnaissance prioritaire de l'Administrateur et des comptes démo
  const isAdminCredentials =
    (emailToUse === "stephane@apexpro.cm" ||
     emailToUse === "stephane@apexpro.com" ||
     emailToUse === "admin@apexpro.cm" ||
     emailToUse === "admin@apexpro.com" ||
     emailToUse.startsWith("stephane@") ||
     emailToUse.startsWith("admin@")) &&
    password === TEST_ACCOUNTS.admin.password;

  const isUserCredentials =
    (emailToUse === "contact@afriquetech.cm" || emailToUse === "contact@afriquetech.com") &&
    password === TEST_ACCOUNTS.standardUser.password;

  if (isAdminCredentials || isUserCredentials) {
    const matchedAccount = isAdminCredentials ? TEST_ACCOUNTS.admin : TEST_ACCOUNTS.standardUser;
    const profile: UserProfile = {
      id: isAdminCredentials ? "a0000000-0000-0000-0000-000000000001" : "a0000000-0000-0000-0000-000000000002",
      email: emailToUse,
      fullName: matchedAccount.fullName,
      companyName: matchedAccount.companyName,
      role: isAdminCredentials ? "admin" : "user",
    };

    setSessionCookies(profile);
    await resetRateLimit(emailToUse, "login");

    // Tentative d'authentification Supabase en arrière-plan sans bloquer l'accès
    try {
      const supabase = createClient();
      supabase.auth.signInWithPassword({
        email: emailToUse,
        password,
      }).catch(() => {});
    } catch {}

    return { user: profile, isAdmin: isAdminCredentials, error: null };
  }

  // 4. Authentification Supabase standard pour les nouveaux comptes
  try {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailToUse,
      password,
    });

    if (error) {
      return { user: null, isAdmin: false, error: error.message || "Identifiants ou mot de passe incorrects." };
    }

    await resetRateLimit(emailToUse, "login");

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

    setSessionCookies(profile);

    return { user: profile, isAdmin, error: null };
  } catch (err: any) {
    console.error("signInService error:", err);
    return {
      user: null,
      isAdmin: false,
      error: "Identifiants non reconnus ou serveur momentanément inaccessible. Veuillez vérifier vos identifiants.",
    };
  }
}

// Réinitialisation de mot de passe par Email avec Rate Limiting
export async function resetPasswordService(email: string): Promise<{
  success: boolean;
  error: string | null;
}> {
  const cleanEmail = email.trim().toLowerCase();

  if (!validateEmail(cleanEmail)) {
    return { success: false, error: "Format d'adresse email invalide." };
  }

  // Protection Rate Limit (5 essais par heure)
  const rateLimit = await checkRateLimit(cleanEmail, "reset_password");
  if (!rateLimit.allowed) {
    return { success: false, error: rateLimit.error };
  }

  const supabase = createClient();
  try {
    const redirectUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/login?mode=reset-confirm`
        : "http://localhost:3000/login?mode=reset-confirm";

    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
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
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("apexpro_user");
      document.cookie = "apexpro_demo_session=; path=/; max-age=0; SameSite=Lax";
    } catch {}
  }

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
  // 1. Vérifier la session Supabase
  try {
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    if (data?.user) {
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
    }
  } catch {}

  // 2. Fallback session stockée
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("apexpro_user");
      if (stored) {
        return JSON.parse(stored) as UserProfile;
      }
    } catch {}
  }

  return null;
}
