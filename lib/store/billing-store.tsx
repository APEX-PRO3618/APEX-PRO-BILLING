"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { InvoiceStatus } from "@/lib/mock-data/dashboard-data";

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  taxNumber?: string; // NIF / RCCM
  avatarBg: string;
  initials: string;
  createdAt: string;
}

export interface InvoiceFull {
  id: string;
  invoiceNumber: string;
  clientId: string;
  client: Client;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number; // 18% par défaut (OHADA)
  taxAmount: number;
  total: number;
  paidAmount: number;
  notes?: string;
  paymentMethod?: string;
  createdAt: string;
}

export interface CompanySettings {
  name: string;
  legalName: string;
  taxNumber: string;
  rccm: string;
  address: string;
  city: string;
  country: string;
  email: string;
  phone: string;
  currency: string;
  tvaRate: number;
  momoNumber: string;
  omNumber: string;
  bankName: string;
  iban: string;
  capital: string;
}

export const INITIAL_COMPANY: CompanySettings = {
  name: "Apex Pro Cameroun",
  legalName: "Apex Pro Solutions Cameroun SARL",
  taxNumber: "M012012345678X",
  rccm: "RC/DLA/2026/B/1045",
  address: "Akwa, Boulevard de la Liberté",
  city: "Douala",
  country: "Cameroun",
  email: "stephane@apexpro.cm",
  phone: "+237 6 99 00 11 22",
  currency: "FCFA (XAF)",
  tvaRate: 18,
  momoNumber: "+237 6 99 00 11 22",
  omNumber: "+237 6 90 00 11 22",
  bankName: "Afriland First Bank Cameroun",
  iban: "CM21 10005 00012 12345678901 45",
  capital: "10 000 000 FCFA",
};

const INITIAL_CLIENTS: Client[] = [
  {
    id: "cli_1",
    name: "Douala Logistics & Transit SARL",
    email: "transit@doualalogistics.cm",
    phone: "+237 6 99 12 34 56",
    address: "Rue Prince Bell, Bonanjo",
    city: "Douala",
    country: "Cameroun",
    taxNumber: "M051812345678A",
    avatarBg: "bg-emerald-100 text-emerald-700",
    initials: "DL",
    createdAt: "2026-01-15",
  },
  {
    id: "cli_2",
    name: "Yaoundé Digital Hub",
    email: "contact@yaoundedigital.cm",
    phone: "+237 6 77 45 89 12",
    address: "Boulevard de l'URSS, Bastos",
    city: "Yaoundé",
    country: "Cameroun",
    taxNumber: "M031998765432B",
    avatarBg: "bg-blue-100 text-blue-700",
    initials: "YD",
    createdAt: "2026-02-20",
  },
  {
    id: "cli_3",
    name: "Société Camerounaise d'Agro-Industrie",
    email: "finance@agro-cameroun.cm",
    phone: "+237 6 77 23 45 67",
    address: "Zone Industrielle de Bafoussam",
    city: "Bafoussam",
    country: "Cameroun",
    taxNumber: "M112045612378C",
    avatarBg: "bg-rose-100 text-rose-700",
    initials: "SC",
    createdAt: "2026-03-10",
  },
  {
    id: "cli_4",
    name: "Kribi Port Services SA",
    email: "facturation@kribiport.cm",
    phone: "+237 6 90 11 22 33",
    address: "Zone Portuaire de Mboro",
    city: "Kribi",
    country: "Cameroun",
    taxNumber: "M082156789012D",
    avatarBg: "bg-amber-100 text-amber-700",
    initials: "KP",
    createdAt: "2026-04-05",
  },
  {
    id: "cli_5",
    name: "BTP & Bâtiments du Wouri",
    email: "projets@batimentswouri.cm",
    phone: "+237 6 99 88 11 22",
    address: "Boulevard de la Liberté, Akwa",
    city: "Douala",
    country: "Cameroun",
    taxNumber: "M012234567890E",
    avatarBg: "bg-purple-100 text-purple-700",
    initials: "BW",
    createdAt: "2026-05-18",
  },
];

const INITIAL_INVOICES: InvoiceFull[] = [
  {
    id: "inv_1",
    invoiceNumber: "INV-2026-0094",
    clientId: "cli_1",
    client: INITIAL_CLIENTS[0],
    issueDate: "2026-08-25",
    dueDate: "2026-09-08",
    status: "paid",
    items: [
      {
        id: "item_1_1",
        description: "Prestation de dédouanement et logistique portuaire (Port de Douala)",
        quantity: 1,
        unitPrice: 2500000,
        total: 2500000,
      },
      {
        id: "item_1_2",
        description: "Manutention et stockage frigorifique sécurisé (7 jours)",
        quantity: 7,
        unitPrice: 110000,
        total: 770000,
      },
    ],
    subtotal: 3270000,
    taxRate: 18,
    taxAmount: 588600,
    total: 3858600,
    paidAmount: 3858600,
    paymentMethod: "MTN Mobile Money",
    notes: "Facture réglée avec succès par MTN Mobile Money. Merci de votre confiance.",
    createdAt: "2026-08-25T10:00:00Z",
  },
  {
    id: "inv_2",
    invoiceNumber: "INV-2026-0093",
    clientId: "cli_2",
    client: INITIAL_CLIENTS[1],
    issueDate: "2026-08-23",
    dueDate: "2026-09-06",
    status: "sent",
    items: [
      {
        id: "item_2_1",
        description: "Développement d'application web et portail client",
        quantity: 1,
        unitPrice: 1200000,
        total: 1200000,
      },
      {
        id: "item_2_2",
        description: "Hébergement Cloud haute disponibilité & Maintenance (Annuel)",
        quantity: 1,
        unitPrice: 200000,
        total: 200000,
      },
    ],
    subtotal: 1400000,
    taxRate: 18,
    taxAmount: 252000,
    total: 1652000,
    paidAmount: 0,
    notes: "Règlement attendu sous 14 jours par virement ou Mobile Money (Orange / MTN).",
    createdAt: "2026-08-23T14:30:00Z",
  },
  {
    id: "inv_3",
    invoiceNumber: "INV-2026-0092",
    clientId: "cli_3",
    client: INITIAL_CLIENTS[2],
    issueDate: "2026-08-14",
    dueDate: "2026-08-21",
    status: "overdue",
    items: [
      {
        id: "item_3_1",
        description: "Audit des processus logistiques & approvisionnement agro",
        quantity: 1,
        unitPrice: 720000,
        total: 720000,
      },
    ],
    subtotal: 720000,
    taxRate: 18,
    taxAmount: 129600,
    total: 849600,
    paidAmount: 0,
    notes: "Facture échue. Relance transmise à la direction financière.",
    createdAt: "2026-08-14T09:15:00Z",
  },
  {
    id: "inv_4",
    invoiceNumber: "INV-2026-0091",
    clientId: "cli_4",
    client: INITIAL_CLIENTS[3],
    issueDate: "2026-08-15",
    dueDate: "2026-08-30",
    status: "paid",
    items: [
      {
        id: "item_4_1",
        description: "Conseil en ingénierie maritime et optimisation des flux portuaires",
        quantity: 1,
        unitPrice: 3500000,
        total: 3500000,
      },
      {
        id: "item_4_2",
        description: "Formation du personnel d'exploitation (3 jours)",
        quantity: 3,
        unitPrice: 200000,
        total: 600000,
      },
    ],
    subtotal: 4100000,
    taxRate: 18,
    taxAmount: 738000,
    total: 4838000,
    paidAmount: 4838000,
    paymentMethod: "Virement Bancaire (Afriland First Bank)",
    notes: "Payé par virement bancaire. Référence : VIR-AFRILAND-2026-889.",
    createdAt: "2026-08-15T11:45:00Z",
  },
  {
    id: "inv_5",
    invoiceNumber: "INV-2026-0090",
    clientId: "cli_5",
    client: INITIAL_CLIENTS[4],
    issueDate: "2026-08-08",
    dueDate: "2026-08-18",
    status: "overdue",
    items: [
      {
        id: "item_5_1",
        description: "Fourniture de matériaux et suivi technique de chantier",
        quantity: 1,
        unitPrice: 508474,
        total: 508474,
      },
    ],
    subtotal: 508474,
    taxRate: 18,
    taxAmount: 91526,
    total: 600000,
    paidAmount: 0,
    notes: "Délai de paiement dépassé de 8 jours.",
    createdAt: "2026-08-08T16:20:00Z",
  },
  {
    id: "inv_6",
    invoiceNumber: "INV-2026-0089",
    clientId: "cli_2",
    client: INITIAL_CLIENTS[1],
    issueDate: "2026-08-26",
    dueDate: "2026-09-10",
    status: "draft",
    items: [
      {
        id: "item_6_1",
        description: "Campagne de communication digitale & Marketing d'influence",
        quantity: 1,
        unitPrice: 805084,
        total: 805084,
      },
    ],
    subtotal: 805084,
    taxRate: 18,
    taxAmount: 144916,
    total: 950000,
    paidAmount: 0,
    notes: "Brouillon en cours de validation avant transmission au client.",
    createdAt: "2026-08-26T08:00:00Z",
  },
];

interface BillingContextType {
  company: CompanySettings;
  updateCompany: (settings: Partial<CompanySettings>) => void;
  clients: Client[];
  invoices: InvoiceFull[];
  addClient: (client: Omit<Client, "id" | "createdAt" | "avatarBg" | "initials">) => Client;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => boolean;
  addInvoice: (invoice: Omit<InvoiceFull, "id" | "createdAt">) => InvoiceFull;
  updateInvoice: (id: string, invoice: Partial<InvoiceFull>) => void;
  updateInvoiceStatus: (id: string, status: InvoiceStatus) => void;
  deleteInvoice: (id: string) => boolean;
  getNextInvoiceNumber: () => string;
}

const BillingContext = createContext<BillingContextType | null>(null);

export function BillingProvider({ children }: { children: React.ReactNode }) {
  const [company, setCompany] = useState<CompanySettings>(INITIAL_COMPANY);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [invoices, setInvoices] = useState<InvoiceFull[]>(INITIAL_INVOICES);
  const [isLoaded, setIsLoaded] = useState(false);

  // Charger depuis le localStorage si disponible
  useEffect(() => {
    try {
      const savedCompany = localStorage.getItem("apex_company");
      const savedClients = localStorage.getItem("apex_clients");
      const savedInvoices = localStorage.getItem("apex_invoices");
      if (savedCompany) setCompany(JSON.parse(savedCompany));
      if (savedClients) setClients(JSON.parse(savedClients));
      if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    } catch (e) {
      console.warn("Storage access issue, using default memory state", e);
    }
    setIsLoaded(true);
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("apex_company", JSON.stringify(company));
      localStorage.setItem("apex_clients", JSON.stringify(clients));
      localStorage.setItem("apex_invoices", JSON.stringify(invoices));
    } catch (e) {
      console.warn("Could not save to localStorage", e);
    }
  }, [company, clients, invoices, isLoaded]);

  const updateCompany = (settings: Partial<CompanySettings>) => {
    setCompany((prev) => {
      const updated = { ...prev, ...settings };
      
      // Si le taux de TVA est modifié, synchroniser le calcul sur les factures
      if (settings.tvaRate !== undefined && settings.tvaRate !== prev.tvaRate) {
        const newRate = Number(settings.tvaRate);
        setInvoices((prevInvoices) =>
          prevInvoices.map((inv) => {
            const taxAmount = Math.round((inv.subtotal * newRate) / 100);
            const total = inv.subtotal + taxAmount;
            return {
              ...inv,
              taxRate: newRate,
              taxAmount,
              total,
              paidAmount: inv.status === "paid" ? total : inv.paidAmount,
            };
          })
        );
      }

      return updated;
    });
  };

  const addClient = (newClientData: Omit<Client, "id" | "createdAt" | "avatarBg" | "initials">): Client => {
    const initials = newClientData.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const colors = [
      "bg-emerald-100 text-emerald-700",
      "bg-blue-100 text-blue-700",
      "bg-indigo-100 text-indigo-700",
      "bg-purple-100 text-purple-700",
      "bg-amber-100 text-amber-700",
      "bg-rose-100 text-rose-700",
    ];
    const avatarBg = colors[clients.length % colors.length];

    const newClient: Client = {
      ...newClientData,
      id: `cli_${Date.now()}`,
      avatarBg,
      initials,
      createdAt: new Date().toISOString(),
    };

    setClients((prev) => [newClient, ...prev]);
    return newClient;
  };

  const updateClient = (id: string, updated: Partial<Client>) => {
    setClients((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const name = updated.name || c.name;
          const initials = name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();
          return { ...c, ...updated, initials };
        }
        return c;
      })
    );

    // Mettre également à jour les factures qui référencent ce client
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.clientId === id) {
          const clientObj = clients.find((c) => c.id === id);
          return {
            ...inv,
            client: { ...clientObj, ...updated } as Client,
          };
        }
        return inv;
      })
    );
  };

  const deleteClient = (id: string): boolean => {
    const hasInvoices = invoices.some((i) => i.clientId === id);
    if (hasInvoices) {
      alert("Impossible de supprimer ce client car des factures lui sont rattachées.");
      return false;
    }
    setClients((prev) => prev.filter((c) => c.id !== id));
    return true;
  };

  const getNextInvoiceNumber = (): string => {
    const count = invoices.length + 90;
    const padded = count.toString().padStart(4, "0");
    return `INV-2026-${padded}`;
  };

  const addInvoice = (newInvoiceData: Omit<InvoiceFull, "id" | "createdAt">): InvoiceFull => {
    const newInvoice: InvoiceFull = {
      ...newInvoiceData,
      id: `inv_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setInvoices((prev) => [newInvoice, ...prev]);
    return newInvoice;
  };

  const updateInvoice = (id: string, updated: Partial<InvoiceFull>) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, ...updated } : inv))
    );
  };

  const updateInvoiceStatus = (id: string, status: InvoiceStatus) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === id) {
          const isPaid = status === "paid";
          return {
            ...inv,
            status,
            paidAmount: isPaid ? inv.total : 0,
            paymentMethod: isPaid ? (inv.paymentMethod || "MTN Mobile Money") : undefined,
          };
        }
        return inv;
      })
    );
  };

  const deleteInvoice = (id: string): boolean => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    return true;
  };

  return (
    <BillingContext.Provider
      value={{
        company,
        updateCompany,
        clients,
        invoices,
        addClient,
        updateClient,
        deleteClient,
        addInvoice,
        updateInvoice,
        updateInvoiceStatus,
        deleteInvoice,
        getNextInvoiceNumber,
      }}
    >
      {children}
    </BillingContext.Provider>
  );
}

export function useBilling() {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error("useBilling must be used within a BillingProvider");
  }
  return context;
}
