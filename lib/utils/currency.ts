/**
 * Formate un montant numérique en devise FCFA (XOF / XAF).
 * En Afrique de l'Ouest et Centrale, les montants en FCFA ne comportent pas de centimes
 * et utilisent des espaces fines insécables comme séparateurs de milliers.
 * 
 * @param amount - Montant numérique (ex: 250000)
 * @param showSymbol - Inclure ou non le suffixe "FCFA" (par défaut true)
 * @returns Chaîne formatée (ex: "250 000 FCFA")
 */
export function formatFCFA(amount: number | null | undefined, showSymbol: boolean = true): string {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return showSymbol ? "0 FCFA" : "0";
  }

  // Arrondi à l'entier le plus proche pour le FCFA usuel
  const rounded = Math.round(amount);
  
  // Formatage avec séparateur de milliers espace insécable
  const formatted = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return showSymbol ? `${formatted} FCFA` : formatted;
}

/**
 * Formate un grand montant sous forme abrégée (ex: 12.5M FCFA ou 850K FCFA) pour les graphiques et badges compacts
 */
export function formatCompactFCFA(amount: number): string {
  if (Math.abs(amount) >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(1).replace(".0", "")}M FCFA`;
  }
  if (Math.abs(amount) >= 1_000) {
    return `${(amount / 1_000).toFixed(0)}K FCFA`;
  }
  return formatFCFA(amount);
}
