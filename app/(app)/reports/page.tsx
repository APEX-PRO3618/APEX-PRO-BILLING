"use client";

import React from "react";
import {
  BarChart3,
  Download,
  Calendar,
  Building2,
  FileCheck,
  TrendingUp,
  FileSpreadsheet,
  CheckCircle2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatFCFA } from "@/lib/utils/currency";

const MONTHLY_TAX_REPORTS = [
  {
    month: "Août 2026",
    revenueHT: 15635593,
    tva18: 2814407,
    tvaDeductible: 650000,
    netTva: 2164407,
    status: "ready",
  },
  {
    month: "Juillet 2026",
    revenueHT: 14750000,
    tva18: 2655000,
    tvaDeductible: 580000,
    netTva: 2075000,
    status: "declared",
  },
  {
    month: "Juin 2026",
    revenueHT: 12200000,
    tva18: 2196000,
    tvaDeductible: 420000,
    netTva: 1776000,
    status: "declared",
  },
  {
    month: "Mai 2026",
    revenueHT: 13500000,
    tva18: 2430000,
    tvaDeductible: 510000,
    netTva: 1920000,
    status: "declared",
  },
];

export default function ReportsPage() {
  const handleExport = (format: string) => {
    alert(`Export du relevé de TVA OHADA au format ${format} téléchargé avec succès !`);
  };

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
              Taux Standard 18%
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Générez vos déclarations mensuelles de chiffre d&apos;affaires et de TVA conformes aux exigences fiscales CEMAC / OHADA.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            icon={<FileSpreadsheet className="w-4 h-4" />}
            onClick={() => handleExport("Excel/CSV")}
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
            CA Facturé HT (Août)
          </span>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {formatFCFA(15635593)}
          </p>
          <span className="text-[11px] text-slate-400">
            Assiette imposable OHADA
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            TVA Collectée (18%)
          </span>
          <p className="text-2xl font-black text-indigo-600 mt-2 font-mono">
            {formatFCFA(2814407)}
          </p>
          <span className="text-[11px] text-indigo-700 font-semibold">
            TVA brute sur ventes
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            TVA Déductible
          </span>
          <p className="text-2xl font-black text-slate-700 mt-2 font-mono">
            {formatFCFA(650000)}
          </p>
          <span className="text-[11px] text-slate-400">
            Achats & charges certifiées
          </span>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-emerald-50 via-white to-white border-emerald-200">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
            Net TVA à Déclarer (DGI)
          </span>
          <p className="text-2xl font-black text-emerald-600 mt-2 font-mono">
            {formatFCFA(2164407)}
          </p>
          <span className="text-[11px] text-emerald-700 font-bold">
            À verser avant le 15 Septembre
          </span>
        </Card>
      </div>

      {/* Monthly Breakdown Table */}
      <Card className="overflow-hidden">
        <CardHeader className="pb-4 border-b border-slate-100">
          <CardTitle className="text-lg font-black text-slate-900">
            Historique des Déclarations Mensuelles de TVA
          </CardTitle>
          <CardDescription>
            Conforme au code général des impôts (Centre des Impôts de Douala - Akwa)
          </CardDescription>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
            <thead>
              <tr className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-100">
                <th className="py-3.5 px-6">Période Fiscale</th>
                <th className="py-3.5 px-6 text-right">CA Hors Taxes (HT)</th>
                <th className="py-3.5 px-6 text-right">TVA Brute (18%)</th>
                <th className="py-3.5 px-6 text-right">TVA Déductible</th>
                <th className="py-3.5 px-6 text-right">Net à Déclarer</th>
                <th className="py-3.5 px-6">Statut DGI</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MONTHLY_TAX_REPORTS.map((rep, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-2 whitespace-nowrap">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span>{rep.month}</span>
                  </td>
                  <td className="py-4 px-6 text-right font-mono text-slate-700 whitespace-nowrap">
                    {formatFCFA(rep.revenueHT)}
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-bold text-indigo-600 whitespace-nowrap">
                    {formatFCFA(rep.tva18)}
                  </td>
                  <td className="py-4 px-6 text-right font-mono text-slate-500 whitespace-nowrap">
                    {formatFCFA(rep.tvaDeductible)}
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-black text-slate-900 whitespace-nowrap">
                    {formatFCFA(rep.netTva)}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    {rep.status === "declared" ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Télé-déclaré
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                        Prêt à déclarer
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <button
                      onClick={() => handleExport("PDF")}
                      className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-900"
                      title="Télécharger liasse"
                    >
                      <Download className="w-4 h-4" />
                    </button>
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
