# APEX-PRO BILLING — Agent Instructions & Design System Enforcement

Toutes les modifications de code, nouveaux composants et nouvelles pages créés dans ce dépôt DOIVENT STRICTEMENT suivre les règles du Design System établi sur le Dashboard.

## Règles Impératives du Design System

### 1. Structure & Layout
- Toutes les pages de l'application SaaS doivent être créées dans `app/(app)/[feature]/page.tsx` pour hériter du layout commun (Sidebar + Topbar).
- Conteneur de page : `<div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 px-4 sm:px-8 py-6 lg:py-8 animate-in fade-in duration-300">`.
- Design 100% responsive : support complet Desktop (`lg:`), Tablette et Mobile (`MobileNav` Drawer).

### 2. Esthétique & Tokens Visuels
- **Sidebar Sombre** : `#0F111A` avec bordure `#1E2235`, items arrondis `rounded-2xl`, état actif `bg-[#1E2337]` avec barre latérale indigo.
- **Cartes** : `Card` (`bg-white rounded-3xl p-6 border border-slate-100/80 shadow-card`). Cartes cliquables : `.card-hover`.
- **Badges de Statut** : Toujours utiliser `<StatusBadge status={status} />` (`paid` = émeraude, `sent` = ambre, `draft` = gris, `overdue` = rouge) avec puce `animate-pulse`.
- **Boutons** : Toujours utiliser `<Button>` de `@/components/ui/button` avec coins `rounded-2xl`.
- **Animations & CSS** : Utilisation obligatoire de `tailwindcss-animate` et `postcss.config.mjs`.

### 3. Règles Métier & Régionales (Afrique / Zones CEMAC, UEMOA & OHADA)
- **Zones Monétaires & Devises Africaines** : Prise en charge des devises africaines majeures (**FCFA XAF, FCFA XOF, GNF, CDF, RWF, MGA, MAD**). Formater avec `formatFCFA(amount)` ou `formatCompactFCFA(amount)` de `@/lib/utils/currency`. Montants arrondis à l'entier.
- **Menu Déroulant Pays / Devises** : Le sélecteur de pays dans les paramètres doit être encadré et préremplir automatiquement la devise et le taux légal de TVA du pays (ex: Cameroun 19.25%, Côte d'Ivoire/Sénégal 18%, RD Congo 16%, etc.).
- **Régime Fiscal & Cohérence de la TVA** : Le taux de TVA défini dans les paramètres entreprise doit être strictement aligné et répercuté entre l'en-tête de la facture et le récapitulatif financier.
- **Paramètres Entreprise & Dialog Box** : Toute modification des coordonnées ou de la fiscalité doit déclencher un Dialog Box de validation avant enregistrement et synchronisation globale (`localStorage`).
- **Dates** : Format français `JJ/MM/AAAA` via `formatDate(date)` de `@/lib/utils/date`.
- **Modes de Paiement** : Intégration prioritaire **MTN Mobile Money**, **Orange Money**, **Wave**, **Virement bancaire (Afriland First Bank, UBA, Ecobank, BOA...)**, et relances WhatsApp 1-clic.

### 4. Impression Facture & Export PDF Officiel OHADA
- **Masquage Navigation Web** : En mode impression (`@media print` / `print:hidden` / `no-print`), masquer obligatoirement la Sidebar, la Topbar, les boutons d'actions, le sélecteur de statuts et les alertes.
- **Pied de page Légal Visible** : Mentionner obligatoirement la raison sociale légale, le capital social, le RCCM, le NIF, le siège social et la mention de conformité à l'Acte Uniforme OHADA portant droit commercial général.

### 5. Typographie
- Police `Inter`. Titres `font-black text-slate-900 tracking-tight`.
- Numéros de factures et montants : police à chasse fixe `font-mono font-bold whitespace-nowrap` (ex: `INV-2026-0094`).