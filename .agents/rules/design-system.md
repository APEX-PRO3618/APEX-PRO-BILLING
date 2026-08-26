# APEX-PRO BILLING — Global Design System & Component Guidelines

Toutes les pages, vues, composants et formulaires créés pour ce projet **DOIVENT STRICTEMENT RESPECTER** le Design System, les tokens CSS, la typographie, les espacements, les conventions monétaires et les patterns d'interaction établis sur le **Dashboard**.

---

## 1. 🏛️ Architecture & Layout Global

1. **Shell Applicatif Unifié (`app/(app)/*`)** :
   - Toutes les pages métier (Factures, Clients, Paramètres, Devis, Paiements, Rapports) doivent se trouver sous `app/(app)/` et utiliser le layout racine composé de la **Sidebar sombre fixe** à gauche et de la **Topbar claire** en haut.
   - Conteneur principal : `<div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 px-4 sm:px-8 py-6 lg:py-8">`.
   - Animation d'entrée de page : ajouter systématiquement `className="space-y-6 sm:space-y-8 animate-in fade-in duration-300"` sur le conteneur racine de chaque page.

2. **Responsivité 100% Mobile-First** :
   - Sur Desktop (`lg:`) : Sidebar sombre affichée en permanence (`w-72`).
   - Sur Mobile / Tablette (`< lg`) : Sidebar masquée et accessible via le bouton hamburger de la Topbar ouvrant le tiroir `MobileNav` avec backdrop flouté (`backdrop-blur-sm`).
   - Les grilles doivent toujours être progressives : `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`.

---

## 2. 🎨 Thème Visuel, Couleurs & Tokens

### A. Sidebar Sombre (`#0F111A`)
- **Fond Sidebar** : `#0F111A` avec bordure `#1E2235`.
- **Items de navigation normaux** : `text-slate-400 hover:text-slate-200 hover:bg-[#161926] rounded-2xl px-3.5 py-2.5 text-sm font-medium`.
- **Item de navigation actif** : `bg-[#1E2337] text-white font-semibold shadow-inner shadow-black/20 rounded-2xl` avec indicateur vertical gauche indigo (`w-1 bg-indigo-500 rounded-r-full`).
- **Badges Sidebar** : `px-2 py-0.5 text-[11px] font-semibold rounded-full`.

### B. Zone de Contenu Claire & Moderne
- **Fond de page** : `#F8FAFC` (Slate 50 ultra-épuré).
- **Cartes Conteneurs (`Card`)** : Fond blanc `#FFFFFF`, coins très arrondis `rounded-3xl`, padding `p-6`, bordure fine `border border-slate-100/80`, ombre douce `shadow-card`.
- **Effet de survol sur cartes cliquables** : Utiliser la classe `.card-hover` (`hover:-translate-y-0.5 transition-all duration-200 hover:shadow-elevated`).

### C. Statuts & Badges Pilules (`StatusBadge`)
Toujours utiliser le composant `<StatusBadge status={...} />` avec puce animée (`animate-pulse`) :
- **Payée (`paid`)** : Fond vert émeraude clair `bg-emerald-50 text-emerald-700 border-emerald-200/80`, dot `bg-emerald-500`.
- **Envoyée / En attente (`sent`)** : Fond orange ambré `bg-amber-50 text-amber-700 border-amber-200/80`, dot `bg-amber-500`.
- **Brouillon (`draft`)** : Fond gris ardoise `bg-slate-50 text-slate-600 border-slate-200/80`, dot `bg-slate-400`.
- **En retard (`overdue`)** : Fond rouge corail `bg-rose-50 text-rose-700 border-rose-200/80`, dot `bg-rose-500`.

---

## 3. 💰 Monnaie, Zones Africaines & Règles Régionales

1. **Zones Monétaires Africaines** :
   - Support complet de la **Zone CEMAC** (FCFA XAF - Cameroun, Gabon, Congo, Tchad, Guinée Équatoriale, Centrafrique), **Zone UEMOA** (FCFA XOF - Côte d'Ivoire, Sénégal, Bénin, Togo, Burkina Faso, Mali, Niger, Guinée-Bissau) et autres pays (GNF, CDF, RWF, MGA, MAD).
   - Menu déroulant dédié dans les paramètres avec encadrement renforcé et préremplissage automatique de la devise et du taux légal de TVA du pays.
   - Formatage : `formatFCFA(amount)` ou `formatCompactFCFA(amount)` depuis `@/lib/utils/currency` (arrondi à l'entier).

2. **Régime Fiscal & Cohérence de la TVA** :
   - Le taux de TVA appliqué doit être **100% synchronisé** entre l'en-tête de la facture, les lignes de prestation, le récapitulatif financier et les paramètres de l'entreprise.

3. **Paramètres Entreprise & Dialog Box de Validation** :
   - Toute mise à jour des coordonnées d'entreprise ou de fiscalité doit ouvrir un Dialog Box récapitulatif pour confirmation avant sauvegarde dans le store réactif (`localStorage`).

4. **Modes de Paiement Africains** :
   - **MTN Mobile Money**, **Orange Money**, **Wave**, **Virement Bancaire (Afriland First Bank, UBA...)** et relances directes WhatsApp.

---

## 4. 🖨️ Impression Facture & Export PDF Conforme OHADA

1. **Masquage Navigation Web** :
   - Les éléments d'interface Web (Sidebar, Topbar, boutons de retour, switcher de statut, boutons Modifier/Supprimer et alertes WhatsApp) doivent obligatoirement posséder les classes `no-print` et `print:hidden`.
2. **Pied de page Légal Complet** :
   - Le pied de page de la facture doit afficher distinctement le capital social, le RCCM, le NIF, l'adresse du siège social et la mention de conformité à l'Acte Uniforme OHADA portant droit commercial général.
