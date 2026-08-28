"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Receipt,
  Plus,
  Search,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Building2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBillingStore } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

export interface Quote {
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

export default function QuotesPage() {
  const { company } = useBillingStore();
  const [quotes, setQuotes] = useState<Quote[]>([]);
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
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Devis & Factures Proformas
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Émettez vos propositions commerciales certifiées et convertissez-les en factures OHADA en 1 clic
          </p>
        </div>

        <Link href="/invoices/new">
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            className="shadow-lg shadow-indigo-600/25 rounded-2xl"
          >
            Nouveau Devis / Proforma
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card className="p-5 border-slate-100">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Total Proposé (TTC)
          </p>
          <h3 className="text-2xl font-black text-slate-900 mt-1">
            {formatFCFA(totalQuotesAmount)}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {quotes.length} devis enregistrés
          </p>
        </Card>

        <Card className="p-5 border-slate-100">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Devis Acceptés & Convertis
          </p>
          <h3 className="text-2xl font-black text-emerald-600 mt-1">
            {formatFCFA(totalAcceptedAmount)}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Taux de concrétisation : {quotes.length > 0 ? Math.round((totalAcceptedAmount / totalQuotesAmount) * 100) : 0}%
          </p>
        </Card>

        <Card className="p-5 border-slate-100">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            En Attente de Validation
          </p>
          <h3 className="text-2xl font-black text-amber-600 mt-1">
            {formatFCFA(
              quotes
                .filter((q) => q.status === "pending")
                .reduce((s, q) => s + q.amount, 0)
            )}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {quotes.filter((q) => q.status === "pending").length} devis en cours
          </p>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4 border-slate-100">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par N° de devis, client, ville..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-800 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            {["all", "pending", "accepted", "converted", "expired"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all",
                  statusFilter === st
                    ? "bg-slate-900 text-white shadow-sm font-bold"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                )}
              >
                {st === "all"
                  ? "Tous"
                  : st === "pending"
                  ? "En attente"
                  : st === "accepted"
                  ? "Acceptés"
                  : st === "converted"
                  ? "Convertis"
                  : "Expirés"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Quotes List / Empty State */}
      {filteredQuotes.length === 0 ? (
        <Card className="p-12 text-center border-slate-100">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Receipt className="w-7 h-7" />
          </div>
          <h3 className="text-base font-black text-slate-900">
            Aucun devis enregistré
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
            Établissez des devis professionnels certifiés OHADA en FCFA et convertissez-les en facture en un clic.
          </p>
          <Link href="/invoices/new">
            <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
              Créer une Proposition
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQuotes.map((quote) => (
            <Card
              key={quote.id}
              className="p-5 border-slate-100 hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono font-bold text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {quote.quoteNumber}
                    </span>
                    <h4 className="font-bold text-slate-900 text-base mt-2">
                      {quote.clientName}
                    </h4>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{quote.city}, {company.country || "Cameroun"}</span>
                    </p>
                  </div>
                  {getStatusBadge(quote.status)}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="text-slate-400">Date d&apos;émission</p>
                    <p className="font-semibold text-slate-700">{formatDate(quote.issueDate)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Validité jusqu&apos;au</p>
                    <p className="font-semibold text-slate-700">{formatDate(quote.validUntil)}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-xs text-slate-500">Montant Net TTC :</span>
                  <span className="text-lg font-black text-slate-900">
                    {formatFCFA(quote.amount)}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    title="Aperçu"
                    className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    title="Télécharger"
                    className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>

                {quote.status === "accepted" && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleConvertToInvoice(quote.id)}
                    className="rounded-xl text-xs"
                    icon={<FileText className="w-3.5 h-3.5" />}
                  >
                    Convertir en Facture
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
