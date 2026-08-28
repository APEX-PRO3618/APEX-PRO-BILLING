"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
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

export type InvoiceStatus = "paid" | "sent" | "draft" | "overdue";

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
  taxRate: number; // Taux de TVA (OHADA)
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
  tvaRate: 19.25,
  momoNumber: "+237 6 99 00 11 22",
  omNumber: "+237 6 90 00 11 22",
  bankName: "Afriland First Bank Cameroun",
  iban: "CM21 10005 00012 12345678901 45",
  capital: "10 000 000 FCFA",
};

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
  const [clients, setClients] = useState<Client[]>([]);
  const [invoices, setInvoices] = useState<InvoiceFull[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDbConnected, setIsDbConnected] = useState(false);

  // Synchronisation avec la base de données Supabase
  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      // 1. Charger l'entreprise réelle
      const companyRes = await getCompanyService();
      let activeCompany = INITIAL_COMPANY;
      if (companyRes.data) {
        activeCompany = companyRes.data;
        setCompany(activeCompany);
        setIsDbConnected(true);
      }

      // 2. Charger les clients réels
      const clientsRes = await getClientsService(activeCompany.id);
      if (clientsRes.data) {
        setClients(clientsRes.data);
      } else {
        setClients([]);
      }

      // 3. Charger les factures réelles
      const invoicesRes = await getInvoicesService(activeCompany.id);
      if (invoicesRes.data) {
        setInvoices(invoicesRes.data);
      } else {
        setInvoices([]);
      }
    } catch (error) {
      console.warn("Supabase load error:", error);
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
            };
          })
        );
      }
      return updated;
    });

    try {
      const updatedCompany = { ...company, ...settings };
      await saveCompanyService(updatedCompany);
    } catch (err) {
      console.error("Erreur sauvegarde entreprise Supabase:", err);
    }
  };

  // Ajoute un client réel dans Supabase
  const addClient = async (
    newClientData: Omit<Client, "id" | "createdAt" | "avatarBg" | "initials">
  ): Promise<Client> => {
    const initials = newClientData.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const bgColors = [
      "bg-indigo-100 text-indigo-700",
      "bg-emerald-100 text-emerald-700",
      "bg-amber-100 text-amber-700",
      "bg-rose-100 text-rose-700",
      "bg-purple-100 text-purple-700",
    ];
    const avatarBg = bgColors[Math.floor(Math.random() * bgColors.length)];

    const clientToSave: Omit<Client, "id" | "createdAt"> = {
      ...newClientData,
      avatarBg,
      initials,
    };

    const res = await createClientService(clientToSave, company.id);
    if (res.data) {
      setClients((prev) => [res.data!, ...prev]);
      return res.data;
    }

    const fallbackClient: Client = {
      ...clientToSave,
      id: "cli_" + Date.now(),
      createdAt: new Date().toISOString().split("T")[0],
    };
    setClients((prev) => [fallbackClient, ...prev]);
    return fallbackClient;
  };

  // Met à jour un client réel
  const updateClient = async (id: string, clientData: Partial<Client>) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...clientData } : c))
    );
    try {
      await updateClientService(id, clientData);
    } catch (err) {
      console.error("Erreur update client Supabase:", err);
    }
  };

  // Supprime un client réel
  const deleteClient = async (id: string): Promise<boolean> => {
    setClients((prev) => prev.filter((c) => c.id !== id));
    try {
      const res = await deleteClientService(id);
      return res.success;
    } catch (err) {
      console.error("Erreur suppression client Supabase:", err);
      return false;
    }
  };

  // Ajoute une facture réelle
  const addInvoice = async (
    invoiceData: Omit<InvoiceFull, "id" | "createdAt">
  ): Promise<InvoiceFull> => {
    const res = await createInvoiceService(invoiceData, company.id);
    if (res.data) {
      setInvoices((prev) => [res.data!, ...prev]);
      return res.data;
    }

    const fallbackInvoice: InvoiceFull = {
      ...invoiceData,
      id: "inv_" + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setInvoices((prev) => [fallbackInvoice, ...prev]);
    return fallbackInvoice;
  };

  // Met à jour une facture réelle
  const updateInvoice = async (id: string, invoiceData: Partial<InvoiceFull>) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, ...invoiceData } : inv))
    );
    try {
      await updateInvoiceService(id, invoiceData);
    } catch (err) {
      console.error("Erreur update facture Supabase:", err);
    }
  };

  // Met à jour le statut d'une facture réelle
  const updateInvoiceStatus = async (id: string, status: InvoiceStatus) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === id) {
          const paidAmount = status === "paid" ? inv.total : status === "draft" ? 0 : inv.paidAmount;
          return { ...inv, status, paidAmount };
        }
        return inv;
      })
    );
    try {
      await updateInvoiceStatusService(id, status);
    } catch (err) {
      console.error("Erreur update status facture Supabase:", err);
    }
  };

  // Supprime une facture réelle
  const deleteInvoice = async (id: string): Promise<boolean> => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    try {
      const res = await deleteInvoiceService(id);
      return res.success;
    } catch (err) {
      console.error("Erreur suppression facture Supabase:", err);
      return false;
    }
  };

  // Générateur de numéro séquentiel réel
  const getNextInvoiceNumber = (): string => {
    const currentYear = new Date().getFullYear();
    const count = invoices.length + 1;
    return `INV-${currentYear}-${count.toString().padStart(4, "0")}`;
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

export function useBillingStore() {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error("useBillingStore must be used within a BillingProvider");
  }
  return context;
}

export const useBilling = useBillingStore;

