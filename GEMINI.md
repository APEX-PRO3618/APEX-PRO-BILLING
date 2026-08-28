# APEX-PRO BILLING AFRICA — Guide Technique, Architecture & Règles IA

Ce document constitue la référence officielle du projet **APEX-PRO BILLING**. Il résume la vision du produit, l'ensemble des fonctionnalités implémentées, l'architecture logicielle, les choix technologiques et stylistiques, ainsi que les instructions impératives destinées aux futurs modèles d'intelligence artificielle amenés à intervenir sur ce dépôt.

---

## 1. 🎯 Présentation Générale de l'Application

**APEX-PRO BILLING** est une solution logicielle SaaS **Full-Stack** de facturation, gestion commerciale et conformité fiscale conçue spécifiquement pour les entrepreneurs, dirigeants de PME, consultants et commerçants du continent africain, en particulier au sein des zones économiques **OHADA**, **CEMAC** et **UEMOA**.

L'application répond aux réalités économiques et administratives locales :
- **Base de données PostgreSQL Supabase en direct** : Persistance intégrale en temps réel de l'entreprise, des clients, factures, prestations, devis et paiements.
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
- **Badge Live Database** : Indicateur `PostgreSQL Supabase` certifiant la liaison en direct avec la base de données distante.

### B. Gestion Complète des Factures (`/invoices`, `/invoices/new`, `/invoices/[id]`, `/invoices/[id]/edit`)
- **Création & Édition Dynamique Full-Stack** : Sélection du client, ajout/suppression de lignes, calcul instantané du sous-total HT, TVA et Net à Payer (TTC) sauvegardés dans Supabase (`invoices` + `invoice_items`).
- **Registre Filtrable** : Recherche instantanée par nom de client ou numéro de facture, onglets de filtrage par statut (*Toutes, Payées, Envoyées, En retard, Brouillons*).
- **Aperçu Officiel OHADA & Export PDF / Impression** :
  - Mise en page fidèle au papier à en-tête professionnel.
  - Masquage automatique de tous les composants web à l'impression (`@media print` : Sidebar, Topbar, boutons d'actions masqués).
  - Pied de page légal toujours visible avec Raison Sociale, Capital Social, RCCM, NIF et mention de conformité OHADA.

### C. Devis & Factures Proformas (`/quotes`)
- Registre des propositions commerciales et conversion en facture en 1 clic.

### D. Portefeuille Clients (`/clients`)
- Répertoire complet des entreprises et partenaires clients synchronisé sur la table Supabase `clients`.
- Modal interactif d'ajout et de modification des coordonnées avec mise à jour en cascade.

### E. Suivi des Encaissements & Passerelles Mobile Money (`/payments`)
- Journal des transactions classées par canal de paiement (MTN MoMo, Orange Money, Wave, Virement Afriland).

### F. Rapports Fiscaux & Déclaration TVA OHADA (`/reports`)
- Calcul de l'assiette imposable : CA Hors Taxes, TVA Collectée, TVA Déductible et Net TVA exigible à déclarer à la DGI.

### G. Landing Page Haute Conversion (`/`)
- **Design Obsidian & Neon Cyan (`#29FFD1`)** : Esthétique futuriste et professionnelle conforme aux maquettes haute fidélité.
- **Sections Métier** : Hero avec mockup interactif en FCFA, Problématiques Excel, 4 Fonctionnalités Phares, Flux en 3 étapes, Grille tarifaire avec toggle Mensuel/Annuel et FAQ interactive.
- **Passerelle d'Accès** : Redirection fluide vers le portail de connexion et d'inscription.

### H. Portail d'Authentification & Sécurité (`/login`, `/auth/callback`)
- **Connexion Full-Stack** : Authentification par Email ou Username avec gestion de session chiffrée PostgreSQL Supabase.
- **Accès Administrateur Détecté** : Reconnaissance automatique des emails administrateurs (`stephane@apexpro.cm`, `admin@apexpro.cm`) avec badge dédié et privilèges maîtres.
- **Création de Compte Entreprise** : Formulaire complet avec Raison Sociale, Nom du dirigeant, Téléphone WhatsApp, sélection du Pays/Zone monétaire africaine (Cameroun, CI, Sénégal...) et indicateur de force du mot de passe en temps réel.
- **Vérification par Email** : Notification interactive et instructions claires pour l'activation du compte.
- **Récupération de Mot de Passe Oublié** : Envoi de lien sécurisé de réinitialisation par email via Supabase Auth.
- **Boutons Démo 1-Clic** : Accès rapide pour tests locaux immédiats.

### I. Sécurité, RLS & Rate Limiting (`lib/services/security.service.ts`)
- **Rate Limiting Stricte (5 essais / heure)** : Protection active contre les attaques brute-force sur la connexion, l'inscription et la réinitialisation de mot de passe, adossée à la table Supabase `auth_rate_limits`.
- **Row Level Security (RLS) Intégrale** : Activée sur 100% des tables PostgreSQL (`companies`, `clients`, `invoices`, `invoice_items`, `quotes`, `payments`, `auth_rate_limits`).
- **Validation Serveur & Assainissement** : Contrôle systématique des entrées (XSS, injections SQL, validation de format email, téléphone et montants).
- **Protection des Routes (Middleware)** : Filtrage des routes privées et redirection automatique vers `/login`.

---

## 3. 📂 Structure des Fichiers du Projet

```text
APEX-PRO BILLING/
├── app/
│   ├── (app)/                       # Shell applicatif avec Sidebar et Topbar partagées
│   │   ├── layout.tsx               # Layout commun avec BillingProvider et MobileNav
│   │   ├── dashboard/page.tsx       # Tableau de bord financier principal
│   │   ├── invoices/                # Registre, création et détail des factures
│   │   ├── clients/page.tsx         # Gestion du portefeuille clients & modal
│   │   ├── quotes/page.tsx          # Gestion des devis & conversion en facture
│   │   ├── payments/page.tsx        # Journal des paiements Mobile Money & banque
│   │   ├── reports/page.tsx         # Déclarations fiscales et TVA OHADA
│   │   ├── settings/page.tsx        # Paramètres entreprise, dropdown pays & dialog box
│   │   └── support/page.tsx         # FAQ fiscale et assistance WhatsApp
│   ├── auth/callback/route.ts       # Handler de validation des tokens email Supabase
│   ├── login/page.tsx               # Portail de connexion, inscription, reset mot de passe
│   ├── globals.css                  # Directives Tailwind, styles d'impression @media print
│   └── layout.tsx                   # Layout racine HTML & polices Inter
│
├── components/
│   ├── invoices/InvoiceForm.tsx     # Formulaire réutilisable création/édition de facture
│   ├── layout/                      # Sidebar sombre, Topbar claire et MobileNav
│   └── ui/                          # Button, Card, Badge (StatusBadge)
│
├── lib/
│   ├── services/                    # Couche d'accès aux données Supabase (DAL)
│   │   ├── auth.service.ts          # Authentification, Inscription, Reset & Rôles Admin
│   │   ├── company.service.ts       # Get & Save profil entreprise PostgreSQL
│   │   ├── clients.service.ts       # CRUD clients PostgreSQL
│   │   └── invoices.service.ts      # CRUD factures & lignes invoice_items
│   ├── store/
│   │   └── billing-store.tsx        # Store réactif (React Context) synchronisé avec Supabase
│   ├── supabase/
│   │   ├── client.ts                # Client Browser Supabase (@supabase/ssr)
│   │   ├── server.ts                # Client Server Supabase (@supabase/ssr)
│   │   └── middleware.ts            # Gestionnaire de session Supabase
│   └── utils/                       # Utilitaires monnaie, dates et classes CSS
│
├── supabase/
│   └── schema.sql                   # Schéma DDL PostgreSQL et politiques RLS
├── middleware.ts                    # Middleware Next.js pour session Supabase
├── .env.local                       # Variables d'environnement URL et clé anon Supabase
├── AGENTS.md                        # Directives pour agents IA de codage
├── GEMINI.md                        # Le présent document de référence
└── README.md                        # Présentation GitHub officielle
```

---

## 4. 🛠️ Technologies Utilisées

| Domaine | Technologie | Justification |
| :--- | :--- | :--- |
| **Framework Web** | Next.js 14 (App Router) | Rendu hybride SSR/Client, routage basé sur les dossiers |
| **Base de Données** | PostgreSQL (Supabase) | Base relationnelle cloud sécurisée avec Row Level Security (RLS) |
| **SDK Backend** | `@supabase/supabase-js` + `@supabase/ssr` | Authentification, cookies, requêtes directes et temps réel |
| **Langage** | TypeScript (Strict) | Typage statique intégral de l'état financier, des clients et des factures |
| **Styling & CSS** | Tailwind CSS 3.4 | Classes utilitaires, design system token-based ultra-précis |
| **Animations** | `tailwindcss-animate` | Micro-animations douces (`animate-in`, `fade-in`, hover translation) |
| **Icônes** | Lucide React | Bibliothèque d'icônes vectorielles modernes et cohérentes |
| **Graphiques** | Recharts | Visualisations interactives (BarChart bicolore, PieChart donut) |
| **Gestion d'État** | React Context API | Store réactif centralisé (`BillingProvider`) avec mutations optimistes |

---

## 5. 🤖 Instructions Strictes pour les Futurs Modèles IA

1. **Règles Monétaires Invariables** : Toujours utiliser `formatFCFA(amount)` ou `formatCompactFCFA(amount)`. Jamais de devises étrangères ($ / €).
2. **Synchronisation Supabase** : Toute modification de données doit passer par les services `lib/services/` ou les actions du `BillingContext` pour persister dans PostgreSQL.
3. **Sécurité & RLS** : Respecter les politiques RLS définies dans `supabase/schema.sql`.
