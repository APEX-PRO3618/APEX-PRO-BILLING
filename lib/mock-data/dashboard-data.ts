export type InvoiceStatus = "paid" | "sent" | "draft" | "overdue";

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: {
    name: string;
    city: string;
    country: string;
    email: string;
    avatarBg: string;
    initials: string;
  };
  issueDate: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
  paymentMethod?: string;
}

export interface MonthlyStats {
  month: string;
  facture: number;
  encaisse: number;
}

export interface PaymentDistribution {
  name: string;
  value: number;
  amount: number;
  color: string;
}

export const COMPANY_DATA = {
  name: "Apex Pro Cameroun",
  legalName: "Apex Pro Solutions Cameroun SARL",
  country: "Cameroun",
  city: "Douala",
  address: "Akwa, Boulevard de la Liberté, Douala",
  currency: "FCFA (XAF)",
  tvaRate: 18,
  taxNumber: "M012012345678X",
  rccm: "RC/DLA/2026/B/1045",
  invoicePrefix: "INV-2026",
  user: {
    fullName: "Stéphane N'Diaye",
    name: "Stéphane N'Diaye",
    phone: "+237 6 99 00 11 22",
    role: "Directeur Général",
    email: "stephane@apexpro.cm",
    avatar: "/avatars/user.jpg",
  },
};

export const DASHBOARD_STATS = {
  totalRevenue: {
    amount: 18450000,
    growth: 23.4,
    label: "Total Facturé (Mois)",
    subLabel: "+3.5M vs mois passé",
    isPositive: true,
  },
  paidAmount: {
    amount: 13630000,
    growth: 18.2,
    label: "Total Encaissé",
    subLabel: "73.8% de recouvrement",
    isPositive: true,
  },
  pendingAmount: {
    amount: 3370000,
    count: 4,
    label: "Factures en Attente",
    subLabel: "Échéances < 15 jours",
    isNeutral: true,
  },
  overdueAmount: {
    amount: 1450000,
    count: 2,
    label: "Factures en Retard",
    subLabel: "2 relances requises",
    isDanger: true,
  },
};

export const REVENUE_HISTORY: MonthlyStats[] = [
  { month: "Janv", facture: 8500000, encaisse: 7800000 },
  { month: "Févr", facture: 11200000, encaisse: 9900000 },
  { month: "Mars", facture: 9800000, encaisse: 9400000 },
  { month: "Avril", facture: 14200000, encaisse: 12800000 },
  { month: "Mai", facture: 16500000, encaisse: 15200000 },
  { month: "Juin", facture: 13800000, encaisse: 13100000 },
  { month: "Juil", facture: 17100000, encaisse: 15900000 },
  { month: "Août", facture: 18450000, encaisse: 13630000 },
];

export const PAYMENT_DISTRIBUTION: PaymentDistribution[] = [
  { name: "MTN Mobile Money", value: 40, amount: 5452000, color: "#FFCC00" },
  { name: "Orange Money", value: 35, amount: 4770500, color: "#FF7900" },
  { name: "Virement Bancaire", value: 18, amount: 2453400, color: "#6366F1" },
  { name: "Express Union / Cash", value: 7, amount: 954100, color: "#10B981" },
];

export const RECENT_INVOICES: Invoice[] = [
  {
    id: "inv_1",
    invoiceNumber: "INV-2026-0094",
    client: {
      name: "Douala Logistics & Transit SARL",
      city: "Douala (Bonanjo)",
      country: "Cameroun",
      email: "transit@doualalogistics.cm",
      avatarBg: "bg-emerald-100 text-emerald-700",
      initials: "DL",
    },
    issueDate: "2026-08-25",
    dueDate: "2026-09-08",
    amount: 3850000,
    status: "paid",
    paymentMethod: "MTN Mobile Money",
  },
  {
    id: "inv_2",
    invoiceNumber: "INV-2026-0093",
    client: {
      name: "Yaoundé Digital Hub",
      city: "Yaoundé (Bastos)",
      country: "Cameroun",
      email: "contact@yaoundedigital.cm",
      avatarBg: "bg-blue-100 text-blue-700",
      initials: "YD",
    },
    issueDate: "2026-08-23",
    dueDate: "2026-09-06",
    amount: 1650000,
    status: "sent",
  },
  {
    id: "inv_3",
    invoiceNumber: "INV-2026-0092",
    client: {
      name: "Société Camerounaise d'Agro-Industrie",
      city: "Bafoussam",
      country: "Cameroun",
      email: "finance@agro-cameroun.cm",
      avatarBg: "bg-rose-100 text-rose-700",
      initials: "SC",
    },
    issueDate: "2026-08-14",
    dueDate: "2026-08-21",
    amount: 850000,
    status: "overdue",
  },
  {
    id: "inv_4",
    invoiceNumber: "INV-2026-0091",
    client: {
      name: "Kribi Port Services SA",
      city: "Kribi",
      country: "Cameroun",
      email: "facturation@kribiport.cm",
      avatarBg: "bg-amber-100 text-amber-700",
      initials: "KP",
    },
    issueDate: "2026-08-15",
    dueDate: "2026-08-30",
    amount: 4200000,
    status: "paid",
    paymentMethod: "Virement Bancaire (Afriland First Bank)",
  },
  {
    id: "inv_5",
    invoiceNumber: "INV-2026-0090",
    client: {
      name: "BTP & Bâtiments du Wouri",
      city: "Douala (Akwa)",
      country: "Cameroun",
      email: "projets@batimentswouri.cm",
      avatarBg: "bg-purple-100 text-purple-700",
      initials: "BW",
    },
    issueDate: "2026-08-08",
    dueDate: "2026-08-18",
    amount: 600000,
    status: "overdue",
  },
  {
    id: "inv_6",
    invoiceNumber: "INV-2026-0089",
    client: {
      name: "Garoua Énergie & Solaire",
      city: "Garoua",
      country: "Cameroun",
      email: "commercial@garoua-energie.cm",
      avatarBg: "bg-slate-100 text-slate-700",
      initials: "GE",
    },
    issueDate: "2026-08-26",
    dueDate: "2026-09-10",
    amount: 950000,
    status: "draft",
  },
  {
    id: "inv_7",
    invoiceNumber: "INV-2026-0088",
    client: {
      name: "Sanaga Distribution & Commerce",
      city: "Edéa",
      country: "Cameroun",
      email: "info@sanagadistrib.cm",
      avatarBg: "bg-indigo-100 text-indigo-700",
      initials: "SD",
    },
    issueDate: "2026-08-05",
    dueDate: "2026-08-19",
    amount: 2150000,
    status: "paid",
    paymentMethod: "Orange Money Cameroun",
  },
];

export const URGENT_REMINDERS = [
  {
    id: "rem_1",
    clientName: "Société Camerounaise d'Agro-Industrie",
    invoiceNumber: "INV-2026-0092",
    amount: 850000,
    daysOverdue: 5,
    phone: "+237 6 77 23 45 67",
  },
  {
    id: "rem_2",
    clientName: "BTP & Bâtiments du Wouri",
    invoiceNumber: "INV-2026-0090",
    amount: 600000,
    daysOverdue: 8,
    phone: "+237 6 99 88 11 22",
  },
];
