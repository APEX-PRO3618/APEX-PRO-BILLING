import React from "react";
import { StatCards } from "@/components/dashboard/StatCards";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { PaymentMethodsChart } from "@/components/dashboard/PaymentMethodsChart";
import { RecentInvoicesTable } from "@/components/dashboard/RecentInvoicesTable";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { COMPANY_DATA } from "@/lib/mock-data/dashboard-data";
import { Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Welcome & Business Summary Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-card border border-slate-800">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-32 -mb-8 w-48 h-48 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Facturation Conforme OHADA • Douala, Cameroun</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Bonjour, {COMPANY_DATA.user.fullName} 👋
            </h2>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
              Votre activité est en hausse de <strong className="text-emerald-400">+23.4%</strong> ce mois-ci. Vous avez <strong className="text-white">13 630 000 FCFA</strong> encaissés sur un total de 18 450 000 FCFA facturés.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/invoices/new"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all active:scale-98"
            >
              <span>Créer une Facture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Taux TVA : 18%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Financial Stat Cards */}
      <section aria-label="Statistiques clés">
        <StatCards />
      </section>

      {/* Charts Grid */}
      <section aria-label="Graphiques analytiques" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <PaymentMethodsChart />
        </div>
      </section>

      {/* Tables and Quick Actions Grid */}
      <section aria-label="Factures récentes et relances" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentInvoicesTable />
        </div>
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
      </section>
    </div>
  );
}
