"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  DollarSign,
  TrendingUp,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { useBilling, InvoiceFull } from "@/lib/store/billing-store";
import { InvoiceStatus } from "@/lib/mock-data/dashboard-data";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

export default function InvoicesListPage() {
  const { invoices, deleteInvoice } = useBilling();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | InvoiceStatus>("all");

  // Totaux métriques calculés en direct
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalCollected = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.total, 0);
  const totalPending = invoices
    .filter((inv) => inv.status === "sent")
    .reduce((sum, inv) => sum + inv.total, 0);
  const totalOverdue = invoices
    .filter((inv) => inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.total, 0);

  // Filtrage
  const filteredInvoices = invoices.filter((invoice) => {
    const matchesStatus =
      statusFilter === "all" ? true : invoice.status === statusFilter;
    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filterTabs: { id: "all" | InvoiceStatus; label: string; count: number }[] = [
    { id: "all", label: "Toutes les factures", count: invoices.length },
    {
      id: "paid",
      label: "Payées",
      count: invoices.filter((i) => i.status === "paid").length,
    },
    {
      id: "sent",
      label: "En attente",
      count: invoices.filter((i) => i.status === "sent").length,
    },
    {
      id: "overdue",
      label: "En retard",
      count: invoices.filter((i) => i.status === "overdue").length,
    },
    {
      id: "draft",
      label: "Brouillons",
      count: invoices.filter((i) => i.status === "draft").length,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Facturation & Émissions
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              Devise FCFA (XAF)
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Gérez vos devis, factures émises, relances clients et suivi des encaissements en zone OHADA.
          </p>
        </div>

        <Link href="/invoices/new">
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            className="shadow-md shadow-indigo-500/25"
          >
            Nouvelle Facture
          </Button>
        </Link>
      </div>

      {/* Top 4 Summary Stat Mini Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Invoiced */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Facturé
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-slate-900 mt-2 font-mono">
            {formatFCFA(totalInvoiced)}
          </p>
          <span className="text-[11px] text-slate-400">
            {invoices.length} factures générées
          </span>
        </Card>

        {/* Total Collected */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Encaissé
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-emerald-600 mt-2 font-mono">
            {formatFCFA(totalCollected)}
          </p>
          <span className="text-[11px] text-emerald-700 font-semibold">
            {invoices.length > 0
              ? Math.round((totalCollected / totalInvoiced) * 100)
              : 0}
            % de taux de recouvrement
          </span>
        </Card>

        {/* Total Pending */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              En Attente
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-amber-600 mt-2 font-mono">
            {formatFCFA(totalPending)}
          </p>
          <span className="text-[11px] text-amber-700 font-semibold">
            {invoices.filter((i) => i.status === "sent").length} facture(s) en cours
          </span>
        </Card>

        {/* Total Overdue */}
        <Card className="p-5 border-rose-200/70 bg-gradient-to-b from-rose-50/20 to-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
              En Retard
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-black text-rose-600 mt-2 font-mono">
            {formatFCFA(totalOverdue)}
          </p>
          <span className="text-[11px] text-rose-600 font-bold">
            {invoices.filter((i) => i.status === "overdue").length} relance(s) requise(s)
          </span>
        </Card>
      </div>

      {/* Main Table Card */}
      <Card className="overflow-hidden">
        {/* Table Search and Filters Toolbar */}
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <CardTitle className="text-lg font-black text-slate-900">
              Registre des Factures
            </CardTitle>
            <CardDescription>
              {filteredInvoices.length} facture(s) affichée(s)
            </CardDescription>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher par client, N°, ville..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-800 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
              />
            </div>
          </div>
        </CardHeader>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 py-3 px-6 border-b border-slate-100 overflow-x-auto bg-slate-50/40">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2",
                statusFilter === tab.id
                  ? "bg-slate-900 text-white shadow-sm font-bold"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/60"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "px-1.5 py-0.5 rounded-md text-[10px]",
                  statusFilter === tab.id
                    ? "bg-slate-700 text-slate-200"
                    : "bg-slate-200 text-slate-600"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Responsive Invoices Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="py-3.5 px-6">N° Facture</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Date d&apos;Émission</th>
                <th className="py-3.5 px-6">Échéance</th>
                <th className="py-3.5 px-6 text-right">Montant TTC</th>
                <th className="py-3.5 px-6">Statut</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <FileText className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                    <p className="font-semibold text-slate-700">
                      Aucune facture trouvée
                    </p>
                    <p className="text-xs text-slate-400">
                      Modifiez votre recherche ou créez une nouvelle facture.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {/* Invoice ID */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <Link
                        href={`/invoices/${invoice.id}`}
                        className="flex items-center gap-2.5"
                      >
                        <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <span className="font-mono font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {invoice.invoiceNumber}
                        </span>
                      </Link>
                    </td>

                    {/* Client Name & City */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 shadow-sm",
                            invoice.client.avatarBg
                          )}
                        >
                          {invoice.client.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate max-w-[180px] sm:max-w-[240px]">
                            {invoice.client.name}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            {invoice.client.city} • {invoice.client.country}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Issue Date */}
                    <td className="py-4 px-6 whitespace-nowrap text-slate-600 font-medium">
                      {formatDate(invoice.issueDate)}
                    </td>

                    {/* Due Date */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <span
                        className={cn(
                          "font-medium",
                          invoice.status === "overdue"
                            ? "text-rose-600 font-bold"
                            : "text-slate-600"
                        )}
                      >
                        {formatDate(invoice.dueDate)}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-4 px-6 text-right whitespace-nowrap font-black text-slate-900 text-sm font-mono">
                      {formatFCFA(invoice.total)}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-6 whitespace-nowrap">
                      <StatusBadge status={invoice.status} />
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {invoice.status === "overdue" && (
                          <Link
                            href={`/invoices/${invoice.id}`}
                            className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                            title="Relancer par WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </Link>
                        )}

                        <Link
                          href={`/invoices/${invoice.id}`}
                          className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                          title="Voir le détail"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>

                        <Link
                          href={`/invoices/${invoice.id}/edit`}
                          className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => {
                            if (
                              confirm(
                                `Supprimer définitivement la facture ${invoice.invoiceNumber} ?`
                              )
                            ) {
                              deleteInvoice(invoice.id);
                            }
                          }}
                          className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
