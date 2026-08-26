"use client";

import React, { useState } from "react";
import {
  Wallet,
  Smartphone,
  Building2,
  QrCode,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  Download,
  CreditCard,
  Sparkles,
  Zap,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";

interface Transaction {
  id: string;
  txId: string;
  invoiceNumber: string;
  clientName: string;
  amount: number;
  channel: "MTN MoMo" | "Orange Money" | "Virement Bancaire" | "Wave" | "Express Union";
  date: string;
  status: "completed" | "processing";
  phoneOrAccount: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "tx_1",
    txId: "MOMO-DLA-88910",
    invoiceNumber: "INV-2026-0094",
    clientName: "Douala Logistics & Transit SARL",
    amount: 3858600,
    channel: "MTN MoMo",
    date: "2026-08-25T15:30:00",
    status: "completed",
    phoneOrAccount: "+237 6 99 12 34 56",
  },
  {
    id: "tx_2",
    txId: "VIR-AFRILAND-2026-889",
    invoiceNumber: "INV-2026-0091",
    clientName: "Kribi Port Services SA",
    amount: 4838000,
    channel: "Virement Bancaire",
    date: "2026-08-15T11:45:00",
    status: "completed",
    phoneOrAccount: "Afriland First Bank (CM21...)",
  },
  {
    id: "tx_3",
    txId: "OM-YDE-44120",
    invoiceNumber: "INV-2026-0088",
    clientName: "Yaoundé Digital Hub",
    amount: 1450000,
    channel: "Orange Money",
    date: "2026-08-12T09:15:00",
    status: "completed",
    phoneOrAccount: "+237 6 77 45 89 12",
  },
  {
    id: "tx_4",
    txId: "MOMO-BAF-33201",
    invoiceNumber: "INV-2026-0087",
    clientName: "Société Camerounaise d'Agro-Industrie",
    amount: 1200000,
    channel: "MTN MoMo",
    date: "2026-08-05T14:20:00",
    status: "completed",
    phoneOrAccount: "+237 6 77 23 45 67",
  },
  {
    id: "tx_5",
    txId: "EU-CASH-1002",
    invoiceNumber: "INV-2026-0085",
    clientName: "BTP & Bâtiments du Wouri",
    amount: 954100,
    channel: "Express Union",
    date: "2026-08-02T16:00:00",
    status: "completed",
    phoneOrAccount: "Guichet Akwa Douala",
  },
];

export default function PaymentsPage() {
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [searchTerm, setSearchTerm] = useState("");
  const [channelFilter, setChannelFilter] = useState<string>("all");

  const totalCollected = transactions.reduce((sum, t) => sum + t.amount, 0);

  const filteredTransactions = transactions.filter((tx) => {
    const matchesChannel =
      channelFilter === "all" ? true : tx.channel === channelFilter;
    const matchesSearch =
      tx.txId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesChannel && matchesSearch;
  });

  const getChannelBadge = (channel: Transaction["channel"]) => {
    switch (channel) {
      case "MTN MoMo":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/15 text-amber-800 border border-amber-400/30">
            <span className="w-2 h-2 rounded-full bg-[#FFCC00]" />
            MTN MoMo
          </span>
        );
      case "Orange Money":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-500/15 text-orange-800 border border-orange-500/30">
            <span className="w-2 h-2 rounded-full bg-[#FF7900]" />
            Orange Money
          </span>
        );
      case "Virement Bancaire":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <Building2 className="w-3 h-3" />
            Virement Bancaire
          </span>
        );
      case "Express Union":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Express Union
          </span>
        );
      default:
        return <span>{channel}</span>;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Paiements & Encaissements
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Passerelle Cameroun Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Visualisez tous les règlements reçus par MTN Mobile Money, Orange Money, Wave et virement bancaire.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            icon={<Download className="w-4 h-4" />}
          >
            Relevé Excel / PDF
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Zap className="w-4 h-4" />}
            className="shadow-md shadow-indigo-500/25"
          >
            Lien d&apos;Encaissement
          </Button>
        </div>
      </div>

      {/* 3 Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-5 bg-gradient-to-br from-amber-500/10 via-white to-white border-amber-200/60">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">
              MTN MoMo & Orange Money
            </span>
            <Smartphone className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {formatFCFA(10222500)}
          </p>
          <span className="text-[11px] text-amber-700 font-bold">
            75% du volume global collecté
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Virements Bancaires
            </span>
            <Building2 className="w-5 h-5 text-indigo-600" />
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {formatFCFA(4838000)}
          </p>
          <span className="text-[11px] text-slate-400">
            Afriland First Bank Cameroun
          </span>
        </Card>

        <Card className="p-5 bg-emerald-50/40 border-emerald-200/60">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
              Total Encaissé (Mois)
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-emerald-600 mt-2 font-mono">
            {formatFCFA(totalCollected)}
          </p>
          <span className="text-[11px] text-emerald-700 font-semibold">
            0% de rejet de transaction
          </span>
        </Card>
      </div>

      {/* Main Transactions Table */}
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <CardTitle className="text-lg font-black text-slate-900">
              Historique des Transactions
            </CardTitle>
            <CardDescription>
              {filteredTransactions.length} règlements vérifiés
            </CardDescription>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher réf, facture, client..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-800 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:outline-none transition-all"
            />
          </div>
        </CardHeader>

        {/* Filter Channels */}
        <div className="flex items-center gap-2 py-3 px-6 border-b border-slate-100 overflow-x-auto bg-slate-50/40">
          {[
            { id: "all", label: "Tous les canaux" },
            { id: "MTN MoMo", label: "MTN Mobile Money" },
            { id: "Orange Money", label: "Orange Money" },
            { id: "Virement Bancaire", label: "Virements" },
            { id: "Express Union", label: "Express Union" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setChannelFilter(tab.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all",
                channelFilter === tab.id
                  ? "bg-slate-900 text-white shadow-sm font-bold"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/60"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="py-3.5 px-6">Réf. Transaction</th>
                <th className="py-3.5 px-6">Facture Associée</th>
                <th className="py-3.5 px-6">Client / Origine</th>
                <th className="py-3.5 px-6">Moyen de Paiement</th>
                <th className="py-3.5 px-6 text-right">Montant Encaissé</th>
                <th className="py-3.5 px-6">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-4 px-6 whitespace-nowrap font-mono font-bold text-slate-900">
                    {tx.txId}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="font-mono text-indigo-600 font-bold">
                      {tx.invoiceNumber}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <p className="font-semibold text-slate-900">{tx.clientName}</p>
                    <p className="text-[11px] text-slate-400 font-mono">
                      {tx.phoneOrAccount}
                    </p>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    {getChannelBadge(tx.channel)}
                  </td>
                  <td className="py-4 px-6 text-right font-black text-emerald-600 font-mono text-sm whitespace-nowrap">
                    +{formatFCFA(tx.amount)}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Validé
                    </span>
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
