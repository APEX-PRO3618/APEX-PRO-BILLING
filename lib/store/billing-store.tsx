"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { InvoiceStatus } from "@/lib/mock-data/dashboard-data";
export type { InvoiceStatus };
import { getCompanyService, saveCompanyService } from "@/lib/services/company.service";
import {
  getClientsService,
  createClientService,
  updateClientService,
  deleteClientService,
} from "@/lib/services/clients.service";
import {
  getInvoicesService,
  createInvoiceService,
  updateInvoiceService,
  updateInvoiceStatusService,
  deleteInvoiceService,
} from "@/lib/services/invoices.service";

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
  id?: string;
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
    phone: "+237 6 99 44 55 66",
    address: "Zone Portuaire Mboro",
    city: "Kribi",
    country: "Cameroun",
    taxNumber: "M081755443322D",
    avatarBg: "bg-amber-100 text-amber-700",
    initials: "KP",
    createdAt: "2026-04-05",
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
    subtotal: 3270000,
    taxRate: 18,
    taxAmount: 588600,
    total: 3858600,
    paidAmount: 3858600,
    paymentMethod: "MTN Mobile Money",
    notes: "Règlement intégral reçu via MTN MoMo Douala.",
    createdAt: "2026-08-25T10:00:00Z",
    items: [
      {
        id: "item_1",
        description: "Audit et optimisation de la chaîne logistique portuaire (Bonanjo)",
        quantity: 1,
        unitPrice: 2200000,
        total: 2200000,
      },
      {
        id: "item_2",
        description: "Déploiement logiciel de tracking conteneurs Douala - N'Djamena",
        quantity: 1,
        unitPrice: 1070000,
        total: 1070000,
      },
    ],
  },
  {
    id: "inv_2",
    invoiceNumber: "INV-2026-0093",
    clientId: "cli_2",
    client: INITIAL_CLIENTS[1],
    issueDate: "2026-08-23",
    dueDate: "2026-09-06",
    status: "sent",
    subtotal: 1398305,
    taxRate: 18,
    taxAmount: 251695,
    total: 1650000,
    paidAmount: 0,
    notes: "Paiement attendu sous 15 jours par virement ou Orange Money.",
    createdAt: "2026-08-23T14:30:00Z",
    items: [
      {
        id: "item_3",
        description: "Accompagnement transformation digitale & Cloud (Bastos Yaoundé)",
        quantity: 1,
        unitPrice: 1398305,
        total: 1398305,
      },
    ],
  },
  {
    id: "inv_3",
    invoiceNumber: "INV-2026-0092",
    clientId: "cli_3",
    client: INITIAL_CLIENTS[2],
    issueDate: "2026-08-14",
    dueDate: "2026-08-21",
    status: "overdue",
    subtotal: 720339,
    taxRate: 18,
    taxAmount: 129661,
    total: 850000,
    paidAmount: 0,
    notes: "Facture échue. Relance WhatsApp effectuée.",
    createdAt: "2026-08-14T09:15:00Z",
    items: [
      {
        id: "item_4",
        description: "Maintenance préventive parc agro-industriel Ouest Cameroun",
        quantity: 1,
        unitPrice: 720339,
        total: 720339,
      },
    ],
  },
  {
    id: "inv_4",
    invoiceNumber: "INV-2026-0091",
    clientId: "cli_4",
    client: INITIAL_CLIENTS[3],
    issueDate: "2026-08-15",
    dueDate: "2026-08-30",
    status: "paid",
    subtotal: 4100000,
    taxRate: 18,
    taxAmount: 738000,
    total: 4838000,
    paidAmount: 4838000,
    paymentMethod: "Virement Bancaire (Afriland First Bank)",
    notes: "Virement certifié Afriland First Bank reçu.",
    createdAt: "2026-08-15T11:00:00Z",
    items: [
      {
        id: "item_5",
        description: "Supervision réseau fibre optique & data center Port de Kribi",
        quantity: 1,
        unitPrice: 4100000,
        total: 4100000,
      },
    ],
  },
];

interface BillingContextType {
  company: CompanySettings;
  updateCompany: (settings: Partial<CompanySettings>) => Promise<void>;
  clients: Client[];
  invoices: InvoiceFull[];
  isLoading: boolean;
  isDbConnected: boolean;
  addClient: (client: Omit<Client, "id" | "createdAt" | "avatarBg" | "initials">) => Promise<Client>;
  updateClient: (id: string, client: Partial<Client>) => Promise<void>;
  deleteClient: (id: string) => Promise<boolean>;
  addInvoice: (invoice: Omit<InvoiceFull, "id" | "createdAt">) => Promise<InvoiceFull>;
  updateInvoice: (id: string, invoice: Partial<InvoiceFull>) => Promise<void>;
  updateInvoiceStatus: (id: string, status: InvoiceStatus) => Promise<void>;
  deleteInvoice: (id: string) => Promise<boolean>;
  getNextInvoiceNumber: () => string;
  refreshData: () => Promise<void>;
}

const BillingContext = createContext<BillingContextType | undefined>(undefined);

export function BillingProvider({ children }: { children: React.ReactNode }) {
  const [company, setCompany] = useState<CompanySettings>(INITIAL_COMPANY);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [invoices, setInvoices] = useState<InvoiceFull[]>(INITIAL_INVOICES);
  const [isLoading, setIsLoading] = useState(true);
  const [isDbConnected, setIsDbConnected] = useState(false);

  // Synchronisation initiale complète avec Supabase
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. Charger l'entreprise
      const companyRes = await getCompanyService();
      let activeCompany = INITIAL_COMPANY;
      if (companyRes.data) {
        activeCompany = companyRes.data;
        setCompany(activeCompany);
        setIsDbConnected(true);
      }

      // 2. Charger les clients
      const clientsRes = await getClientsService(activeCompany.id);
      if (clientsRes.data && clientsRes.data.length > 0) {
        setClients(clientsRes.data);
      } else {
        // Auto-seed initial des clients dans Supabase si vide
        for (const c of INITIAL_CLIENTS) {
          await createClientService(c, activeCompany.id);
        }
        const refreshedClients = await getClientsService(activeCompany.id);
        if (refreshedClients.data && refreshedClients.data.length > 0) {
          setClients(refreshedClients.data);
        }
      }

      // 3. Charger les factures
      const invoicesRes = await getInvoicesService(activeCompany.id);
      if (invoicesRes.data && invoicesRes.data.length > 0) {
        setInvoices(invoicesRes.data);
      } else {
        // Auto-seed initial des factures dans Supabase si vide
        for (const inv of INITIAL_INVOICES) {
          await createInvoiceService(inv, activeCompany.id);
        }
        const refreshedInvoices = await getInvoicesService(activeCompany.id);
        if (refreshedInvoices.data && refreshedInvoices.data.length > 0) {
          setInvoices(refreshedInvoices.data);
        }
      }
    } catch (error) {
      console.warn("Supabase initial load error, falling back to local cache:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Met à jour l'entreprise dans le state et sur Supabase
  const updateCompany = async (settings: Partial<CompanySettings>) => {
    setCompany((prev) => {
      const updated = { ...prev, ...settings };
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

    try {
      await saveCompanyService(settings, company.id);
    } catch (e) {
      console.error("Error updating company in Supabase:", e);
    }
  };

  // Ajoute un client
  const addClient = async (
    newClientData: Omit<Client, "id" | "createdAt" | "avatarBg" | "initials">
  ): Promise<Client> => {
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

    // Création optimiste
    const tempClient: Client = {
      ...newClientData,
      id: `cli_${Date.now()}`,
      avatarBg,
      initials,
      createdAt: new Date().toISOString(),
    };
    setClients((prev) => [tempClient, ...prev]);

    try {
      const { data: created } = await createClientService(newClientData, company.id);
      if (created) {
        setClients((prev) => prev.map((c) => (c.id === tempClient.id ? created : c)));
        return created;
      }
    } catch (e) {
      console.error("Error creating client in Supabase:", e);
    }

    return tempClient;
  };

  // Met à jour un client
  const updateClient = async (id: string, updated: Partial<Client>) => {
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

    // Mettre à jour les factures associées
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

    try {
      await updateClientService(id, updated);
    } catch (e) {
      console.error("Error updating client in Supabase:", e);
    }
  };

  // Supprime un client
  const deleteClient = async (id: string): Promise<boolean> => {
    const hasInvoices = invoices.some((i) => i.clientId === id);
    if (hasInvoices) {
      alert("Impossible de supprimer ce client car des factures lui sont rattachées.");
      return false;
    }
    setClients((prev) => prev.filter((c) => c.id !== id));

    try {
      await deleteClientService(id);
      return true;
    } catch (e) {
      console.error("Error deleting client in Supabase:", e);
      return false;
    }
  };

  const getNextInvoiceNumber = (): string => {
    const count = invoices.length + 90;
    const padded = count.toString().padStart(4, "0");
    return `INV-2026-${padded}`;
  };

  // Crée une facture
  const addInvoice = async (newInvoiceData: Omit<InvoiceFull, "id" | "createdAt">): Promise<InvoiceFull> => {
    const tempInvoice: InvoiceFull = {
      ...newInvoiceData,
      id: `inv_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setInvoices((prev) => [tempInvoice, ...prev]);

    try {
      const { data: created } = await createInvoiceService(newInvoiceData, company.id);
      if (created) {
        setInvoices((prev) => prev.map((inv) => (inv.id === tempInvoice.id ? created : inv)));
        return created;
      }
    } catch (e) {
      console.error("Error creating invoice in Supabase:", e);
    }

    return tempInvoice;
  };

  // Modifie une facture
  const updateInvoice = async (id: string, updated: Partial<InvoiceFull>) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, ...updated } : inv)));

    try {
      await updateInvoiceService(id, updated);
    } catch (e) {
      console.error("Error updating invoice in Supabase:", e);
    }
  };

  // Modifie le statut d'une facture
  const updateInvoiceStatus = async (id: string, status: InvoiceStatus) => {
    const target = invoices.find((i) => i.id === id);
    const isPaid = status === "paid";
    const paidAmount = isPaid ? (target ? target.total : 0) : 0;
    const paymentMethod = isPaid ? (target?.paymentMethod || "MTN Mobile Money") : undefined;

    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === id) {
          return {
            ...inv,
            status,
            paidAmount,
            paymentMethod,
          };
        }
        return inv;
      })
    );

    try {
      await updateInvoiceStatusService(id, status, paidAmount, paymentMethod);
    } catch (e) {
      console.error("Error updating invoice status in Supabase:", e);
    }
  };

  // Supprime une facture
  const deleteInvoice = async (id: string): Promise<boolean> => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));

    try {
      await deleteInvoiceService(id);
      return true;
    } catch (e) {
      console.error("Error deleting invoice in Supabase:", e);
      return false;
    }
  };

  return (
    <BillingContext.Provider
      value={{
        company,
        updateCompany,
        clients,
        invoices,
        isLoading,
        isDbConnected,
        addClient,
        updateClient,
        deleteClient,
        addInvoice,
        updateInvoice,
        updateInvoiceStatus,
        deleteInvoice,
        getNextInvoiceNumber,
        refreshData: loadData,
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
