"use client";

import React, { useState } from "react";
import {
  MessageCircle,
  QrCode,
  Send,
  Zap,
  CheckCircle2,
  FileCheck2,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { URGENT_REMINDERS } from "@/lib/mock-data/dashboard-data";
import { formatFCFA } from "@/lib/utils/currency";
import { Button } from "@/components/ui/button";

export function QuickActions() {
  const [relanceSent, setRelanceSent] = useState<string | null>(null);

  const handleSendReminder = (id: string) => {
    setRelanceSent(id);
    setTimeout(() => {
      setRelanceSent(null);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Relances prioritaires Card */}
      <Card className="border-rose-100 bg-gradient-to-b from-rose-50/30 via-white to-white">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-base font-black text-slate-900">
                Relances Prioritaires
              </CardTitle>
              <CardDescription>
                2 factures nécessitant une action rapide
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <div className="space-y-3">
          {URGENT_REMINDERS.map((reminder) => (
            <div
              key={reminder.id}
              className="p-3.5 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-slate-900 text-xs truncate">
                    {reminder.clientName}
                  </h5>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {reminder.invoiceNumber} • Retard de {reminder.daysOverdue} jours
                  </p>
                </div>
                <span className="text-xs font-black text-rose-600 whitespace-nowrap shrink-0 ml-2">
                  {formatFCFA(reminder.amount)}
                </span>
              </div>

              <div className="flex items-center gap-2 pt-1 border-t border-slate-50">
                <button
                  onClick={() => handleSendReminder(reminder.id)}
                  disabled={relanceSent === reminder.id}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm shadow-emerald-500/20 active:scale-98"
                >
                  {relanceSent === reminder.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Message WhatsApp Envoyé !</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Relancer par WhatsApp</span>
                    </>
                  )}
                </button>
                <button
                  title="Appeler le client"
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Mobile Money Quick Link Generator Card */}
      <Card className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white border-indigo-800/50 shadow-elevated">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-2xl bg-cyan-400/20 text-cyan-300 flex items-center justify-center">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-white">
              Lien de Paiement MTN MoMo & OM
            </h4>
            <p className="text-[11px] text-slate-300">
              Générez un QR Code ou lien WhatsApp instantané
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-4 leading-relaxed">
          Vos clients peuvent payer sans quitter WhatsApp avec MTN Mobile Money, Orange Money ou Virement bancaire.
        </p>

        <Button
          variant="outline"
          size="sm"
          className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs font-bold"
        >
          Créer un lien de paiement express →
        </Button>
      </Card>
    </div>
  );
}
