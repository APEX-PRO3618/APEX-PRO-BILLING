"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Check,
  ShieldCheck,
  Smartphone,
  Receipt,
  Users,
  TrendingUp,
  Percent,
  MessageCircle,
  FileText,
  Building2,
  Lock,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Zap,
  Globe2,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  Clock,
  ExternalLink,
} from "lucide-react";

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const faqs = [
    {
      q: "ApexPro gère-t-il les devises et taux de TVA de toute l'Afrique ?",
      a: "Oui, absolument. ApexPro intègre nativement le FCFA (XAF & XOF), le Franc Guinéen (GNF), le Franc Congolais (CDF), le Dirham (MAD), etc., avec les taux de TVA légaux de chaque pays (ex: Cameroun 19.25%, Côte d'Ivoire & Sénégal 18%, RDC 16%). Tous les montants sont formatés sans décimales inutiles.",
    },
    {
      q: "Mes factures sont-elles 100% conformes à l'Acte Uniforme OHADA ?",
      a: "Oui. Toutes les factures générées respectent rigoureusement les mentions obligatoires du droit commercial OHADA : Raison sociale légale, NIF, RCCM, capital social, décomposition HT/TVA/TTC et pied de page légal inaltérable.",
    },
    {
      q: "Comment fonctionne l'encaissement par MTN Mobile Money, Orange Money et Wave ?",
      a: "Chaque facture émise contient vos coordonnées Mobile Money et un QR Code de paiement instantané. Vos clients peuvent également régler et vous envoyer la confirmation de transaction directement via WhatsApp en un clic.",
    },
    {
      q: "Puis-je importer mes anciens clients et anciennes factures depuis Excel ?",
      a: "Oui. Vous pouvez ajouter tous vos clients et prestations en quelques secondes sur notre base de données sécurisée PostgreSQL Supabase.",
    },
    {
      q: "Mes données financières sont-elles sécurisées et sauvegardées ?",
      a: "Vos données sont hébergées sur une infrastructure cloud PostgreSQL Supabase chiffrée de niveau bancaire (SSL/TLS 256 bits) avec sauvegardes quotidiennes automatiques.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0E0F] text-[#E3E2E2] font-sans selection:bg-[#29FFD1] selection:text-[#002018] overflow-x-hidden">
      {/* Glows d'ambiance d'arrière-plan */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#29FFD1]/10 via-[#00E0B6]/5 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[400px] bg-[#00E0B6]/5 blur-[140px] pointer-events-none -z-10" />

      {/* ========================================================================= */}
      {/* 1. TOP NAVBAR */}
      {/* ========================================================================= */}
      <nav className="fixed top-0 w-full z-50 bg-[#0D0E0F]/80 backdrop-blur-xl border-b border-white/10">
        <div className="flex justify-between items-center px-4 sm:px-8 lg:px-16 py-4 max-w-7xl mx-auto">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-xl text-white group transition-transform hover:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00E0B6] to-[#29FFD1] flex items-center justify-center font-black text-[#002018] text-lg shadow-lg shadow-[#29FFD1]/20">
              A
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-white tracking-tight">
                APEX<span className="text-[#29FFD1]">-PRO</span>
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#29FFD1]/10 text-[#29FFD1] border border-[#29FFD1]/30">
                AFRICA
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-slate-300">
            <a
              href="#problem"
              className="hover:text-[#29FFD1] transition-colors duration-200"
            >
              Pourquoi Apex-Pro
            </a>
            <a
              href="#features"
              className="hover:text-[#29FFD1] transition-colors duration-200"
            >
              Fonctionnalités
            </a>
            <a
              href="#workflow"
              className="hover:text-[#29FFD1] transition-colors duration-200"
            >
              Comment ça marche
            </a>
            <a
              href="#pricing"
              className="hover:text-[#29FFD1] transition-colors duration-200"
            >
              Tarifs
            </a>
            <a
              href="#faq"
              className="hover:text-[#29FFD1] transition-colors duration-200"
            >
              FAQ
            </a>
          </div>

          {/* Header Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-bold text-slate-300 hover:text-white transition-colors"
            >
              Se Connecter
            </Link>
            <Link
              href="/login?mode=signup"
              className="inline-flex items-center gap-2 bg-[#29FFD1] text-[#002018] font-mono text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-none hover:shadow-[0_0_20px_rgba(41,255,209,0.4)] hover:bg-[#29FFD1]/90 active:scale-95 transition-all"
            >
              <span>Commencer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/login"
              className="px-3 py-1.5 text-xs font-bold text-slate-300 hover:text-white"
            >
              Connexion
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none"
              aria-label="Menu Mobile"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#121414] border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-3 font-medium text-sm text-slate-300">
              <a
                href="#problem"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#29FFD1]"
              >
                Pourquoi Apex-Pro
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#29FFD1]"
              >
                Fonctionnalités
              </a>
              <a
                href="#workflow"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#29FFD1]"
              >
                Comment ça marche
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#29FFD1]"
              >
                Tarifs FCFA
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#29FFD1]"
              >
                FAQ
              </a>
            </div>
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-bold bg-white/5 border border-white/10 rounded text-white"
              >
                Espace Connexion
              </Link>
              <Link
                href="/login?mode=signup"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-xs font-mono font-bold uppercase bg-[#29FFD1] text-[#002018] shadow-lg shadow-[#29FFD1]/20"
              >
                Créer un Compte Gratuit
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION */}
      {/* ========================================================================= */}
      <header className="pt-36 pb-20 px-4 sm:px-8 max-w-6xl mx-auto flex flex-col items-center text-center relative">
        {/* Pill Badge OHADA */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#29FFD1]/10 text-[#29FFD1] border border-[#29FFD1]/30 mb-8 animate-in fade-in duration-500 shadow-[0_0_15px_rgba(41,255,209,0.15)]">
          <Sparkles className="w-3.5 h-3.5 text-[#29FFD1]" />
          <span>SaaS de Facturation OHADA • Zones CEMAC, UEMOA & RDC</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] max-w-4xl mx-auto">
          Dites adieu aux factures sur Excel. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29FFD1] via-[#00E0B6] to-white drop-shadow-[0_0_20px_rgba(41,255,209,0.3)]">
            Facturez comme un Pro.
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mt-6 leading-relaxed">
          Le logiciel de facturation moderne conçu pour les entrepreneurs africains.
          Éditez vos factures en FCFA en 2 clics, calculez la TVA automatiquement et encaissez par <span className="text-white font-semibold">MTN Mobile Money</span>, <span className="text-white font-semibold">Orange Money</span> & <span className="text-white font-semibold">Wave</span>.
        </p>

        {/* Hero CTA Group */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md">
          <Link
            href="/login?mode=signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#29FFD1] text-[#002018] font-mono text-sm font-extrabold uppercase tracking-wide px-8 py-4 hover:shadow-[0_0_25px_rgba(41,255,209,0.5)] hover:bg-[#29FFD1]/90 active:scale-95 transition-all text-center"
          >
            <span>Commencer gratuitement</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login?account=admin"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent border border-[#29FFD1]/50 text-[#29FFD1] font-mono text-sm font-bold uppercase tracking-wide px-7 py-4 hover:bg-[#29FFD1]/10 hover:border-[#29FFD1] active:scale-95 transition-all text-center"
          >
            <Zap className="w-4 h-4" />
            <span>Tester la Démo Pro</span>
          </Link>
        </div>

        {/* Micro Social Proof */}
        <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#29FFD1]" />
            Sans carte bancaire
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#29FFD1]" />
            100% Conforme OHADA
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#29FFD1]" />
            Base PostgreSQL Supabase
          </span>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE DASHBOARD PREVIEW MOCKUP */}
        {/* ========================================================================= */}
        <div className="mt-16 w-full max-w-5xl relative group">
          {/* Ambient Glow behind Dashboard */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#29FFD1]/30 via-[#00E0B6]/20 to-[#29FFD1]/10 blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 -z-10" />

          <div className="rounded-2xl border border-white/15 bg-[#121414]/90 backdrop-blur-2xl p-4 sm:p-6 shadow-2xl overflow-hidden text-left">
            {/* Top Bar of the Mockup */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">
                  APEX-PRO BILLING • Douala, Cameroun (CEMAC)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#29FFD1]/10 text-[#29FFD1] border border-[#29FFD1]/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#29FFD1] animate-pulse" />
                  PostgreSQL Supabase Connecté
                </span>
              </div>
            </div>

            {/* Quick Metrics in Mockup */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400 font-mono">Chiffre d&apos;Affaires Facturé</p>
                <p className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                  18 450 000 <span className="text-xs text-[#29FFD1]">FCFA</span>
                </p>
                <span className="text-[10px] text-emerald-400 font-mono mt-1 block">
                  ↑ +24% ce mois
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400 font-mono">Encaissements Mobile Money</p>
                <p className="text-xl sm:text-2xl font-black font-mono text-[#29FFD1] mt-1">
                  14 200 000 <span className="text-xs">FCFA</span>
                </p>
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                  MTN MoMo (62%) • Orange (38%)
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400 font-mono">TVA Collectée (DGI 19.25%)</p>
                <p className="text-xl sm:text-2xl font-black font-mono text-amber-300 mt-1">
                  2 973 165 <span className="text-xs">FCFA</span>
                </p>
                <span className="text-[10px] text-amber-400/80 font-mono mt-1 block">
                  Déclaration prête en 1-clic
                </span>
              </div>
            </div>

            {/* Invoices List Sample in Mockup */}
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-3 hover:bg-white/[0.05] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#29FFD1]/10 text-[#29FFD1] flex items-center justify-center font-bold text-xs">
                    <Receipt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-bold text-white">INV-2026-0094</p>
                    <p className="text-[11px] text-slate-400">Douala Logistics & Transit SARL</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-white">3 858 600 FCFA</span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Payée • MTN MoMo
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex flex-wrap items-center justify-between gap-3 hover:bg-white/[0.05] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">
                    <Receipt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-bold text-white">INV-2026-0092</p>
                    <p className="text-[11px] text-slate-400">Société Camerounaise d&apos;Agro-Industrie</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-white">850 000 FCFA</span>
                  <Link
                    href="/login"
                    className="px-2.5 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1 hover:bg-amber-500/20"
                  >
                    <MessageCircle className="w-3 h-3 text-emerald-400" />
                    <span>Relancer WhatsApp</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. PROBLEM SECTION ("Pourquoi abandonner Excel ?") */}
      {/* ========================================================================= */}
      <section id="problem" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold text-rose-400 uppercase tracking-widest mb-2">
            Le Piège des Méthodes Traditionnelles
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Pourquoi Excel et le papier vous font perdre de l&apos;argent
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Gérer la facturation sur tableur sans outil dédié entraîne retards de paiement, erreurs fiscales et perte de crédibilité.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Problème 1 */}
          <div className="p-8 rounded-2xl bg-[#18191A]/80 border border-white/5 hover:border-rose-500/30 transition-all duration-300 flex flex-col gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Factures non-professionnelles</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Vos modèles Excel manquent de rigueur visuelle et font fuir les grands comptes et partenaires institutionnels qui exigent des factures certifiées.
            </p>
          </div>

          {/* Problème 2 */}
          <div className="p-8 rounded-2xl bg-[#18191A]/80 border border-white/5 hover:border-rose-500/30 transition-all duration-300 flex flex-col gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Percent className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Calculs de TVA complexes</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Des erreurs d&apos;arrondis ou de taux de TVA (19.25%, 18%, 16%) qui vous coûtent cher lors de vos contrôles et déclarations fiscales à la DGI.
            </p>
          </div>

          {/* Problème 3 */}
          <div className="p-8 rounded-2xl bg-[#18191A]/80 border border-white/5 hover:border-rose-500/30 transition-all duration-300 flex flex-col gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Suivi des impayés impossible</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Des factures oubliées et des impayés qui s&apos;accumulent car vous ne savez plus qui vous doit quoi et quand relancer vos débiteurs.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FEATURES SECTION ("La puissance d'Apex-Pro") */}
      {/* ========================================================================= */}
      <section id="features" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto border-t border-white/10 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <p className="text-xs font-mono font-bold text-[#29FFD1] uppercase tracking-widest mb-2">
              Fonctionnalités Clés
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              La puissance de l&apos;Apex au service de votre trésorerie
            </h2>
          </div>
          <Link
            href="/login?mode=signup"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#29FFD1] hover:underline"
          >
            <span>Explorer toutes les fonctionnalités</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature 1 */}
          <div className="p-6 rounded-2xl bg-[#18191A]/90 border border-white/5 hover:border-[#29FFD1]/50 hover:shadow-[0_0_20px_rgba(41,255,209,0.15)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-[#29FFD1] group-hover:bg-[#29FFD1]/10 transition-colors">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="font-mono text-sm font-bold text-white mb-2 uppercase">
              Factures en 2 clics
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Générez des factures professionnelles et devis aux normes OHADA, exportables en PDF certifié d&apos;un simple clic.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 rounded-2xl bg-[#18191A]/90 border border-white/5 hover:border-[#29FFD1]/50 hover:shadow-[0_0_20px_rgba(41,255,209,0.15)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-[#29FFD1] group-hover:bg-[#29FFD1]/10 transition-colors">
              <Percent className="w-6 h-6" />
            </div>
            <h4 className="font-mono text-sm font-bold text-white mb-2 uppercase">
              TVA & Devises Auto
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Calcul automatique de la TVA par pays (19.25%, 18%, 16%) et montants arrondis à l&apos;entier en FCFA.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 rounded-2xl bg-[#18191A]/90 border border-white/5 hover:border-[#29FFD1]/50 hover:shadow-[0_0_20px_rgba(41,255,209,0.15)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-[#29FFD1] group-hover:bg-[#29FFD1]/10 transition-colors">
              <Smartphone className="w-6 h-6" />
            </div>
            <h4 className="font-mono text-sm font-bold text-white mb-2 uppercase">
              Mobile Money Direct
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Intégration immédiate MTN Mobile Money, Orange Money, Wave et coordonnées bancaires sur chaque facture.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="p-6 rounded-2xl bg-[#18191A]/90 border border-white/5 hover:border-[#29FFD1]/50 hover:shadow-[0_0_20px_rgba(41,255,209,0.15)] transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 text-[#29FFD1] group-hover:bg-[#29FFD1]/10 transition-colors">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h4 className="font-mono text-sm font-bold text-white mb-2 uppercase">
              Relances WhatsApp
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Relancez les clients en retard d&apos;un simple clic via WhatsApp avec message pré-formaté et lien de paiement.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. HOW IT WORKS / WORKFLOW SECTION */}
      {/* ========================================================================= */}
      <section id="workflow" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto border-t border-white/10">
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center">
          <div className="w-full lg:w-1/3">
            <p className="text-xs font-mono font-bold text-[#29FFD1] uppercase tracking-widest mb-2">
              Prise en Main Rapide
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Flux de travail optimisé en 3 étapes
            </h2>
            <p className="text-sm text-slate-400 mt-4 leading-relaxed">
              Passez de l&apos;inscription à l&apos;émission de votre première facture officielle en moins de 60 secondes.
            </p>
            <div className="mt-8">
              <Link
                href="/login?mode=signup"
                className="inline-flex items-center gap-2 bg-[#29FFD1] text-[#002018] font-mono text-xs font-bold uppercase px-6 py-3 hover:bg-[#29FFD1]/90"
              >
                <span>Créer mon compte maintenant</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            {/* Step 1 */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full border border-[#29FFD1] text-[#29FFD1] flex items-center justify-center font-mono font-bold text-sm shrink-0 bg-[#29FFD1]/5">
                01
              </div>
              <div className="p-6 rounded-2xl bg-[#18191A]/80 border border-white/5 flex-grow">
                <h4 className="font-mono text-sm font-bold text-white uppercase mb-1">
                  Inscrivez votre entreprise
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Renseignez votre raison sociale, NIF, RCCM et choisissez votre pays (Cameroun, Côte d&apos;Ivoire, Sénégal...) pour pré-configurer automatiquement votre fiscalité.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full border border-[#29FFD1] text-[#29FFD1] flex items-center justify-center font-mono font-bold text-sm shrink-0 bg-[#29FFD1]/5">
                02
              </div>
              <div className="p-6 rounded-2xl bg-[#18191A]/80 border border-white/5 flex-grow">
                <h4 className="font-mono text-sm font-bold text-white uppercase mb-1">
                  Créez vos devis et factures
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sélectionnez un client, ajoutez vos prestations et laissez ApexPro calculer le sous-total HT, la TVA et le Net à Payer en FCFA.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full border border-[#29FFD1] text-[#002018] bg-[#29FFD1] flex items-center justify-center font-mono font-black text-sm shrink-0 shadow-[0_0_15px_rgba(41,255,209,0.5)]">
                03
              </div>
              <div className="p-6 rounded-2xl bg-[#18191A] border border-[#29FFD1]/50 flex-grow">
                <h4 className="font-mono text-sm font-bold text-[#29FFD1] uppercase mb-1">
                  Envoyez, encaissez &amp; relancez
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Transmettez le PDF certifié par email ou WhatsApp avec vos coordonnées Mobile Money (MTN, Orange, Wave) et suivez les encaissements en temps réel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. PRICING SECTION ("Tarification transparente") */}
      {/* ========================================================================= */}
      <section id="pricing" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-bold text-[#29FFD1] uppercase tracking-widest mb-2">
            Des Forfaits Clairs &amp; Adaptés
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Tarification 100% transparente en FCFA
          </h2>
          <p className="text-sm text-slate-400 mt-3">
            Démarrez gratuitement, puis faites évoluer votre formule selon la croissance de votre activité.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="mt-8 inline-flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-[#29FFD1] text-[#002018]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Facturation Mensuelle
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
                billingCycle === "yearly"
                  ? "bg-[#29FFD1] text-[#002018]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Annuelle</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded bg-emerald-500/20 text-emerald-300">
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Plan 1 : Starter */}
          <div className="p-8 rounded-2xl bg-[#18191A]/80 border border-white/10 flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">
                Starter (Découverte)
              </h3>
              <p className="text-xs text-slate-500 mb-6">Idéal pour les freelances et consultants qui démarrent.</p>
              <div className="mb-6">
                <span className="text-4xl font-black font-mono text-white">Gratuit</span>
                <span className="text-xs text-slate-400 font-mono block mt-1">Pour toujours • Sans engagement</span>
              </div>
              <ul className="space-y-3 mb-8 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Jusqu&apos;à 5 factures / mois</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Clients illimités</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Devis &amp; conversion en 1-clic</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Export PDF OHADA standard</span>
                </li>
              </ul>
            </div>
            <Link
              href="/login?mode=signup"
              className="w-full text-center py-3.5 border border-white/20 hover:border-[#29FFD1] text-white hover:text-[#29FFD1] font-mono text-xs font-bold uppercase transition-all"
            >
              Sélectionner Gratuit
            </Link>
          </div>

          {/* Plan 2 : Pro (Featured) */}
          <div className="p-8 rounded-2xl bg-[#1A1E24] border-2 border-[#29FFD1] flex flex-col justify-between relative shadow-[0_0_40px_rgba(41,255,209,0.15)] md:-translate-y-3">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#29FFD1] text-[#002018] font-mono text-[10px] font-black uppercase px-3.5 py-1 tracking-wider">
              Le Plus Populaire
            </div>
            <div>
              <h3 className="font-mono text-sm font-bold text-[#29FFD1] uppercase tracking-wider mb-2">
                Pro Entrepreneur
              </h3>
              <p className="text-xs text-slate-400 mb-6">Pour les TPE, PME et commerçants en pleine activité.</p>
              <div className="mb-6">
                <span className="text-4xl font-black font-mono text-white">
                  {billingCycle === "monthly" ? "5 000" : "4 000"}
                </span>{" "}
                <span className="text-xs text-slate-400 font-mono">FCFA / mois</span>
                {billingCycle === "yearly" && (
                  <span className="text-[11px] text-emerald-400 font-mono block mt-0.5">
                    Facturé 48 000 FCFA / an
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-8 text-xs text-white font-mono">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span className="font-bold">Factures &amp; Devis illimités</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Calcul automatique TVA locale</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Relances WhatsApp automatiques</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Passerelles MTN MoMo &amp; Orange Money</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Support client WhatsApp prioritaire</span>
                </li>
              </ul>
            </div>
            <Link
              href="/login?mode=signup"
              className="w-full text-center py-4 bg-[#29FFD1] text-[#002018] font-mono text-xs font-black uppercase tracking-wider hover:bg-[#29FFD1]/90 shadow-lg shadow-[#29FFD1]/25 transition-all active:scale-95"
            >
              Démarrer avec le Forfait Pro
            </Link>
          </div>

          {/* Plan 3 : Business */}
          <div className="p-8 rounded-2xl bg-[#18191A]/80 border border-white/10 flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">
                Business &amp; PME
              </h3>
              <p className="text-xs text-slate-500 mb-6">Pour les structures établies et cabinets d&apos;expertise.</p>
              <div className="mb-6">
                <span className="text-4xl font-black font-mono text-white">
                  {billingCycle === "monthly" ? "15 000" : "12 000"}
                </span>{" "}
                <span className="text-xs text-slate-400 font-mono">FCFA / mois</span>
              </div>
              <ul className="space-y-3 mb-8 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Tout du forfait Pro</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Multi-utilisateurs &amp; rôles admin</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Rapports fiscaux et déclarations DGI</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#29FFD1] shrink-0" />
                  <span>Accès API &amp; export comptable</span>
                </li>
              </ul>
            </div>
            <Link
              href="/login?mode=signup"
              className="w-full text-center py-3.5 border border-white/20 hover:border-[#29FFD1] text-white hover:text-[#29FFD1] font-mono text-xs font-bold uppercase transition-all"
            >
              Sélectionner Business
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. FAQ ACCORDION SECTION */}
      {/* ========================================================================= */}
      <section id="faq" className="py-24 px-4 sm:px-8 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center mb-12">
          <p className="text-xs font-mono font-bold text-[#29FFD1] uppercase tracking-widest mb-2">
            Questions Fréquentes
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Tout ce que vous devez savoir
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#18191A]/80 border border-white/5 overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 text-white font-bold text-sm sm:text-base focus:outline-none"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#29FFD1] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. FINAL HIGH-CONVERSION CTA */}
      {/* ========================================================================= */}
      <section className="py-28 px-4 sm:px-8 max-w-6xl mx-auto text-center border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#29FFD1]/10 via-transparent to-transparent -z-10" />

        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight max-w-3xl mx-auto leading-tight">
          Rejoignez les entrepreneurs qui facturent comme des pros.
        </h2>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto mt-4">
          Créez votre première facture en FCFA en moins d&apos;une minute. Aucun téléchargement ni carte bancaire requis.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/login?mode=signup"
            className="inline-flex items-center gap-2 bg-[#29FFD1] text-[#002018] font-mono text-sm font-extrabold uppercase px-10 py-5 hover:shadow-[0_0_30px_rgba(41,255,209,0.5)] hover:bg-[#29FFD1]/90 active:scale-95 transition-all text-center"
          >
            <span>Commencer gratuitement</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FOOTER */}
      {/* ========================================================================= */}
      <footer className="border-t border-white/10 bg-[#090A0B] py-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-2.5">
            <span className="font-extrabold text-white text-sm tracking-tight">
              APEX<span className="text-[#29FFD1]">-PRO</span> BILLING
            </span>
            <span>• Douala &amp; Abidjan</span>
          </div>

          <div className="flex gap-6 text-slate-400">
            <Link href="/login" className="hover:text-[#29FFD1] transition-colors">
              Espace Connexion
            </Link>
            <Link href="/login?mode=signup" className="hover:text-[#29FFD1] transition-colors">
              Créer un Compte
            </Link>
            <a href="#features" className="hover:text-[#29FFD1] transition-colors">
              Fonctionnalités
            </a>
            <a href="#pricing" className="hover:text-[#29FFD1] transition-colors">
              Tarifs FCFA
            </a>
          </div>

          <div className="text-center md:text-right">
            <span>Fait avec fierté en Afrique 🌍 • Conforme OHADA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
