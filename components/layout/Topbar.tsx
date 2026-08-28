"use client";

import React, { useState } from "react";
import {
  Search,
  Bell,
  Plus,
  Menu,
  Calendar,
  AlertCircle,
  X,
  Database,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBillingStore } from "@/lib/store/billing-store";
import { signOutService } from "@/lib/services/auth.service";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatFCFA } from "@/lib/utils/currency";

interface TopbarProps {
  onOpenMobileNav: () => void;
  title?: string;
  subtitle?: string;
}

export function Topbar({
  onOpenMobileNav,
  title = "Tableau de bord financier",
  subtitle = "Supervisez vos factures, encaissements et relances en temps réel",
}: TopbarProps) {
  const router = useRouter();
  const { company, invoices } = useBillingStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const overdueInvoices = invoices.filter((i) => i.status === "overdue");

  const handleLogout = async () => {
    setLoggingOut(true);
    await signOutService();
    router.push("/login");
  };

  // Date actuelle en français
  const todayFormatted = new Date().toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-4 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-subtle print:hidden no-print">
      {/* Left section: Mobile menu trigger + Page title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors focus:outline-none"
          aria-label="Ouvrir le menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {title}
            </h1>
            <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Direct {company?.currency || "FCFA (XAF)"}
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm">
              <Database className="w-3 h-3 text-indigo-600" />
              <span>PostgreSQL Supabase</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 hidden sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Right section: Search bar + Date filter + Notifications + CTA New Invoice */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Quick Search */}
        <div className="relative hidden md:block w-64 lg:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Facture, client, montant..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-800 placeholder-slate-400 rounded-2xl border border-slate-200/80 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
          />
        </div>

        {/* Current Date Badge */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs font-semibold text-slate-600 capitalize">
          <Calendar className="w-4 h-4 text-indigo-500" />
          <span>{todayFormatted} • {company.city || "Douala"}</span>
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/80 transition-colors focus:outline-none"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            {overdueInvoices.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white" />
            )}
          </button>

          {/* Notification Menu Modal/Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-3xl shadow-elevated border border-slate-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    Notifications & Alertes
                  </h4>
                  {overdueInvoices.length > 0 ? (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-50 text-rose-600 border border-rose-200">
                      {overdueInvoices.length} retard(s)
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                      À jour
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-slate-100 mt-2 max-h-72 overflow-y-auto">
                {overdueInvoices.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500 space-y-1">
                    <ShieldCheck className="w-6 h-6 text-emerald-500 mx-auto" />
                    <p className="font-bold text-slate-700">Aucune alerte en attente</p>
                    <p className="text-[11px] text-slate-400">Toutes vos factures sont réglées ou dans les délais.</p>
                  </div>
                ) : (
                  overdueInvoices.map((inv) => (
                    <div key={inv.id} className="py-3 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-semibold text-slate-900">
                          Facture en retard (#{inv.invoiceNumber})
                        </p>
                        <p className="text-slate-500 mt-0.5">
                          {inv.client?.name} • {formatFCFA(inv.total)} (Échéance : {inv.dueDate})
                        </p>
                        <Link
                          href={`/invoices/${inv.id}`}
                          onClick={() => setShowNotifications(false)}
                          className="text-[10px] font-bold text-indigo-600 hover:underline inline-block mt-1"
                        >
                          Voir la facture →
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Primary CTA: Nouvelle Facture */}
        <Link href="/invoices/new">
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4 sm:w-5 sm:h-5" />}
            className="shadow-lg shadow-indigo-500/25"
          >
            <span className="hidden xs:inline sm:inline font-bold">
              Nouvelle Facture
            </span>
          </Button>
        </Link>

        {/* Bouton Déconnexion */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          title="Se déconnecter de votre compte ApexPro"
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-900 border border-rose-200/90 shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] font-bold text-xs sm:text-sm group focus:outline-none"
        >
          <LogOut className="w-4 h-4 text-rose-600 group-hover:text-rose-700 transition-transform group-hover:-translate-x-0.5" />
          <span className="hidden sm:inline">
            {loggingOut ? "Déconnexion..." : "Déconnexion"}
          </span>
        </button>
      </div>
    </header>
  );
}
