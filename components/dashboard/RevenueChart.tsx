"use client";

import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useBillingStore } from "@/lib/store/billing-store";
import { formatFCFA, formatCompactFCFA } from "@/lib/utils/currency";

const MONTH_NAMES = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];

export function RevenueChart() {
  const { invoices } = useBillingStore();
  const [activeRange, setActiveRange] = useState<"8M" | "1Y">("8M");

  // Construction dynamique des données mensuelles à partir des factures réelles
  const chartData = useMemo(() => {
    const monthsCount = activeRange === "8M" ? 8 : 12;
    const now = new Date();
    const result = [];

    for (let i = monthsCount - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthIdx = d.getMonth();
      const monthLabel = MONTH_NAMES[monthIdx];
      const year = d.getFullYear();

      // Filtrer les factures de ce mois
      const monthInvoices = invoices.filter((inv) => {
        const invDate = new Date(inv.issueDate || inv.createdAt);
        return invDate.getMonth() === monthIdx && invDate.getFullYear() === year;
      });

      const facture = monthInvoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
      const encaisse = monthInvoices
        .filter((inv) => inv.status === "paid")
        .reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);

      result.push({
        month: monthLabel,
        year,
        facture,
        encaisse,
      });
    }

    return result;
  }, [invoices, activeRange]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3.5 rounded-2xl shadow-elevated border border-slate-800 text-xs">
          <p className="font-bold text-slate-300 mb-2">{label}</p>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
                Facturé :
              </span>
              <span className="font-bold text-indigo-300">
                {formatFCFA(payload[0]?.value || 0)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                Encaissé :
              </span>
              <span className="font-bold text-emerald-400">
                {formatFCFA(payload[1]?.value || 0)}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const totalFacture = invoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);
  const totalEncaisse = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);

  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-black text-slate-900">
            Facturation & Encaissements
          </CardTitle>
          <CardDescription>
            Évolution mensuelle du chiffre d&apos;affaires et des règlements réels en FCFA
          </CardDescription>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200/80 text-xs font-semibold">
          <button
            onClick={() => setActiveRange("8M")}
            className={`px-3 py-1 rounded-xl transition-all ${
              activeRange === "8M"
                ? "bg-white text-slate-900 shadow-sm font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            8 Mois
          </button>
          <button
            onClick={() => setActiveRange("1Y")}
            className={`px-3 py-1 rounded-xl transition-all ${
              activeRange === "1Y"
                ? "bg-white text-slate-900 shadow-sm font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            12 Mois
          </button>
        </div>
      </CardHeader>

      <div className="w-full h-72 sm:h-80 pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            barGap={6}
          >
            <defs>
              <linearGradient id="factureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#4F46E5" stopOpacity={0.6} />
              </linearGradient>
              <linearGradient id="encaisseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#059669" stopOpacity={0.6} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#F1F5F9"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 11 }}
              tickFormatter={(val) => formatCompactFCFA(val)}
              dx={-5}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F8FAFC", opacity: 0.8 }} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{ paddingBottom: 15, fontSize: "12px", fontWeight: 600 }}
              formatter={(value) => (
                <span className="text-slate-700 font-semibold mr-2">
                  {value === "facture" ? "Chiffre d'Affaires Facturé" : "Encaissements Réels"}
                </span>
              )}
            />
            <Bar
              dataKey="facture"
              fill="#6366F1"
              radius={[8, 8, 0, 0]}
              maxBarSize={28}
              isAnimationActive={false}
            />
            <Bar
              dataKey="encaisse"
              fill="#10B981"
              radius={[8, 8, 0, 0]}
              maxBarSize={28}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Total Réalisé : <strong className="text-slate-800">{formatFCFA(totalEncaisse)}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Total Facturé : <strong className="text-slate-800">{formatFCFA(totalFacture)}</strong>
          </span>
        </div>
      </div>
    </Card>
  );
}
