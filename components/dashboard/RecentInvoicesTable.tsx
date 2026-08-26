"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Search,
  Download,
  Eye,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { RECENT_INVOICES, InvoiceStatus } from "@/lib/mock-data/dashboard-data";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

export function RecentInvoicesTable() {
  const [filter, setFilter] = useState<"all" | InvoiceStatus>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInvoices = RECENT_INVOICES.filter((inv) => {
    const matchesFilter = filter === "all" ? true : inv.status === filter;
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.client.city.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filterTabs: { id: "all" | InvoiceStatus; label: string; count: number }[] = [
    { id: "all", label: "Toutes", count: RECENT_INVOICES.length },
    {
      id: "paid",
      label: "Payées",
      count: RECENT_INVOICES.filter((i) => i.status === "paid").length,
    },
    {
      id: "sent",
      label: "En attente",
      count: RECENT_INVOICES.filter((i) => i.status === "sent").length,
    },
    {
      id: "overdue",
      label: "En retard",
      count: RECENT_INVOICES.filter((i) => i.status === "overdue").length,
    },
    {
      id: "draft",
      label: "Brouillons",
      count: RECENT_INVOICES.filter((i) => i.status === "draft").length,
    },
  ];

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-black text-slate-900">
              Dernières Factures Émises
            </CardTitle>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
              {filteredInvoices.length} factures
            </span>
          </div>
          <CardDescription>
            Gérez vos émissions, suivez les encaissements et relancez en 1 clic
          </CardDescription>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filtrer client, N°..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs text-slate-800 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
            />
          </div>
          <Link
            href="/invoices"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline shrink-0 hidden sm:inline-flex items-center gap-1"
          >
            Voir tout <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </CardHeader>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 py-3 px-1 border-b border-slate-100 overflow-x-auto">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5",
              filter === tab.id
                ? "bg-slate-900 text-white shadow-sm font-bold"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                "px-1.5 py-0.5 rounded-md text-[10px]",
                filter === tab.id
                  ? "bg-slate-700 text-slate-200"
                  : "bg-slate-200/70 text-slate-600"
              )}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto -mx-6 sm:mx-0">
        <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
          <thead>
            <tr className="bg-slate-50/70 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
              <th className="py-3 px-4 sm:px-6">N° Facture</th>
              <th className="py-3 px-4 sm:px-6">Client</th>
              <th className="py-3 px-4 sm:px-6 hidden md:table-cell">Émise le</th>
              <th className="py-3 px-4 sm:px-6 hidden sm:table-cell">Échéance</th>
              <th className="py-3 px-4 sm:px-6">Montant TTC</th>
              <th className="py-3 px-4 sm:px-6">Statut</th>
              <th className="py-3 px-4 sm:px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredInvoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="hover:bg-slate-50/80 transition-colors group"
              >
                {/* Invoice Number */}
                <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors font-mono tracking-tight"
                    >
                      {invoice.invoiceNumber}
                    </Link>
                  </div>
                </td>

                {/* Client Info */}
                <td className="py-4 px-4 sm:px-6">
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
                <td className="py-4 px-4 sm:px-6 hidden md:table-cell text-slate-600 font-medium whitespace-nowrap">
                  {formatDate(invoice.issueDate)}
                </td>

                {/* Due Date */}
                <td className="py-4 px-4 sm:px-6 hidden sm:table-cell whitespace-nowrap">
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
                <td className="py-4 px-4 sm:px-6 font-black text-slate-900 text-sm whitespace-nowrap">
                  {formatFCFA(invoice.amount)}
                </td>

                {/* Status Badge */}
                <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                  <StatusBadge status={invoice.status} />
                </td>

                {/* Actions */}
                <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    {invoice.status === "overdue" ? (
                      <button
                        title="Relancer par WhatsApp"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span className="hidden lg:inline">Relance WhatsApp</span>
                      </button>
                    ) : (
                      <button
                        title="Télécharger PDF"
                        className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}

                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
                      title="Voir le détail"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>
          Affichage de <strong>{filteredInvoices.length}</strong> sur{" "}
          <strong>{RECENT_INVOICES.length}</strong> factures
        </p>
        <Link
          href="/invoices"
          className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
        >
          Accéder au module complet de facturation →
        </Link>
      </div>
    </Card>
  );
}
