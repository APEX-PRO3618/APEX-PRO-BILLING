"use client";

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useBillingStore } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";

const METHOD_COLORS: Record<string, string> = {
  "MTN Mobile Money": "#FFCC00",
  "Orange Money": "#FF7900",
  "Wave": "#1DC4FF",
  "Virement Bancaire": "#4F46E5",
  "Espèces": "#10B981",
  "Autre": "#94A3B8",
};

export function PaymentMethodsChart() {
  const { invoices } = useBillingStore();

  const { distribution, totalPaid, momoPercentage } = useMemo(() => {
    const paidInvoices = invoices.filter((inv) => inv.status === "paid");
    const total = paidInvoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);

    const map: Record<string, number> = {
      "MTN Mobile Money": 0,
      "Orange Money": 0,
      "Wave": 0,
      "Virement Bancaire": 0,
    };

    paidInvoices.forEach((inv) => {
      const method = inv.paymentMethod || "Virement Bancaire";
      let key = "Virement Bancaire";
      if (method.includes("MTN")) key = "MTN Mobile Money";
      else if (method.includes("Orange")) key = "Orange Money";
      else if (method.includes("Wave")) key = "Wave";
      else if (method.includes("Espèces")) key = "Espèces";

      map[key] = (map[key] || 0) + (Number(inv.total) || 0);
    });

    const dist = Object.entries(map).map(([name, amount]) => {
      const value = total > 0 ? Math.round((amount / total) * 100) : 0;
      return {
        name,
        amount,
        value,
        color: METHOD_COLORS[name] || "#6366F1",
      };
    });

    const momoSum = (map["MTN Mobile Money"] || 0) + (map["Orange Money"] || 0) + (map["Wave"] || 0);
    const momoPct = total > 0 ? Math.round((momoSum / total) * 100) : 0;

    return { distribution: dist, totalPaid: total, momoPercentage: momoPct };
  }, [invoices]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-2xl shadow-elevated border border-slate-800 text-xs">
          <p className="font-bold text-slate-200">{data.name}</p>
          <p className="text-emerald-400 font-extrabold text-sm mt-0.5">
            {formatFCFA(data.amount)}
          </p>
          <p className="text-slate-400 text-[11px] mt-0.5">{data.value}% du total encaissé</p>
        </div>
      );
    }
    return null;
  };

  const chartData = distribution.some((d) => d.amount > 0)
    ? distribution.filter((d) => d.amount > 0)
    : [{ name: "En attente d'encaissement", amount: 0, value: 100, color: "#E2E8F0" }];

  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader className="pb-0">
        <div>
          <CardTitle className="text-lg font-black text-slate-900">
            Canaux d&apos;Encaissement
          </CardTitle>
          <CardDescription>
            Répartition Mobile Money & Banque
          </CardDescription>
        </div>
      </CardHeader>

      <div className="relative w-full h-52 flex items-center justify-center my-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={4}
              dataKey="value"
              isAnimationActive={false}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="none"
                  className="transition-all duration-200 hover:opacity-80"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Mobile Money
          </span>
          <span className="text-2xl font-black text-slate-900">
            {momoPercentage}%
          </span>
          <span className="text-[11px] text-amber-600 font-bold">
            MTN MoMo, Orange & Wave
          </span>
        </div>
      </div>

      {/* Breakdown list */}
      <div className="space-y-2 pt-3 border-t border-slate-100">
        {distribution.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs font-semibold text-slate-700 truncate">
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0 ml-2">
              <span className="text-xs font-bold text-slate-900 whitespace-nowrap">
                {formatFCFA(item.amount)}
              </span>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-md">
                {item.value}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
