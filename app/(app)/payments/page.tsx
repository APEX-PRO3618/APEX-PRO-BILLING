"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Wallet,
  Smartphone,
  Building2,
  QrCode,
  CheckCircle2,
  Search,
  Plus,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBillingStore } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

export default function PaymentsPage() {
  const { invoices, company } = useBillingStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [channelFilter, setChannelFilter] = useState<string>("all");

  // Dérivation des transactions réelles depuis les factures payées
  const transactions = useMemo(() => {
    return invoices
      .filter((inv) => inv.status === "paid" || (inv.paidAmount && inv.paidAmount > 0))
      .map((inv, idx) => {
        let channel = "Virement Bancaire";
        const method = inv.paymentMethod || "";
        if (method.includes("MTN")) channel = "MTN MoMo";
        else if (method.includes("Orange")) channel = "Orange Money";
        else if (method.includes("Wave")) channel = "Wave";
        else if (method.includes("Espèces")) channel = "Espèces";

        return {
          id: inv.id || `tx_${idx}`,
          txId: `REC-${inv.invoiceNumber.replace("INV-", "")}`,
          invoiceNumber: inv.invoiceNumber,
          clientName: inv.client?.name || "Client",
          amount: inv.paidAmount || inv.total,
          channel,
          date: inv.issueDate || inv.createdAt,
          status: "completed" as const,
          phoneOrAccount: inv.client?.phone || company.bankName || "Compte certifié",
        };
      });
  }, [invoices, company.bankName]);

  const totalCollected = transactions.reduce((sum, t) => sum + t.amount, 0);
  const momoCollected = transactions
    .filter((t) => t.channel === "MTN MoMo" || t.channel === "Orange Money" || t.channel === "Wave")
    .reduce((sum, t) => sum + t.amount, 0);
  const bankCollected = transactions
    .filter((t) => t.channel === "Virement Bancaire")
    .reduce((sum, t) => sum + t.amount, 0);

  const filteredTransactions = transactions.filter((tx) => {
    const matchesChannel =
      channelFilter === "all" ? true : tx.channel === channelFilter;
    const matchesSearch =
      tx.txId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesChannel && matchesSearch;
  });

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Journal des Encaissements
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Suivi en temps réel des règlements Mobile Money (MTN, Orange, Wave) et Virements bancaires
          </p>
        </div>

        <Link href="/invoices/new">
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            className="shadow-lg shadow-indigo-600/25 rounded-2xl"
          >
            Nouvelle Facture
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card className="p-5 border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Total Encaissé
              </p>
              <h3 className="text-2xl font-black text-slate-900 mt-0.5">
                {formatFCFA(totalCollected)}
              </h3>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
            {transactions.length} transaction(s) validée(s)
          </p>
        </Card>

        <Card className="p-5 border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Mobile Money (MoMo / OM)
              </p>
              <h3 className="text-2xl font-black text-amber-600 mt-0.5">
                {formatFCFA(momoCollected)}
              </h3>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
            {totalCollected > 0 ? Math.round((momoCollected / totalCollected) * 100) : 0}% des règlements totaux
          </p>
        </Card>

        <Card className="p-5 border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Virements Bancaires
              </p>
              <h3 className="text-2xl font-black text-indigo-600 mt-0.5">
                {formatFCFA(bankCollected)}
              </h3>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
            {totalCollected > 0 ? Math.round((bankCollected / totalCollected) * 100) : 0}% des règlements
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
              placeholder="Rechercher par référence, N° facture, client..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-800 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            {["all", "MTN MoMo", "Orange Money", "Virement Bancaire", "Wave"].map((ch) => (
              <button
                key={ch}
                onClick={() => setChannelFilter(ch)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all",
                  channelFilter === ch
                    ? "bg-slate-900 text-white shadow-sm font-bold"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                )}
              >
                {ch === "all" ? "Tous les canaux" : ch}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Transactions Table / Empty State */}
      <Card className="overflow-hidden border-slate-100">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base font-black text-slate-900">
            Historique des Transactions Récentes
          </CardTitle>
          <CardDescription>
            {filteredTransactions.length} transaction(s) répertoriée(s)
          </CardDescription>
        </CardHeader>

        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Wallet className="w-7 h-7" />
            </div>
            <h3 className="text-base font-black text-slate-900">
              Aucun encaissement enregistré
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-5">
              Dès qu&apos;une facture est marquée comme payée ou réglée par Mobile Money, elle apparaîtra automatiquement dans ce journal.
            </p>
            <Link href="/invoices">
              <Button variant="primary" size="sm">
                Consulter les Factures
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
              <thead>
                <tr className="bg-slate-50/70 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                  <th className="py-3 px-4 sm:px-6">Réf. Transaction</th>
                  <th className="py-3 px-4 sm:px-6">Facture</th>
                  <th className="py-3 px-4 sm:px-6">Client</th>
                  <th className="py-3 px-4 sm:px-6">Canal de Règlement</th>
                  <th className="py-3 px-4 sm:px-6">Date</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Montant Encaissé</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-slate-900">
                      {tx.txId}
                    </td>
                    <td className="py-4 px-4 sm:px-6 font-mono text-indigo-600 font-semibold">
                      <Link href={`/invoices`} className="hover:underline">
                        {tx.invoiceNumber}
                      </Link>
                    </td>
                    <td className="py-4 px-4 sm:px-6">
                      <p className="font-bold text-slate-900">{tx.clientName}</p>
                      <p className="text-[11px] text-slate-400">{tx.phoneOrAccount}</p>
                    </td>
                    <td className="py-4 px-4 sm:px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700">
                        {tx.channel}
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-slate-600">
                      {formatDate(tx.date)}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right font-black text-emerald-600 text-sm">
                      {formatFCFA(tx.amount)}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Validé
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
