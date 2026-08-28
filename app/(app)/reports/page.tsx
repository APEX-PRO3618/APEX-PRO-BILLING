"use client";

import React, { useMemo } from "react";
import {
  BarChart3,
  Download,
  Calendar,
  Building2,
  FileCheck,
  TrendingUp,
  FileSpreadsheet,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatFCFA } from "@/lib/utils/currency";
import { useBillingStore } from "@/lib/store/billing-store";
import Link from "next/link";

const MONTH_NAMES = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

export default function ReportsPage() {
  const { invoices, company } = useBillingStore();

  const handleExport = (format: string) => {
    window.print();
  };

  // Calcul dynamique des rapports fiscaux par mois
  const monthlyReports = useMemo(() => {
    const map: Record<string, { month: string; year: number; revenueHT: number; tva: number; count: number }> = {};
    const now = new Date();

    // Initialiser les 6 derniers mois
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      map[key] = {
        month: `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`,
        year: d.getFullYear(),
        revenueHT: 0,
        tva: 0,
        count: 0,
      };
    }

    invoices.forEach((inv) => {
      const d = new Date(inv.issueDate || inv.createdAt);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!map[key]) {
        map[key] = {
          month: `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`,
          year: d.getFullYear(),
          revenueHT: 0,
          tva: 0,
          count: 0,
        };
      }
      map[key].revenueHT += (Number(inv.subtotal) || 0);
      map[key].tva += (Number(inv.taxAmount) || 0);
      map[key].count += 1;
    });

    return Object.values(map).reverse();
  }, [invoices]);

  const currentMonthReport = monthlyReports[0] || {
    revenueHT: 0,
    tva: 0,
  };

  const totalHT = invoices.reduce((acc, inv) => acc + (Number(inv.subtotal) || 0), 0);
  const totalTVA = invoices.reduce((acc, inv) => acc + (Number(inv.taxAmount) || 0), 0);
  const totalTTC = invoices.reduce((acc, inv) => acc + (Number(inv.total) || 0), 0);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Rapports Fiscaux & TVA OHADA
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Taux {company.tvaRate || 19.25}%
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Générez vos déclarations de chiffre d&apos;affaires et de TVA conformes aux exigences fiscales CEMAC / OHADA ({company.country || "Cameroun"}).
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            icon={<FileSpreadsheet className="w-4 h-4" />}
            onClick={() => handleExport("Excel")}
          >
            Export Excel
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Download className="w-4 h-4" />}
            onClick={() => handleExport("PDF")}
            className="shadow-md shadow-indigo-500/25"
          >
            Liasse Fiscale PDF
          </Button>
        </div>
      </div>

      {/* Tax Summary Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="p-5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            CA Global HT
          </span>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {formatFCFA(totalHT)}
          </p>
          <span className="text-[11px] text-slate-400">
            Assiette imposable OHADA
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            TVA Collectée ({company.tvaRate || 19.25}%)
          </span>
          <p className="text-2xl font-black text-indigo-600 mt-2 font-mono">
            {formatFCFA(totalTVA)}
          </p>
          <span className="text-[11px] text-indigo-700 font-semibold">
            TVA brute sur prestations
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Total Facturé TTC
          </span>
          <p className="text-2xl font-black text-slate-700 mt-2 font-mono">
            {formatFCFA(totalTTC)}
          </p>
          <span className="text-[11px] text-slate-400">
            {invoices.length} facture(s) émise(s)
          </span>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-emerald-50 via-white to-white border-emerald-200">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            Net TVA à Déclarer (DGI)
          </span>
          <p className="text-2xl font-black text-emerald-600 mt-2 font-mono">
            {formatFCFA(totalTVA)}
          </p>
          <span className="text-[11px] text-emerald-700 font-bold">
            Montant exigible par la DGI
          </span>
        </Card>
      </div>

      {/* Breakdown Table */}
      <Card className="overflow-hidden border-slate-100">
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base font-black text-slate-900">
            Relevé Mensuel des Déclarations TVA
          </CardTitle>
          <CardDescription>
            Ventilation mensuelle du chiffre d&apos;affaires Hors Taxes et de la TVA exigible
          </CardDescription>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
            <thead>
              <tr className="bg-slate-50/70 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="py-3 px-4 sm:px-6">Période Fiscale</th>
                <th className="py-3 px-4 sm:px-6 text-right">CA Hors Taxes (HT)</th>
                <th className="py-3 px-4 sm:px-6 text-right">TVA ({company.tvaRate || 19.25}%)</th>
                <th className="py-3 px-4 sm:px-6 text-right">Factures Émises</th>
                <th className="py-3 px-4 sm:px-6 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {monthlyReports.map((r, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 sm:px-6 font-bold text-slate-900">
                    {r.month}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right font-mono font-bold text-slate-800">
                    {formatFCFA(r.revenueHT)}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right font-mono font-bold text-indigo-600">
                    {formatFCFA(r.tva)}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right text-slate-600">
                    {r.count} facture(s)
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                      {r.count > 0 ? "Prêt à déclarer" : "Néant"}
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
