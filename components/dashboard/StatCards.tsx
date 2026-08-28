"use client";

import React from "react";
import {
  Receipt,
  Wallet,
  Clock,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { formatFCFA } from "@/lib/utils/currency";
import { useBillingStore } from "@/lib/store/billing-store";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export function StatCards() {
  const { invoices } = useBillingStore();

  // Calcul dynamique des métriques réelles à partir des factures
  const totalRevenue = invoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
  const paidAmount = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
  const pendingInvoices = invoices.filter((inv) => inv.status === "sent");
  const pendingAmount = pendingInvoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
  const overdueInvoices = invoices.filter((inv) => inv.status === "overdue");
  const overdueAmount = overdueInvoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);

  const recoveryRate = totalRevenue > 0 ? Math.round((paidAmount / totalRevenue) * 100) : 100;

  const stats = [
    {
      title: "Chiffre d'Affaires Facturé",
      amount: totalRevenue,
      subtitle: `${invoices.length} facture(s) émise(s)`,
      icon: Receipt,
      iconBg: "from-indigo-600 to-blue-500 shadow-indigo-500/25",
      badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
      trendText: `${invoices.length} factures`,
    },
    {
      title: "Encaissements Réalisés",
      amount: paidAmount,
      subtitle: `Taux de recouvrement : ${recoveryRate}%`,
      icon: Wallet,
      iconBg: "from-emerald-500 to-teal-500 shadow-emerald-500/25",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      trendText: `${recoveryRate}% réglé`,
    },
    {
      title: "Factures en Attente",
      amount: pendingAmount,
      subtitle: `${pendingInvoices.length} facture(s) envoyée(s)`,
      icon: Clock,
      iconBg: "from-amber-500 to-orange-500 shadow-amber-500/25",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
      trendText: `${pendingInvoices.length} en attente`,
    },
    {
      title: "Factures en Retard",
      amount: overdueAmount,
      subtitle: `${overdueInvoices.length} relance(s) requise(s)`,
      icon: AlertTriangle,
      iconBg: "from-rose-500 to-red-600 shadow-rose-500/25",
      badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
      trendText: overdueInvoices.length > 0 ? "Action requise" : "À jour",
      isAlert: overdueInvoices.length > 0,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;

        return (
          <Card
            key={idx}
            className={cn(
              "card-hover p-5 sm:p-6 transition-all duration-200 border-slate-100",
              stat.isAlert && "ring-1 ring-rose-200/80 bg-gradient-to-b from-rose-50/20 to-white"
            )}
          >
            <div className="flex items-center justify-between">
              <div
                className={cn(
                  "w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-lg shrink-0",
                  stat.iconBg
                )}
              >
                <Icon className="w-6 h-6" />
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border",
                  stat.badgeClass
                )}
              >
                {stat.trendText.includes("%") ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <ArrowUpRight className="w-3.5 h-3.5" />
                )}
                {stat.trendText}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase">
                {stat.title}
              </p>
              <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                {formatFCFA(stat.amount)}
              </h4>
              <p className="text-xs font-medium text-slate-400 mt-1.5 flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-300" />
                {stat.subtitle}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
