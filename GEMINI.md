# APEX-PRO BILLING AFRICA — Guide Technique, Architecture & Règles IA

Ce document constitue la référence officielle du projet **APEX-PRO BILLING**. Il résume la vision du produit, l'ensemble des fonctionnalités implémentées, l'architecture logicielle, les choix technologiques et stylistiques, ainsi que les instructions impératives destinées aux futurs modèles d'intelligence artificielle amenés à intervenir sur ce dépôt.

---

## 1. 🎯 Présentation Générale de l'Application

**APEX-PRO BILLING** est une solution logicielle SaaS de facturation, gestion commerciale et conformité fiscale conçue spécifiquement pour les entrepreneurs, dirigeants de PME, consultants et commerçants du continent africain, en particulier au sein des zones économiques **OHADA**, **CEMAC** et **UEMOA**.

L'application répond aux réalités économiques et administratives locales :
- Facturation en monnaies locales africaines (**FCFA XAF**, **FCFA XOF**, **GNF**, **CDF**, **RWF**, **MGA**, **MAD**), avec montants arrondis à l'entier (sans centimes/décimales).
- Prise en compte immédiate des canaux d'encaissement incontournables : **MTN Mobile Money**, **Orange Money**, **Wave**, **Virements Bancaires** (Afriland First Bank, Ecobank, UBA, BOA...).
- Conformité rigoureuse avec les règles de facturation et de déclaration fiscale de l'**Acte Uniforme OHADA** portant droit commercial général.
- Relances clients instantanées en 1 clic via **WhatsApp Business**.

---

## 2. 🚀 Fonctionnalités Clés Implémentées

### A. Tableau de Bord Financier Interactif (`/dashboard`)
- **4 StatCards Métriques** : Chiffre d'affaires facturé, Encaissements réalisés, Factures en attente/impayées, et Taux de recouvrement en temps réel.
- **Graphique Comparatif Bimensuel** : BarChart dynamique comparant CA Facturé vs Montants Réellement Encaissés.
- **Répartition des Moyens de Règlement** : Graphique Donut illustrant la prédominance du Mobile Money (MTN MoMo, Orange Money) et des virements bancaires.
- **Registre des Dernières Factures & Relances 1-Clic** : Tableau synthétique avec statut, montants en FCFA et bouton de relance WhatsApp automatique.

### B. Gestion Complète des Factures (`/invoices`, `/invoices/new`, `/invoices/[id]`, `/invoices/[id]/edit`)
- **Création & Édition Dynamique** : Sélection du client avec prévisualisation du NIF et de l'adresse, ajout/suppression de lignes de prestation à la volée, calcul instantané du sous-total HT, de la TVA OHADA et du Total Net à Payer (TTC).
- **Registre Filtrable** : Recherche instantanée par nom de client ou numéro de facture, onglets de filtrage par statut (*Toutes, Payées, Envoyées, En retard, Brouillons*).
- **Aperçu Officiel OHADA & Export PDF / Impression** :
  - Mise en page fidèle au papier à en-tête professionnel.
  - Masquage automatique de tous les composants web à l'impression (`@media print` : Sidebar, Topbar, boutons d'actions masqués).
  - Pied de page légal toujours visible avec Raison Sociale, Capital Social, RCCM, NIF et mention de conformité OHADA.
  - Sélecteur de statut interactif et modal de confirmation de suppression.

### C. Devis & Factures Proformas (`/quotes`)
- Registre des propositions commerciales avec date d'émission et date de validité.
- Suivi du taux de conversion des devis en commandes fermes.
- Bouton d'action rapide pour **convertir un devis en facture finale en 1 clic**.

### D. Portefeuille Clients (`/clients`)
- Répertoire complet des entreprises et partenaires clients.
- Modal interactif d'ajout et de modification des coordonnées (Raison sociale, NIF, Téléphone, Email, Ville).
- Accès direct pour émettre une nouvelle facture pour un client sélectionné.

### E. Suivi des Encaissements & Passerelles Mobile Money (`/payments`)
- Journal des transactions classées par canal de paiement (MTN MoMo, Orange Money, Wave, Virement Afriland).
- Badges de référence de transaction et totaux des encaissements certifiés.

### F. Rapports Fiscaux & Déclaration TVA OHADA (`/reports`)
- Calcul de l'assiette imposable : CA Hors Taxes, TVA Collectée (18%), TVA Déductible sur achats, et Net TVA exigible à déclarer à la Direction Générale des Impôts (DGI).
- Historique mensuel des déclarations avec statut fiscal et export Excel / PDF.

### G. Paramètres Entreprise & Sélecteur de Zones Africaines (`/settings`)
- **Menu Déroulant Encadré Haute Visibilité** : Sélection intuitive par pays ou zone monétaire (Zone CEMAC Franc CFA XAF, Zone UEMOA Franc CFA XOF, Guinée GNF, RD Congo CDF, Rwanda RWF, Madagascar MGA, Maroc MAD).
- **Pré-remplissage Automatique** : La sélection d'un pays préconfigure immédiatement la devise active et le taux standard légal de TVA (ex: Cameroun 19.25%, Côte d'Ivoire 18%, etc.).
- **Dialog Box de Validation & Confirmation** : Boîte de dialogue sécurisée avant enregistrement garantissant la synchronisation immédiate sur toutes les factures.
- **Comptes Marchands & Coordonnées Bancaires** : Configuration des numéros marchands MTN MoMo, Orange Money, Banque et IBAN/RIB.

### H. Support Dédié & FAQ Régionale (`/support`)
- Foire aux questions sur la facturation OHADA et le Mobile Money.
- Bouton de contact direct avec l'équipe support sur WhatsApp (+237).

---

## 3. 📂 Structure des Fichiers du Projet

```text
APEX-PRO BILLING/
├── app/
│   ├── (app)/                       # Shell applicatif avec Sidebar et Topbar partagées
│   │   ├── layout.tsx               # Layout commun avec BillingProvider et MobileNav
│   │   ├── dashboard/page.tsx       # Tableau de bord financier principal
│   │   ├── invoices/
│   │   │   ├── page.tsx             # Registre et liste des factures
│   │   │   ├── new/page.tsx         # Page d'émission d'une nouvelle facture
│   │   │   └── [id]/
│   │   │       ├── page.tsx         # Vue détaillée officielle OHADA & impression PDF
│   │   │       └── edit/page.tsx    # Modification d'une facture existante
│   │   ├── clients/page.tsx         # Gestion du portefeuille clients & modal
│   │   ├── quotes/page.tsx          # Gestion des devis & conversion en facture
│   │   ├── payments/page.tsx        # Journal des paiements Mobile Money & banque
│   │   ├── reports/page.tsx         # Déclarations fiscales et TVA OHADA
│   │   ├── settings/page.tsx        # Paramètres entreprise, dropdown pays & dialog box
│   │   └── support/page.tsx         # FAQ fiscale et assistance WhatsApp
│   ├── favicon.ico
│   ├── globals.css                  # Directives Tailwind, styles d'impression @media print
│   └── layout.tsx                   # Layout racine HTML & polices Inter
│
├── components/
│   ├── invoices/
│   │   └── InvoiceForm.tsx          # Formulaire réutilisable création/édition de facture
│   ├── layout/
│   │   ├── MobileNav.tsx            # Tiroir de navigation mobile responsive
│   │   ├── Sidebar.tsx              # Sidebar sombre (#0F111A) avec surbrillance active
│   │   └── Topbar.tsx               # Barre supérieure avec profil et devise dynamique
│   └── ui/
│       ├── badge.tsx                # Badges de statut (StatusBadge) avec pulse
│       ├── button.tsx               # Boutons interactifs avec tokens rounded-2xl
│       └── card.tsx                 # Cartes blanches rounded-3xl avec shadow-card
│
├── lib/
│   ├── mock-data/
│   │   └── dashboard-data.ts        # Données de démarrage et types de base
│   ├── store/
│   │   └── billing-store.tsx        # Store réactif (React Context) + persistance localStorage
│   └── utils/
│       ├── cn.ts                    # Utilitaire de fusion de classes Tailwind
│       ├── currency.ts              # Formatage monétaire FCFA / devises africaines
│       └── date.ts                  # Formatage de dates en français (JJ/MM/AAAA)
│
├── public/                          # Assets statiques et images
├── .agents/rules/
│   └── design-system.md             # Checklist et spécifications détaillées du design system
├── AGENTS.md                        # Directives pour agents IA de codage
├── GEMINI.md                        # Le présent document de référence
├── package.json                     # Dépendances et scripts de build
├── postcss.config.mjs               # Configuration PostCSS
├── tailwind.config.ts               # Configuration Tailwind, couleurs et animations
└── tsconfig.json                    # Configuration TypeScript stricte
```

---

## 4. 🛠️ Technologies Utilisées

| Domaine | Technologie | Justification |
| :--- | :--- | :--- |
| **Framework Web** | Next.js 14 (App Router) | Rendu hybride rapide, routage basé sur les dossiers, optimisation SEO |
| **Langage** | TypeScript (Strict) | Typage statique intégral de l'état financier, des clients et des factures |
| **Styling & CSS** | Tailwind CSS 3.4 | Classes utilitaires, design system token-based ultra-précis |
| **Animations** | `tailwindcss-animate` | Micro-animations douces (`animate-in`, `fade-in`, hover translation) |
| **Icônes** | Lucide React | Bibliothèque d'icônes vectorielles modernes et cohérentes |
| **Graphiques** | Recharts | Visualisations interactives (BarChart bicolore, PieChart donut) |
| **Gestion d'État** | React Context API | Store réactif centralisé (`BillingProvider`) |
| **Persistance** | HTML5 `localStorage` | Sauvegarde locale permanente des factures, clients et coordonnées |

---

## 5. 🎨 Décisions de Design & Design System

1. **Thème Bicolore Contrasté & Premium** :
   - **Sidebar Sombre Fixe** : Teinte `#0F111A`, bordures fines `#1E2235`, items arrondis `rounded-2xl`, surbrillance active `bg-[#1E2337]` avec barre latérale indigo lumineuse.
   - **Zone de Contenu Épurée** : Fond `#F8FAFC`, cartes blanches `#FFFFFF` très arrondies (`rounded-3xl`), bordure subtile `border-slate-100/80` et ombre douce `shadow-card`.
2. **Typographie Hybride** :
   - Titres et textes : Police `Inter`, graisses fortes (`font-black text-slate-900 tracking-tight`).
   - Numéros de factures, devis et montants financiers : Police monospace `font-mono font-bold whitespace-nowrap` pour un alignement comptable sans bavure.
3. **Badges de Statut à Puce Animée (`StatusBadge`)** :
   - `paid` (Payée) : Vert émeraude `bg-emerald-50 text-emerald-700 border-emerald-200` + puce pulsante `bg-emerald-500`.
   - `sent` (Envoyée) : Ambre `bg-amber-50 text-amber-700 border-amber-200` + puce `bg-amber-500`.
   - `overdue` (En retard) : Rouge vif `bg-rose-50 text-rose-700 border-rose-200` + puce `bg-rose-500`.
   - `draft` (Brouillon) : Gris ardoise `bg-slate-50 text-slate-600 border-slate-200` + puce `bg-slate-400`.
4. **Mise en Page d'Impression & Export PDF (`@media print`)** :
   - Masquage obligatoire de tous les éléments d'interface web (`print:hidden`, `no-print`).
   - Format de page A4 portrait standard avec pied de page légal complet.

---

## 6. 🤖 Instructions Strictes pour les Futurs Modèles IA

Toute future modification ou extension de cette application **DOIT STRICTEMENT RESPECTER** les règles suivantes :

1. **Règles Monétaires Invariables** :
   - **JAMAIS de dollars ($) ou d'euros (€)** dans le code ou l'interface.
   - Toujours utiliser `formatFCFA(amount)` ou `formatCompactFCFA(amount)` de `@/lib/utils/currency`.
   - Montants toujours arrondis à l'entier le plus proche (pas de décimales).
2. **Synchronisation Absolue de la TVA** :
   - Le taux de TVA défini dans `company.tvaRate` ou `invoice.taxRate` doit être **strictement identique** entre l'en-tête de la facture (`Régime & Devise`), le tableau des prestations, la ligne du récapitulatif (`TVA OHADA (X%) :`) et le total Net à Payer (TTC).
3. **Emplacement des Pages SaaS** :
   - Toutes les nouvelles pages applicatives doivent être créées dans `app/(app)/[feature]/page.tsx` afin d'hériter automatiquement de la Sidebar et de la Topbar.
4. **Persistance & Store Centralisé** :
   - Ne jamais court-circuiter `useBilling()`. Toute création, modification ou suppression de facture, client ou paramètre doit passer par les fonctions du store (`addInvoice`, `updateInvoice`, `updateCompany`, etc.) pour maintenir la persistance `localStorage`.
5. **Composants d'Interface Homologués** :
   - Toujours utiliser `<Button>` de `@/components/ui/button`, `<Card>` de `@/components/ui/card`, et `<StatusBadge>` de `@/components/ui/badge`. Ne pas créer de boutons avec des styles ad-hoc divergents.
6. **Impression & PDF** :
   - S'assurer que tout nouvel élément interactif ou bouton ajouté sur une page de facture/devis inclut les classes `no-print` et `print:hidden`.
