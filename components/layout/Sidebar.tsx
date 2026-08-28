"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  Wallet,
  Receipt,
  BarChart3,
  Settings,
  HelpCircle,
  Sparkles,
  ChevronRight,
  LogOut,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { COMPANY_DATA } from "@/lib/mock-data/dashboard-data";
import { useBilling } from "@/lib/store/billing-store";
import { signOutService } from "@/lib/services/auth.service";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeColor?: string;
}

const mainNavItems: NavItem[] = [
  {
    label: "Tableau de bord",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Factures",
    href: "/invoices",
    icon: FileText,
    badge: "7",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
  },
  {
    label: "Clients",
    href: "/clients",
    icon: Users,
  },
  {
    label: "Paiements & Encaissements",
    href: "/payments",
    icon: Wallet,
    badge: "MoMo",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
  },
  {
    label: "Devis & Proformas",
    href: "/quotes",
    icon: Receipt,
  },
  {
    label: "Rapports & Déclaration TVA",
    href: "/reports",
    icon: BarChart3,
  },
];

const secondaryNavItems: NavItem[] = [
  {
    label: "Paramètres Entreprise",
    href: "/settings",
    icon: Settings,
  },
  {
    label: "Aide & Support WhatsApp",
    href: "/support",
    icon: HelpCircle,
  },
];

interface SidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function Sidebar({ className, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { company } = useBilling();

  const handleLogout = async () => {
    await signOutService();
    router.push("/login");
  };

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-[#0F111A] text-slate-300 border-r border-[#1E2235] select-none",
        className
      )}
    >
      {/* Brand & Logo Header */}
      <div className="p-6 pb-4 border-b border-[#1E2235]">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-3 group transition-transform hover:scale-[1.02]"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0 group-hover:shadow-indigo-500/40 transition-all duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-lg text-white tracking-wider">
                APEX<span className="text-indigo-400">PRO</span>
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                AFRICA
              </span>
            </div>
            <span className="text-xs text-slate-400 truncate block">
              Facturation FCFA (XAF)
            </span>
          </div>
        </Link>

        {/* Company Quick Badge */}
        <div className="mt-4 p-2.5 rounded-2xl bg-[#161926] border border-[#23283B] flex items-center justify-between transition-colors hover:border-indigo-500/30">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {company?.name || COMPANY_DATA.name}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                TVA {company?.tvaRate || 18}% (OHADA) • {company?.city || "Douala"}
              </p>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 shrink-0 animate-pulse" />
        </div>
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 px-4 py-4 space-y-6 overflow-y-auto custom-scrollbar">
        <div>
          <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
            Menu Principal
          </p>
          <nav className="space-y-1.5">
            {mainNavItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname?.startsWith(item.href));
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 group relative",
                    isActive
                      ? "bg-[#1E2337] text-white font-semibold shadow-inner shadow-black/20 translate-x-1"
                      : "text-slate-400 hover:text-white hover:bg-[#161926] hover:translate-x-1"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "w-5 h-5 transition-all duration-200",
                        isActive
                          ? "text-indigo-400 scale-110"
                          : "text-slate-400 group-hover:text-indigo-400 group-hover:scale-105"
                      )}
                    />
                    <span className="tracking-tight">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        "px-2 py-0.5 text-[11px] font-semibold rounded-full transition-transform group-hover:scale-105",
                        item.badgeColor || "bg-slate-800 text-slate-300"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}

                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1.5 bg-indigo-500 rounded-r-full shadow-lg shadow-indigo-500/50" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
            Configuration
          </p>
          <nav className="space-y-1.5">
            {secondaryNavItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 group relative",
                    isActive
                      ? "bg-[#1E2337] text-white font-semibold translate-x-1"
                      : "text-slate-400 hover:text-white hover:bg-[#161926] hover:translate-x-1"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "w-5 h-5 transition-all duration-200",
                        isActive
                          ? "text-indigo-400 scale-110"
                          : "text-slate-400 group-hover:text-indigo-400 group-hover:scale-105"
                      )}
                    />
                    <span className="tracking-tight">{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300 transition-transform group-hover:translate-x-0.5" />
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1.5 bg-indigo-500 rounded-r-full shadow-lg shadow-indigo-500/50" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Mobile Money Banner Callout */}
        <div className="p-4 rounded-3xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-indigo-800/40 relative overflow-hidden transition-all hover:border-indigo-500/50">
          <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-indigo-500/10 rounded-full blur-xl" />
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
              MTN MoMo & Orange Money
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Encaissez vos factures en FCFA (XAF) instantanément par QR Code Mobile Money.
          </p>
          <div className="mt-3 flex items-center justify-between text-[11px]">
            <span className="text-emerald-400 font-semibold">Passerelle Cameroun active</span>
            <span className="text-amber-300/80 font-bold bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">0% frais fixe</span>
          </div>
        </div>
      </div>

      {/* User Footer Profile (Profil Connecté) */}
      <div className="p-4 border-t border-[#1E2235] bg-[#0B0D14]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-white text-xs shadow-md shrink-0">
                {(COMPANY_DATA.user.fullName || "Stéphane N'Diaye")
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0B0D14] rounded-full" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {COMPANY_DATA.user.fullName || "Stéphane N'Diaye"}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {COMPANY_DATA.user.email}
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            En ligne
          </span>
        </div>
      </div>
    </aside>
  );
}
