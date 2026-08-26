"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Receipt,
  Plus,
  Search,
  FileCheck,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  Download,
  Eye,
  FileText,
  Building2,
  RefreshCw,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBilling } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

interface Quote {
  id: string;
  quoteNumber: string;
  clientName: string;
  city: string;
  amount: number;
  issueDate: string;
  validUntil: string;
  status: "accepted" | "pending" | "expired" | "converted";
  itemsCount: number;
}

const MOCK_QUOTES: Quote[] = [
  {
    id: "quo_1",
    quoteNumber: "DEV-2026-0045",
    clientName: "Douala Logistics & Transit SARL",
    city: "Douala",
    amount: 5400000,
    issueDate: "2026-08-20",
    validUntil: "2026-09-20",
    status: "accepted",
    itemsCount: 3,
  },
  {
    id: "quo_2",
    quoteNumber: "DEV-2026-0044",
    clientName: "Yaoundé Digital Hub",
    city: "Yaoundé",
    amount: 2850000,
    issueDate: "2026-08-18",
    validUntil: "2026-09-18",
    status: "pending",
    itemsCount: 2,
  },
  {
    id: "quo_3",
    quoteNumber: "DEV-2026-0043",
    clientName: "Kribi Port Services SA",
    city: "Kribi",
    amount: 7200000,
    issueDate: "2026-08-10",
    validUntil: "2026-09-10",
    status: "converted",
    itemsCount: 4,
  },
  {
    id: "quo_4",
    quoteNumber: "DEV-2026-0042",
    clientName: "BTP & Bâtiments du Wouri",
    city: "Douala",
    amount: 1450000,
    issueDate: "2026-07-25",
    validUntil: "2026-08-25",
    status: "expired",
    itemsCount: 1,
  },
];

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>(MOCK_QUOTES);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const totalQuotesAmount = quotes.reduce((sum, q) => sum + q.amount, 0);
  const totalAcceptedAmount = quotes
    .filter((q) => q.status === "accepted" || q.status === "converted")
    .reduce((sum, q) => sum + q.amount, 0);

  const filteredQuotes = quotes.filter((quote) => {
    const matchesStatus =
      statusFilter === "all" ? true : quote.status === statusFilter;
    const matchesSearch =
      quote.quoteNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quote.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: Quote["status"]) => {
    switch (status) {
      case "accepted":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Accepté
          </span>
        );
      case "converted":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Converti en Facture
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            En attente client
          </span>
        );
      case "expired":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Expiré
          </span>
        );
    }
  };

  const handleConvertToInvoice = (quoteId: string) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, status: "converted" } : q))
    );
    alert("Devis converti avec succès en Facture conforme OHADA !");
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Devis & Factures Proformas
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              Régime OHADA
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Émettez des propositions commerciales, suivez les signatures et convertissez-les en factures en 1 clic.
          </p>
        </div>

        <Link href="/invoices/new">
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            className="shadow-md shadow-indigo-500/25"
          >
            Nouveau Devis
          </Button>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Devis Émis
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {formatFCFA(totalQuotesAmount)}
          </p>
          <span className="text-[11px] text-slate-400">
            {quotes.length} propositions commerciales
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Taux de Conversion
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-600 mt-2 font-mono">
            75%
          </p>
          <span className="text-[11px] text-emerald-700 font-semibold">
            {formatFCFA(totalAcceptedAmount)} convertis en commandes
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              En Négociation
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600 mt-2 font-mono">
            {formatFCFA(2850000)}
          </p>
          <span className="text-[11px] text-slate-400">
            1 devis en attente de validation client
          </span>
        </Card>
      </div>

      {/* Main Table Card */}
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <CardTitle className="text-lg font-black text-slate-900">
              Registre des Devis
            </CardTitle>
            <CardDescription>
              {filteredQuotes.length} document(s) répertorié(s)
            </CardDescription>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher devis, client, ville..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-800 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
            />
          </div>
        </CardHeader>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 py-3 px-6 border-b border-slate-100 overflow-x-auto bg-slate-50/40">
          {[
            { id: "all", label: "Tous les devis" },
            { id: "pending", label: "En attente" },
            { id: "accepted", label: "Acceptés" },
            { id: "converted", label: "Convertis en factures" },
            { id: "expired", label: "Expirés" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all",
                statusFilter === tab.id
                  ? "bg-slate-900 text-white shadow-sm font-bold"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/60"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Quotes Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="py-3.5 px-6">N° Devis</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Émis le</th>
                <th className="py-3.5 px-6">Validité</th>
                <th className="py-3.5 px-6 text-right">Montant TTC (FCFA)</th>
                <th className="py-3.5 px-6">Statut</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredQuotes.map((quote) => (
                <tr
                  key={quote.id}
                  className="hover:bg-slate-50/80 transition-colors group"
                >
                  <td className="py-4 px-6 whitespace-nowrap font-mono font-bold text-slate-900 group-hover:text-indigo-600">
                    <div className="flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-indigo-500" />
                      <span>{quote.quoteNumber}</span>
                    </div>
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap">
                    <p className="font-semibold text-slate-900">{quote.clientName}</p>
                    <p className="text-[11px] text-slate-400">{quote.city} • Cameroun</p>
                  </td>

                  <td className="py-4 px-6 text-slate-600 whitespace-nowrap">
                    {formatDate(quote.issueDate)}
                  </td>

                  <td className="py-4 px-6 text-slate-600 whitespace-nowrap">
                    {formatDate(quote.validUntil)}
                  </td>

                  <td className="py-4 px-6 text-right font-black text-slate-900 font-mono whitespace-nowrap">
                    {formatFCFA(quote.amount)}
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap">
                    {getStatusBadge(quote.status)}
                  </td>

                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      {quote.status !== "converted" && (
                        <button
                          onClick={() => handleConvertToInvoice(quote.id)}
                          className="px-2.5 py-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1 transition-colors"
                          title="Convertir en Facture"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Facturer</span>
                        </button>
                      )}
                      <button
                        className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500"
                        title="Télécharger PDF"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
