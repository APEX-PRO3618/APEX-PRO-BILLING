"use client";

import React from "react";
import {
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  FileQuestion,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SupportPage() {
  const faqs = [
    {
      q: "Comment fonctionne la TVA OHADA à 18% sur les factures ?",
      a: "Dans la zone CEMAC et selon le système comptable OHADA, le taux de TVA standard est de 18%. Le système calcule automatiquement le montant HT, applique la TVA 18% et génère le total TTC sans décimales en FCFA.",
    },
    {
      q: "Comment mes clients paient-ils par MTN MoMo ou Orange Money ?",
      a: "Dès l'émission d'une facture, un QR code et des références de transaction Mobile Money sont ajoutés au document. Vos clients scannent ou composent le code USSD pour régler directement sur votre compte marchand.",
    },
    {
      q: "Comment relancer une facture en retard par WhatsApp ?",
      a: "Sur le tableau de bord ou la liste des factures, cliquez sur le bouton 'Relance WhatsApp'. Un message pré-rédigé avec le numéro de facture et le montant en FCFA est généré pour être transmis directement à votre interlocuteur.",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300 pb-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Aide & Support Client
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Assistance 24/7
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Besoin d&apos;assistance sur votre facturation, le calcul de la TVA OHADA ou vos encaissements Mobile Money ?
        </p>
      </div>

      {/* Direct WhatsApp Channel Card */}
      <Card className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-emerald-500 shadow-elevated p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold">
              <MessageCircle className="w-4 h-4" />
              <span>Assistance Directe WhatsApp</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              Discutez instantanément avec notre équipe à Douala
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-lg">
              Nos conseillers sont disponibles du lundi au samedi pour vous aider dans la gestion de votre SaaS de facturation.
            </p>
          </div>

          <a
            href="https://wa.me/237699001122"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-2xl bg-white text-emerald-800 font-bold text-sm hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2 shrink-0 active:scale-98"
          >
            <MessageCircle className="w-5 h-5 text-emerald-600" />
            <span>Ouvrir WhatsApp (+237)</span>
            <ExternalLink className="w-4 h-4 text-emerald-500" />
          </a>
        </div>
      </Card>

      {/* FAQ Section */}
      <Card>
        <CardHeader className="pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <FileQuestion className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-base">Foire Aux Questions (FAQ)</CardTitle>
              <CardDescription>Réponses aux questions courantes sur la facturation OHADA</CardDescription>
            </div>
          </div>
        </CardHeader>

        <div className="divide-y divide-slate-100 pt-2">
          {faqs.map((faq, idx) => (
            <div key={idx} className="py-4 space-y-1.5">
              <h4 className="font-bold text-slate-900 text-sm">{faq.q}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
