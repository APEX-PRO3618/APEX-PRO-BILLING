"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useBillingStore } from "@/lib/store/billing-store";
import { getCurrentUserService, UserProfile } from "@/lib/services/auth.service";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeColor?: string;
}

interface SidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function Sidebar({ onNavigate, className }: SidebarProps) {
  const pathname = usePathname();
  const { company, invoices } = useBillingStore();
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    getCurrentUserService().then((user) => {
      if (user) setCurrentUser(user);
    });
  }, []);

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
      badge: invoices.length > 0 ? invoices.length : undefined,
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
      label: "Rapports & Fiscalité",
      href: "/reports",
      icon: BarChart3,
      badge: "OHADA",
      badgeColor: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    },
  ];

  const secondaryNavItems: NavItem[] = [
    {
      label: "Paramètres Entreprise",
      href: "/settings",
      icon: Settings,
    },
    {
      label: "Support & Centre d'aide",
      href: "/support",
      icon: HelpCircle,
    },
  ];

  const displayName = currentUser?.fullName || company.name || "Stéphane N'Diaye";
  const displayEmail = currentUser?.email || company.email || "stephane@apexpro.cm";
  const userInitials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <aside className={cn("w-72 bg-[#0F111A] text-slate-300 flex flex-col h-full shrink-0 border-r border-[#1E2235] shadow-2xl relative select-none print:hidden no-print", className)}>

      {/* Brand Header */}
      <div className="p-6 border-b border-[#1E2235] flex items-center justify-between">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-blue-400 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
            A
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-white text-lg tracking-tight">
                APEX<span className="text-indigo-400">PRO</span>
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                AFRICA
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              Facturation OHADA & MoMo
            </p>
          </div>
        </Link>
      </div>

      {/* Company active switcher pill */}
      <div className="px-4 pt-4 pb-2">
        <div className="p-3 rounded-2xl bg-[#161928] border border-[#232840] flex items-center justify-between group hover:border-indigo-500/40 transition-colors cursor-pointer">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {company.name || "Apex Pro Cameroun"}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {company.currency || "FCFA (XAF)"} • TVA {company.tvaRate || 19.25}%
              </p>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50 shrink-0" />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-6 custom-scrollbar">
        <div>
          <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
            Gestion Commerciale
          </p>
          <nav className="space-y-1.5">
            {mainNavItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 group relative",
                    isActive
                      ? "bg-[#1E2337] text-white font-semibold shadow-inner translate-x-1"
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
                        "px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide transition-all",
                        item.badgeColor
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
            Encaissez vos factures en FCFA instantanément par QR Code Mobile Money.
          </p>
          <div className="mt-3 flex items-center justify-between text-[11px]">
            <span className="text-emerald-400 font-semibold">Passerelle {company.country || "Afrique"} active</span>
            <span className="text-amber-300/80 font-bold bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">0% frais fixe</span>
          </div>
        </div>
      </div>

      {/* User Footer Profile */}
      <div className="p-4 border-t border-[#1E2235] bg-[#0B0D14]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-white text-xs shadow-md shrink-0">
                {userInitials}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0B0D14] rounded-full" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                {displayName}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {displayEmail}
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
