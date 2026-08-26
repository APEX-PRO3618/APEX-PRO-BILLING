"use client";

import React from "react";
import {
  ArrowUpRight,
  Receipt,
  Wallet,
  Clock,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import { formatFCFA } from "@/lib/utils/currency";
import { DASHBOARD_STATS } from "@/lib/mock-data/dashboard-data";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

export function StatCards() {
  const stats = [
    {
      title: "Chiffre d'Affaires Facturé",
      amount: DASHBOARD_STATS.totalRevenue.amount,
      growth: DASHBOARD_STATS.totalRevenue.growth,
      subtitle: DASHBOARD_STATS.totalRevenue.subLabel,
      icon: Receipt,
      iconBg: "from-indigo-600 to-blue-500 shadow-indigo-500/25",
      badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
      trendText: `+${DASHBOARD_STATS.totalRevenue.growth}%`,
    },
    {
      title: "Encaissements Réalisés",
      amount: DASHBOARD_STATS.paidAmount.amount,
      growth: DASHBOARD_STATS.paidAmount.growth,
      subtitle: DASHBOARD_STATS.paidAmount.subLabel,
      icon: Wallet,
      iconBg: "from-emerald-500 to-teal-500 shadow-emerald-500/25",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      trendText: `+${DASHBOARD_STATS.paidAmount.growth}%`,
    },
    {
      title: "Factures en Attente",
      amount: DASHBOARD_STATS.pendingAmount.amount,
      subtitle: `${DASHBOARD_STATS.pendingAmount.count} factures envoyées`,
      icon: Clock,
      iconBg: "from-amber-500 to-orange-500 shadow-amber-500/25",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
      trendText: "À échéance",
    },
    {
      title: "Factures en Retard",
      amount: DASHBOARD_STATS.overdueAmount.amount,
      subtitle: `${DASHBOARD_STATS.overdueAmount.count} relances requises`,
      icon: AlertTriangle,
      iconBg: "from-rose-500 to-red-600 shadow-rose-500/25",
      badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
      trendText: "Action requise",
      isAlert: true,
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
                {stat.trendText.includes("+") ? (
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
