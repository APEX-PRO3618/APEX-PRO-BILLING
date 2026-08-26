# 🚀 APEX-PRO BILLING AFRICA

> **Solution SaaS de Facturation, Gestion Commerciale & Conformité Fiscale OHADA pour Entrepreneurs & PME d'Afrique (CEMAC & UEMOA)**.

![APEX-PRO BILLING Africa](https://img.shields.io/badge/Conformit%C3%A9-OHADA%20TVA%2018%25-indigo)
![Next.js 14](https://img.shields.io/badge/Next.js-14%20App%20Router-black)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC)
![Mobile Money](https://img.shields.io/badge/Mobile%20Money-MTN%20%2F%20Orange%20%2F%20Wave-yellow)

---

## 🌟 Points Forts du Produit

- **🌍 Devises Locales Africaines** : Facturation en monnaies locales (**FCFA XAF**, **FCFA XOF**, **GNF**, **CDF**, **RWF**, **MGA**, **MAD**), avec montants arrondis à l'entier (sans centimes).
- **📱 Encaissements Mobile Money & Banque** : Prise en charge native **MTN Mobile Money**, **Orange Money Cameroun**, **Wave**, et **Virements Bancaires** (Afriland First Bank, Ecobank, UBA, BOA...).
- **⚖️ Conformité Réglementaire OHADA** : Factures et devis officiels conformes aux dispositions de l'Acte Uniforme OHADA portant droit commercial général.
- **💬 Relances WhatsApp 1-Clic** : Envoi immédiat des relances clients sur WhatsApp Business pour les factures en attente ou échues.
- **📄 Impression & Export PDF Pro** : Mise en page A4 certifiée expert financier avec masquage automatique de tous les composants de navigation web (`@media print`).
- **⚙️ Paramètres d'Entreprise & Menu Déroulant par Pays** : Sélecteur encadré des zones monétaires africaines avec préconfiguration automatique du taux légal de TVA par pays et boîte de dialogue de validation sécurisée.

---

## 🚀 Démarrage Rapide

### Prérequis
- [Node.js](https://nodejs.org/) (version 18.17 ou supérieure)
- npm ou yarn

### Installation
```bash
# Cloner le dépôt
git clone https://github.com/APEX-PRO3618/APEX-PRO-BILLING.git

# Accéder au dossier
cd APEX-PRO-BILLING

# Installer les dépendances
npm install

# Lancer le serveur de développement local
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 📂 Architecture du Projet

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
├── AGENTS.md                        # Directives pour agents IA de codage
├── GEMINI.md                        # Documentation de référence technique et architecture
└── tailwind.config.ts               # Configuration Tailwind & tokens design system
```

---

## 🛠️ Technologies Utilisées

| Domaine | Technologie |
| :--- | :--- |
| **Framework Web** | Next.js 14 (App Router) |
| **Langage** | TypeScript (Strict) |
| **Styling & CSS** | Tailwind CSS 3.4 & `tailwindcss-animate` |
| **Icônes** | Lucide React |
| **Visualisations** | Recharts (BarCharts, PieCharts) |
| **Gestion d'État** | React Context API (`BillingProvider`) |
| **Persistance** | HTML5 `localStorage` |

---

## 📄 Licence

Projet développé sous licence propriétaire — **APEX PRO SOLUTIONS**.
