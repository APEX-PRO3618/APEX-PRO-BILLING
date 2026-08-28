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
  Plus,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { useBillingStore, InvoiceStatus } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

export function RecentInvoicesTable() {
  const { invoices } = useBillingStore();
  const [filter, setFilter] = useState<"all" | InvoiceStatus>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInvoices = invoices.filter((inv) => {
    const matchesFilter = filter === "all" ? true : inv.status === filter;
    const matchesSearch =
      inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inv.client?.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inv.client?.city || "").toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filterTabs: { id: "all" | InvoiceStatus; label: string; count: number }[] = [
    { id: "all", label: "Toutes", count: invoices.length },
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
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-black text-slate-900">
              Dernières Factures Émises
            </CardTitle>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
              {filteredInvoices.length} facture(s)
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

      {/* Responsive Table or Empty State */}
      {filteredInvoices.length === 0 ? (
        <div className="py-12 px-4 text-center">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <FileText className="w-7 h-7" />
          </div>
          <h3 className="text-base font-black text-slate-900">
            Aucune facture enregistrée
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
            Votre registre est prêt. Créez votre première facture professionnelle certifiée OHADA en quelques clics.
          </p>
          <Link href="/invoices/new">
            <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />}>
              Nouvelle Facture
            </Button>
          </Link>
        </div>
      ) : (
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
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                >
                  {/* Invoice Number */}
                  <td className="py-4 px-4 sm:px-6 font-mono font-bold text-slate-900 whitespace-nowrap">
                    <Link
                      href={`/invoices/${invoice.id}`}
                      className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1.5"
                    >
                      <FileText className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                      {invoice.invoiceNumber}
                    </Link>
                  </td>

                  {/* Client Info */}
                  <td className="py-4 px-4 sm:px-6">
                    <div className="font-bold text-slate-900">{invoice.client?.name || "Client"}</div>
                    <div className="text-xs text-slate-400">
                      {invoice.client?.city ? `${invoice.client.city}, ${invoice.client.country}` : invoice.client?.email || ""}
                    </div>
                  </td>

                  {/* Issue Date */}
                  <td className="py-4 px-4 sm:px-6 text-slate-600 hidden md:table-cell whitespace-nowrap">
                    {formatDate(invoice.issueDate)}
                  </td>

                  {/* Due Date */}
                  <td className="py-4 px-4 sm:px-6 text-slate-600 hidden sm:table-cell whitespace-nowrap">
                    {formatDate(invoice.dueDate)}
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-4 sm:px-6 font-black text-slate-900 text-sm whitespace-nowrap">
                    {formatFCFA(invoice.total)}
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                    <StatusBadge status={invoice.status} />
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      {invoice.status === "overdue" ? (
                        <a
                          href={`https://wa.me/${(invoice.client?.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                            `Bonjour ${invoice.client?.name}, nous vous informons que la facture N° ${invoice.invoiceNumber} d'un montant de ${formatFCFA(invoice.total)} est arrivée à échéance. Merci de procéder au règlement.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Relancer par WhatsApp"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span className="hidden lg:inline">Relance WhatsApp</span>
                        </a>
                      ) : (
                        <Link
                          href={`/invoices/${invoice.id}`}
                          title="Aperçu & PDF"
                          className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors inline-block"
                        >
                          <Download className="w-4 h-4" />
                        </Link>
                      )}

                      <Link
                        href={`/invoices/${invoice.id}`}
                        className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors inline-block"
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
      )}

      {/* Table Footer */}
      {filteredInvoices.length > 0 && (
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Affichage de <strong>{filteredInvoices.length}</strong> sur{" "}
            <strong>{invoices.length}</strong> facture(s)
          </p>
          <Link
            href="/invoices"
            className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1"
          >
            Accéder au registre complet de facturation →
          </Link>
        </div>
      )}
    </Card>
  );
}
