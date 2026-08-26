/**
 * Formate une date au format français standard (JJ/MM/AAAA)
 * 
 * @param dateInput - Date string (ex: "2026-08-26") ou objet Date
 * @returns Chaîne formatée (ex: "26/08/2026")
 */
export function formatDate(dateInput: string | Date | null | undefined): string {
  if (!dateInput) return "-";
  
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return "-";

  const day = d.getDate().toString().padStart(2, "0");
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Formate une date au format lisible (ex: "26 août 2026")
 */
export function formatLongDate(dateInput: string | Date | null | undefined): string {
  if (!dateInput) return "-";
  
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return "-";

  const months = [
    "janv.", "févr.", "mars", "avr.", "mai", "juin",
    "juil.", "août", "sept.", "oct.", "nov.", "déc."
  ];

  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}
