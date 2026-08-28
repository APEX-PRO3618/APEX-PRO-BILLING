"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  QrCode,
  Zap,
  CheckCircle2,
  PhoneCall,
  ShieldCheck,
  Plus,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useBillingStore } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import { Button } from "@/components/ui/button";

export function QuickActions() {
  const { invoices } = useBillingStore();
  const [relanceSent, setRelanceSent] = useState<string | null>(null);

  const overdueInvoices = invoices.filter((inv) => inv.status === "overdue");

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
                {overdueInvoices.length > 0
                  ? `${overdueInvoices.length} facture(s) en retard nécessitant une relance`
                  : "Toutes vos créances sont à jour"}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <div className="space-y-3">
          {overdueInvoices.length === 0 ? (
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100 text-center space-y-1.5">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-1">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-emerald-800">
                Aucun impayé à relancer
              </p>
              <p className="text-[11px] text-emerald-600">
                Toutes vos factures émises sont réglées ou dans les délais légaux OHADA.
              </p>
            </div>
          ) : (
            overdueInvoices.slice(0, 3).map((inv) => (
              <div
                key={inv.id}
                className="p-3.5 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs truncate">
                      {inv.client?.name || "Client"}
                    </h5>
                    <p className="text-[11px] text-slate-400 font-mono">
                      {inv.invoiceNumber} • Échéance : {inv.dueDate}
                    </p>
                  </div>
                  <span className="text-xs font-black text-rose-600 whitespace-nowrap shrink-0 ml-2">
                    {formatFCFA(inv.total)}
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-slate-50">
                  <a
                    href={`https://wa.me/${(inv.client?.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Bonjour ${inv.client?.name}, nous vous rappelons que la facture N° ${inv.invoiceNumber} d'un montant de ${formatFCFA(inv.total)} est arrivée à échéance. Merci de procéder à son règlement.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleSendReminder(inv.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm shadow-emerald-500/20 active:scale-98"
                  >
                    {relanceSent === inv.id ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Message Envoyé !</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Relancer par WhatsApp</span>
                      </>
                    )}
                  </a>
                  {inv.client?.phone && (
                    <a
                      href={`tel:${inv.client.phone}`}
                      title="Appeler le client"
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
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
              Paiements Mobile Money
            </h4>
            <p className="text-[11px] text-slate-300">
              Encaissez via MTN MoMo, Orange & Wave
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-4 leading-relaxed">
          Vos clients peuvent régler leurs factures en 1 clic avec MTN Mobile Money, Orange Money ou virement bancaire.
        </p>

        <Link href="/invoices/new">
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20 justify-center rounded-xl text-xs"
            icon={<Plus className="w-3.5 h-3.5" />}
          >
            Créer une Nouvelle Facture
          </Button>
        </Link>
      </Card>
    </div>
  );
}
