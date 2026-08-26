"use client";

import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PAYMENT_DISTRIBUTION } from "@/lib/mock-data/dashboard-data";
import { formatFCFA } from "@/lib/utils/currency";

export function PaymentMethodsChart() {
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
              data={PAYMENT_DISTRIBUTION}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={4}
              dataKey="value"
              isAnimationActive={false}
            >
              {PAYMENT_DISTRIBUTION.map((entry, index) => (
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
            75%
          </span>
          <span className="text-[11px] text-amber-600 font-bold">
            MTN MoMo & Orange
          </span>
        </div>
      </div>

      {/* Breakdown list */}
      <div className="space-y-2 pt-3 border-t border-slate-100">
        {PAYMENT_DISTRIBUTION.map((item, idx) => (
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
