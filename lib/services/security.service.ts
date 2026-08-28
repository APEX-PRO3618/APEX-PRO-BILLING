import { createClient } from "@/lib/supabase/client";

// ==============================================================================
// 1. SERVICE DE RATE LIMITING (5 ESSAIS PAR HEURE MAXIMUM)
// ==============================================================================

export interface RateLimitResult {
  allowed: boolean;
  attemptCount: number;
  remainingAttempts: number;
  resetInMinutes: number;
  error: string | null;
}

const MAX_ATTEMPTS_PER_HOUR = 5;
const WINDOW_DURATION_MS = 60 * 60 * 1000; // 1 heure en millisecondes

// Stockage mémoire local de secours (In-Memory Fallback)
const memoryRateLimits = new Map<
  string,
  { count: number; firstAttempt: number; lastAttempt: number }
>();

/**
 * Vérifie et enregistre une tentative d'action sensible (Connexion, Reset MDP, Inscription)
 * Limite stricte : 5 essais maximum par tranche de 1 heure
 */
export async function checkRateLimit(
  identifier: string,
  action: "login" | "signup" | "reset_password" = "login"
): Promise<RateLimitResult> {
  const cleanId = identifier.trim().toLowerCase();
  const key = `${action}:${cleanId}`;
  const now = Date.now();

  try {
    const supabase = createClient();
    const oneHourAgo = new Date(now - WINDOW_DURATION_MS).toISOString();

    // Recherche de l'entrée dans la table Supabase avec timeout de sécurité
    const { data: existing, error: fetchErr } = await Promise.race([
      supabase
        .from("auth_rate_limits")
        .select("*")
        .eq("identifier", cleanId)
        .eq("action", action)
        .gte("last_attempt_at", oneHourAgo)
        .order("last_attempt_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      new Promise<{ data: null; error: any }>((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), 1500)
      ),
    ]).catch(() => ({ data: null, error: true }));

    if (!fetchErr && existing) {
      const firstAttemptTime = new Date(existing.first_attempt_at).getTime();
      const elapsedMs = now - firstAttemptTime;

      // Si la fenêtre de 1 heure est encore active
      if (elapsedMs < WINDOW_DURATION_MS) {
        if (existing.attempt_count >= MAX_ATTEMPTS_PER_HOUR) {
          const resetInMinutes = Math.ceil(
            (WINDOW_DURATION_MS - elapsedMs) / (60 * 1000)
          );
          return {
            allowed: false,
            attemptCount: existing.attempt_count,
            remainingAttempts: 0,
            resetInMinutes,
            error: `Sécurité : Limite de ${MAX_ATTEMPTS_PER_HOUR} tentatives par heure atteinte. Veuillez patienter ${resetInMinutes} minute(s) avant de réessayer.`,
          };
        }

        // Incrémenter le compteur
        const newCount = existing.attempt_count + 1;
        try {
          await supabase
            .from("auth_rate_limits")
            .update({
              attempt_count: newCount,
              last_attempt_at: new Date(now).toISOString(),
            })
            .eq("id", existing.id);
        } catch {}

        return {
          allowed: true,
          attemptCount: newCount,
          remainingAttempts: Math.max(0, MAX_ATTEMPTS_PER_HOUR - newCount),
          resetInMinutes: Math.ceil(
            (WINDOW_DURATION_MS - elapsedMs) / (60 * 1000)
          ),
          error: null,
        };
      }
    }

    // Nouvelle tranche de 1 heure
    try {
      await supabase.from("auth_rate_limits").insert({
        identifier: cleanId,
        action,
        attempt_count: 1,
        first_attempt_at: new Date(now).toISOString(),
        last_attempt_at: new Date(now).toISOString(),
      });
    } catch {}

    return {
      allowed: true,
      attemptCount: 1,
      remainingAttempts: MAX_ATTEMPTS_PER_HOUR - 1,
      resetInMinutes: 60,
      error: null,
    };
  } catch {
    // Fallback mémoire en cas d'indisponibilité réseau
    const memEntry = memoryRateLimits.get(key);
    if (memEntry && now - memEntry.firstAttempt < WINDOW_DURATION_MS) {
      if (memEntry.count >= MAX_ATTEMPTS_PER_HOUR) {
        const resetInMinutes = Math.ceil(
          (WINDOW_DURATION_MS - (now - memEntry.firstAttempt)) / (60 * 1000)
        );
        return {
          allowed: false,
          attemptCount: memEntry.count,
          remainingAttempts: 0,
          resetInMinutes,
          error: `Sécurité : Limite de ${MAX_ATTEMPTS_PER_HOUR} tentatives par heure atteinte. Réessayez dans ${resetInMinutes} minute(s).`,
        };
      }
      memEntry.count += 1;
      memEntry.lastAttempt = now;
      return {
        allowed: true,
        attemptCount: memEntry.count,
        remainingAttempts: MAX_ATTEMPTS_PER_HOUR - memEntry.count,
        resetInMinutes: Math.ceil(
          (WINDOW_DURATION_MS - (now - memEntry.firstAttempt)) / (60 * 1000)
        ),
        error: null,
      };
    }

    memoryRateLimits.set(key, {
      count: 1,
      firstAttempt: now,
      lastAttempt: now,
    });
    return {
      allowed: true,
      attemptCount: 1,
      remainingAttempts: MAX_ATTEMPTS_PER_HOUR - 1,
      resetInMinutes: 60,
      error: null,
    };
  }
}

/**
 * Réinitialise le compteur de rate limit lors d'une authentification réussie
 */
export async function resetRateLimit(
  identifier: string,
  action: "login" | "signup" | "reset_password" = "login"
): Promise<void> {
  const cleanId = identifier.trim().toLowerCase();
  const key = `${action}:${cleanId}`;
  memoryRateLimits.delete(key);

  try {
    const supabase = createClient();
    await supabase
      .from("auth_rate_limits")
      .delete()
      .eq("identifier", cleanId)
      .eq("action", action);
  } catch (err) {
    console.warn("resetRateLimit warning:", err);
  }
}

// ==============================================================================
// 2. VALIDATION STRICTE CÔTÉ SERVEUR (INPUT SANITIZATION & SCHEMAS)
// ==============================================================================

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function sanitizeText(text: string): string {
  if (!text) return "";
  return text
    .trim()
    .replace(/<[^>]*>?/gm, "") // Supprime les balises HTML/Script (XSS)
    .replace(/['";\\]/g, (char) => `\\${char}`); // Échappe les caractères réservés SQL
}

export function validateEmail(email: string): boolean {
  if (!email) return false;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  if (!phone) return false;
  // Accepte les formats internationaux africains (+237, +225, +221, +243, etc.)
  const phoneRegex = /^\+?[0-9\s-]{8,20}$/;
  return phoneRegex.test(phone.trim());
}

export function validatePassword(password: string): {
  isValid: boolean;
  message?: string;
} {
  if (!password || password.length < 6) {
    return {
      isValid: false,
      message: "Le mot de passe doit comporter au moins 6 caractères.",
    };
  }
  return { isValid: true };
}

export function validateCompanyInput(data: {
  name?: string;
  email?: string;
  phone?: string;
  tvaRate?: number;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (data.name && data.name.trim().length < 2) {
    errors.name = "La raison sociale doit contenir au moins 2 caractères.";
  }

  if (data.email && !validateEmail(data.email)) {
    errors.email = "Format d'adresse email invalide.";
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = "Format de numéro de téléphone invalide.";
  }

  if (data.tvaRate !== undefined && (data.tvaRate < 0 || data.tvaRate > 50)) {
    errors.tvaRate = "Le taux de TVA doit être compris entre 0% et 50%.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateInvoiceInput(data: {
  clientName?: string;
  items?: Array<{ description: string; quantity: number; unitPrice: number }>;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.clientName || data.clientName.trim().length < 2) {
    errors.clientName = "Veuillez sélectionner ou saisir un client valide.";
  }

  if (!data.items || data.items.length === 0) {
    errors.items = "La facture doit contenir au moins une prestation.";
  } else {
    data.items.forEach((item, idx) => {
      if (!item.description || item.description.trim().length === 0) {
        errors[`item_${idx}_desc`] = `Ligne ${idx + 1} : Description requise.`;
      }
      if (item.quantity <= 0) {
        errors[`item_${idx}_qty`] = `Ligne ${idx + 1} : Quantité invalide.`;
      }
      if (item.unitPrice < 0) {
        errors[`item_${idx}_price`] = `Ligne ${idx + 1} : Prix unitaire invalide.`;
      }
    });
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
