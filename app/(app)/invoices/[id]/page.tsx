"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useBilling } from "@/lib/store/billing-store";
import { InvoiceStatus } from "@/lib/mock-data/dashboard-data";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatFCFA } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import {
  ArrowLeft,
  Edit,
  Trash2,
  Download,
  Printer,
  MessageCircle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  QrCode,
  Building2,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  FileCheck2,
  X,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { invoices, updateInvoiceStatus, deleteInvoice, company } = useBilling();

  const invoiceId = params.id as string;
  const invoice = invoices.find((inv) => inv.id === invoiceId);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [whatsappSent, setWhatsappSent] = useState(false);

  // Taux de TVA et calculs financiers 100% synchronisés
  const effectiveTaxRate = invoice?.taxRate ?? company?.tvaRate ?? 18;
  const effectiveTaxAmount = invoice ? Math.round((invoice.subtotal * effectiveTaxRate) / 100) : 0;
  const effectiveTotal = invoice ? invoice.subtotal + effectiveTaxAmount : 0;

  if (!invoice) {
    return (
      <div className="p-12 text-center space-y-4">
        <h3 className="text-xl font-bold text-slate-800">
          Facture introuvable
        </h3>
        <p className="text-sm text-slate-500">
          La facture demandée n&apos;existe pas ou a été supprimée.
        </p>
        <Link href="/invoices">
          <Button variant="primary" size="md" icon={<ArrowLeft className="w-4 h-4" />}>
            Retour à la liste des factures
          </Button>
        </Link>
      </div>
    );
  }

  const handleStatusChange = async (newStatus: InvoiceStatus) => {
    await updateInvoiceStatus(invoice.id, newStatus);
  };

  const handleDelete = async () => {
    await deleteInvoice(invoice.id);
    router.push("/invoices");
  };

  const handleWhatsAppShare = () => {
    setWhatsappSent(true);
    setTimeout(() => setWhatsappSent(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 animate-in fade-in duration-300 print:p-0 print:m-0 print:max-w-none">
      {/* Top Navigation & Quick Actions Bar (HIDDEN ON PRINT) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/invoices"
            className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-subtle"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-black text-slate-900 font-mono tracking-tight">
                {invoice.invoiceNumber}
              </h2>
              <StatusBadge status={invoice.status} />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Émise le {formatDate(invoice.issueDate)} • Échéance : {formatDate(invoice.dueDate)}
            </p>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Switcher Menu */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => handleStatusChange("paid")}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                invoice.status === "paid"
                  ? "bg-emerald-600 text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Payée
            </button>
            <button
              onClick={() => handleStatusChange("sent")}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                invoice.status === "sent"
                  ? "bg-amber-500 text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Envoyée
            </button>
            <button
              onClick={() => handleStatusChange("overdue")}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                invoice.status === "overdue"
                  ? "bg-rose-600 text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              En retard
            </button>
            <button
              onClick={() => handleStatusChange("draft")}
              className={`px-2.5 py-1 rounded-xl transition-all ${
                invoice.status === "draft"
                  ? "bg-slate-700 text-white font-bold shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Brouillon
            </button>
          </div>

          <Link href={`/invoices/${invoice.id}/edit`}>
            <Button variant="outline" size="sm" icon={<Edit className="w-3.5 h-3.5" />}>
              Modifier
            </Button>
          </Link>

          <Button
            variant="primary"
            size="sm"
            icon={<Printer className="w-3.5 h-3.5" />}
            onClick={handlePrint}
            className="shadow-md shadow-indigo-500/20"
          >
            Imprimer / Exporter PDF
          </Button>

          <Button
            variant="danger"
            size="sm"
            icon={<Trash2 className="w-3.5 h-3.5" />}
            onClick={() => setShowDeleteModal(true)}
          >
            Supprimer
          </Button>
        </div>
      </div>

      {/* WhatsApp Relay Notice if Overdue (HIDDEN ON PRINT) */}
      {invoice.status === "overdue" && (
        <div className="no-print p-4 rounded-3xl bg-rose-50 border border-rose-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in slide-in-from-top duration-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0 shadow-sm shadow-rose-500/30">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-rose-900">
                Facture en souffrance de paiement
              </p>
              <p className="text-xs text-rose-700">
                L&apos;échéance du {formatDate(invoice.dueDate)} est dépassée. Envoyez un rappel instantané sur WhatsApp.
              </p>
            </div>
          </div>

          <button
            onClick={handleWhatsAppShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all active:scale-98 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>
              {whatsappSent ? "Relance WhatsApp Envoyée !" : "Relancer par WhatsApp (+237)"}
            </span>
          </button>
        </div>
      )}

      {/* =========================================================================
          MAIN INVOICE DOCUMENT PAPER PREVIEW (PRINT & DISPLAY OPTIMIZED)
          ========================================================================= */}
      <Card className="print-clean-page p-8 sm:p-12 bg-white border border-slate-200/90 shadow-elevated rounded-4xl print:p-0 print:border-none print:shadow-none print:rounded-none">
        {/* Document Header */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-8 border-b-2 border-slate-100 print:pb-6 print:border-slate-300">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0 print:w-10 print:h-10 print:shadow-none print:bg-indigo-600">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-wider uppercase">
                  {company.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium print:text-slate-700">
                  {company.legalName}
                </p>
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-600 space-y-1 print:text-slate-800">
              <p className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                <span>{company.address}, {company.city} ({company.country})</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                <span>Email : <strong>{company.email}</strong></span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                <span>Tél : <strong>{company.phone}</strong></span>
              </p>
              <p className="text-[11px] text-slate-500 font-mono font-semibold print:text-slate-700 pt-0.5">
                NIF : <strong>{company.taxNumber}</strong> • RCCM : <strong>{company.rccm}</strong>
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-800 font-extrabold text-xs rounded-xl uppercase tracking-wider mb-2 border border-indigo-200 print:bg-slate-100 print:border-slate-400 print:text-slate-900">
              FACTURE OFFICIELLE OHADA
            </span>
            <h4 className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">
              {invoice.invoiceNumber}
            </h4>
            <div className="mt-2 text-xs text-slate-600 space-y-1 print:text-slate-800">
              <p>
                Date d&apos;émission :{" "}
                <strong className="text-slate-900 font-bold">
                  {formatDate(invoice.issueDate)}
                </strong>
              </p>
              <p>
                Date d&apos;échéance :{" "}
                <strong className="text-slate-900 font-bold">
                  {formatDate(invoice.dueDate)}
                </strong>
              </p>
              <p>
                Régime & Devise :{" "}
                <strong className="text-indigo-600 font-bold print:text-slate-900">
                  {company.currency} • TVA {effectiveTaxRate}%
                </strong>
              </p>
            </div>
          </div>
        </div>

        {/* Client Billing Details Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8 p-6 rounded-3xl bg-slate-50 border border-slate-100 print:my-6 print:p-4 print:bg-white print:border-slate-300 print:rounded-xl">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1 print:text-slate-600">
              Client Facturé (Destinataire) :
            </span>
            <h5 className="text-base font-extrabold text-slate-900">
              {invoice.client.name}
            </h5>
            <p className="text-xs text-slate-600 mt-1 font-medium print:text-slate-800">
              {invoice.client.address}
            </p>
            <p className="text-xs text-slate-600 font-medium print:text-slate-800">
              {invoice.client.city}, {invoice.client.country}
            </p>
          </div>

          <div className="space-y-1 text-xs text-slate-600 sm:text-right flex flex-col justify-center print:text-slate-800">
            <p>
              <span className="text-slate-400 print:text-slate-600">Contact : </span>
              <strong className="text-slate-900">{invoice.client.email}</strong>
            </p>
            <p>
              <span className="text-slate-400 print:text-slate-600">Téléphone : </span>
              <strong className="text-slate-900">{invoice.client.phone}</strong>
            </p>
            {invoice.client.taxNumber && (
              <p>
                <span className="text-slate-400 print:text-slate-600">NIF / Identifiant Fiscal : </span>
                <strong className="font-mono text-slate-900">{invoice.client.taxNumber}</strong>
              </p>
            )}
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto mb-8 print:mb-6">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-slate-900 text-slate-700 uppercase tracking-wider text-[11px] font-extrabold bg-slate-50/50 print:bg-slate-100">
                <th className="py-3 px-3">#</th>
                <th className="py-3 px-4">Désignation de la prestation</th>
                <th className="py-3 px-4 text-center">Qté</th>
                <th className="py-3 px-4 text-right">Prix Unitaire HT</th>
                <th className="py-3 px-4 text-right">Total HT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {invoice.items.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50/50 print:hover:bg-transparent">
                  <td className="py-3.5 px-3 font-bold text-slate-400 print:text-slate-600">{index + 1}</td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    {item.description}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-medium text-slate-700 print:text-slate-900">
                    {item.quantity}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-medium text-slate-700 print:text-slate-900 whitespace-nowrap">
                    {formatFCFA(item.unitPrice)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-black text-slate-900 whitespace-nowrap">
                    {formatFCFA(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Financial Summary & Payment Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t-2 border-slate-200 print:gap-6 print:pt-4">
          {/* Payment Details Box */}
          <div className="p-5 rounded-3xl bg-indigo-50/60 border border-indigo-100 text-xs text-slate-700 space-y-2.5 print:p-4 print:bg-white print:border-slate-300 print:rounded-xl">
            <div className="flex items-center gap-2 text-indigo-900 font-extrabold text-xs uppercase tracking-wide print:text-slate-900">
              <QrCode className="w-4 h-4 text-indigo-600 print:hidden" />
              <span>Instructions de Paiement & Comptes Marchands</span>
            </div>
            <p className="leading-relaxed print:text-slate-800">
              <strong>MTN Mobile Money</strong> : {company.momoNumber} ({company.name})<br />
              <strong>Orange Money Cameroun</strong> : {company.omNumber}<br />
              <strong>Virement Bancaire</strong> : {company.bankName}<br />
              <strong>IBAN / RIB</strong> : <span className="font-mono">{company.iban}</span>
            </p>
            {invoice.notes && (
              <p className="pt-2 border-t border-indigo-100 print:border-slate-200 text-[11px] text-indigo-950 font-medium italic print:text-slate-700">
                Modalités : {invoice.notes}
              </p>
            )}
          </div>

          {/* Totals Calculation */}
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between text-slate-600 py-1 print:text-slate-800">
              <span>Total Hors Taxes (HT) :</span>
              <span className="font-mono font-bold text-slate-900">
                {formatFCFA(invoice.subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-slate-600 py-1 print:text-slate-800">
              <span>TVA OHADA ({effectiveTaxRate}%) :</span>
              <span className="font-mono font-bold text-slate-900">
                {formatFCFA(effectiveTaxAmount)}
              </span>
            </div>

            <div className="flex justify-between items-center py-3 border-t-2 border-slate-900 text-slate-900">
              <div>
                <span className="text-base font-black block">Net à Payer (TTC)</span>
                <span className="text-[10px] text-slate-500 font-semibold uppercase">
                  Montant exigible en FCFA
                </span>
              </div>
              <span className="text-2xl font-black text-indigo-600 font-mono print:text-slate-900">
                {formatFCFA(effectiveTotal)}
              </span>
            </div>

            {invoice.status === "paid" && (
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between print:bg-white print:border-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Facture entièrement réglée
                </span>
                <span>{invoice.paymentMethod || "MTN Mobile Money"}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer legal note (PERFECTLY VISIBLE ON SCREEN AND PRINT) */}
        <div className="print-footer-visible mt-12 pt-6 border-t-2 border-slate-100 print:border-slate-300 text-center text-[11px] text-slate-500 print:text-slate-700 space-y-1">
          <p className="font-semibold">
            {company.legalName} • SARL au capital de {company.capital} • RCCM : {company.rccm} • NIF : {company.taxNumber}
          </p>
          <p className="text-[10px] text-slate-400 print:text-slate-600">
            {company.address}, {company.city} ({company.country}) • Facture officielle certifiée conforme aux dispositions de l&apos;Acte Uniforme OHADA portant droit commercial général.
          </p>
        </div>
      </Card>

      {/* Delete Confirmation Modal (HIDDEN ON PRINT) */}
      {showDeleteModal && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-rose-600">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center font-bold">
                  <Trash2 className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Supprimer cette facture ?
                </h4>
              </div>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">
              Êtes-vous sûr de vouloir supprimer définitivement la facture{" "}
              <strong className="font-mono text-slate-900 font-bold">
                {invoice.invoiceNumber}
              </strong>{" "}
              pour un montant de{" "}
              <strong className="text-rose-600">{formatFCFA(invoice.total)}</strong> ? Cette action est irréversible.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="md"
                onClick={() => setShowDeleteModal(false)}
              >
                Annuler
              </Button>
              <Button
                variant="danger"
                size="md"
                onClick={handleDelete}
              >
                Confirmer la suppression
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
