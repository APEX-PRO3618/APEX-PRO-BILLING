"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Trash2,
  Calendar,
  Building2,
  FileText,
  Save,
  Send,
  ArrowLeft,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBilling, InvoiceFull, InvoiceItem } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import Link from "next/link";

interface InvoiceFormProps {
  initialInvoice?: InvoiceFull;
  isEdit?: boolean;
}

export function InvoiceForm({ initialInvoice, isEdit = false }: InvoiceFormProps) {
  const router = useRouter();
  const { clients, addInvoice, updateInvoice, getNextInvoiceNumber, company } = useBilling();

  // Selected client
  const [selectedClientId, setSelectedClientId] = useState<string>(
    initialInvoice?.clientId || clients[0]?.id || ""
  );

  // Dates
  const today = new Date().toISOString().split("T")[0];
  const inTwoWeeks = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const [issueDate, setIssueDate] = useState<string>(
    initialInvoice?.issueDate || today
  );
  const [dueDate, setDueDate] = useState<string>(
    initialInvoice?.dueDate || inTwoWeeks
  );
  const [invoiceNumber] = useState<string>(
    initialInvoice?.invoiceNumber || getNextInvoiceNumber()
  );

  // Line items
  const [items, setItems] = useState<InvoiceItem[]>(
    initialInvoice?.items || [
      {
        id: `item_1`,
        description: "Prestation de services & accompagnement technique",
        quantity: 1,
        unitPrice: 500000,
        total: 500000,
      },
    ]
  );

  const [taxRate, setTaxRate] = useState<number>(
    initialInvoice?.taxRate ?? company?.tvaRate ?? 18
  );

  useEffect(() => {
    if (!initialInvoice && company?.tvaRate !== undefined) {
      setTaxRate(company.tvaRate);
    }
  }, [company?.tvaRate, initialInvoice]);

  const [notes, setNotes] = useState<string>(
    initialInvoice?.notes ||
      `Paiement attendu sous 14 jours par MTN Mobile Money (${company?.momoNumber || "+237 6 99 00 11 22"}), Orange Money (${company?.omNumber || "+237 6 90 00 11 22"}) ou Virement Bancaire (${company?.bankName || "Afriland First Bank"}).`
  );

  const selectedClient = clients.find((c) => c.id === selectedClientId) || clients[0];

  // Calculs financiers
  const subtotal = items.reduce((acc, item) => acc + (item.total || 0), 0);
  const taxAmount = Math.round((subtotal * taxRate) / 100);
  const total = subtotal + taxAmount;

  // Manipulation des lignes
  const handleItemChange = (
    id: string,
    field: "description" | "quantity" | "unitPrice",
    value: any
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const qty = field === "quantity" ? Number(value) || 0 : item.quantity;
          const price = field === "unitPrice" ? Number(value) || 0 : item.unitPrice;
          const desc = field === "description" ? value : item.description;
          return {
            ...item,
            description: desc,
            quantity: qty,
            unitPrice: price,
            total: Math.round(qty * price),
          };
        }
        return item;
      })
    );
  };

  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: `item_${Date.now()}`,
      description: "",
      quantity: 1,
      unitPrice: 0,
      total: 0,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) {
      alert("Une facture doit contenir au moins une prestation.");
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleSubmit = async (status: "draft" | "sent") => {
    if (!selectedClient) {
      alert("Veuillez sélectionner un client.");
      return;
    }

    if (items.some((i) => !i.description.trim())) {
      alert("Veuillez renseigner la description de toutes les prestations.");
      return;
    }

    if (isEdit && initialInvoice) {
      await updateInvoice(initialInvoice.id, {
        clientId: selectedClientId,
        client: selectedClient,
        issueDate,
        dueDate,
        status,
        items,
        subtotal,
        taxRate,
        taxAmount,
        total,
        notes,
      });
      router.push(`/invoices/${initialInvoice.id}`);
    } else {
      const created = await addInvoice({
        invoiceNumber,
        clientId: selectedClientId,
        client: selectedClient,
        issueDate,
        dueDate,
        status,
        items,
        subtotal,
        taxRate,
        taxAmount,
        total,
        paidAmount: 0,
        notes,
      });
      router.push(`/invoices/${created.id}`);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/invoices"
            className="p-2.5 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-subtle"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>{isEdit ? "Modifier la Facture" : "Créer une Facture"}</span>
              <span className="text-indigo-600 font-mono text-lg font-bold">
                {invoiceNumber}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Remplissez les informations et prestations conformément au régime OHADA
            </p>
          </div>
        </div>

        {/* Action Buttons Top */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="md"
            icon={<Save className="w-4 h-4" />}
            onClick={() => handleSubmit("draft")}
          >
            Enregistrer Brouillon
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Send className="w-4 h-4" />}
            onClick={() => handleSubmit("sent")}
            className="shadow-md shadow-indigo-500/25"
          >
            {isEdit ? "Mettre à Jour & Émettre" : "Émettre & Envoyer"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Client & Dates Info */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Building2 className="w-4 h-4" />
                </div>
                <CardTitle className="text-base">Destinataire & Dates</CardTitle>
              </div>
            </CardHeader>

            <div className="space-y-4 pt-4">
              {/* Client Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Client Facturé *
                </label>
                <select
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all cursor-pointer"
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.city}, {c.country})
                    </option>
                  ))}
                </select>

                {selectedClient && (
                  <div className="mt-3 p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <div>
                      <span className="font-semibold text-slate-900 block">
                        {selectedClient.address}
                      </span>
                      <span className="text-slate-500">
                        {selectedClient.email} • {selectedClient.phone}
                      </span>
                    </div>
                    {selectedClient.taxNumber && (
                      <span className="px-2 py-1 bg-white border border-slate-200 font-mono font-bold text-[10px] text-slate-700 rounded-lg">
                        NIF: {selectedClient.taxNumber}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Dates Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Date d&apos;Émission *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Date d&apos;Échéance (Paiement) *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Line Items Section */}
          <Card>
            <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <CardTitle className="text-base">Lignes de Prestations</CardTitle>
                  <CardDescription>Détaillez vos services, quantités et tarifs unitaires</CardDescription>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                icon={<Plus className="w-3.5 h-3.5" />}
                onClick={handleAddItem}
              >
                Ajouter une Ligne
              </Button>
            </CardHeader>

            {/* Items Table */}
            <div className="pt-4 space-y-3">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/60 flex flex-col sm:flex-row items-start sm:items-center gap-3 transition-all hover:bg-slate-50"
                >
                  <span className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-500 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>

                  {/* Description input */}
                  <div className="flex-1 w-full min-w-[200px]">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(item.id, "description", e.target.value)
                      }
                      placeholder="Ex: Conception UI/UX, Maintenance mensuelle..."
                      className="w-full px-3 py-2 bg-white text-sm text-slate-900 placeholder-slate-400 border border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  {/* Qty Input */}
                  <div className="w-full sm:w-20">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-1">
                      Qté
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(item.id, "quantity", e.target.value)
                      }
                      className="w-full px-3 py-2 bg-white text-sm text-slate-900 text-center border border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  {/* Unit Price Input */}
                  <div className="w-full sm:w-36">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase sm:hidden mb-1">
                      Prix Unitaire (FCFA)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={item.unitPrice}
                        onChange={(e) =>
                          handleItemChange(item.id, "unitPrice", e.target.value)
                        }
                        placeholder="0"
                        className="w-full pl-3 pr-2 py-2 bg-white text-sm text-slate-900 font-bold border border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Line Total Display */}
                  <div className="w-full sm:w-36 text-left sm:text-right pt-1 sm:pt-0">
                    <span className="block text-[10px] font-bold text-slate-400 sm:hidden">
                      Total Ligne
                    </span>
                    <span className="text-sm font-black text-slate-900 whitespace-nowrap">
                      {formatFCFA(item.total)}
                    </span>
                  </div>

                  {/* Delete Item */}
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors self-end sm:self-center shrink-0"
                    title="Supprimer la ligne"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={handleAddItem}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                Ajouter une autre prestation
              </button>
              <span className="text-xs text-slate-400">
                {items.length} ligne(s) ajoutée(s)
              </span>
            </div>
          </Card>

          {/* Notes & Terms */}
          <Card>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              Notes & Modalités de Paiement
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Instructions bancaires, comptes Mobile Money (MTN / Orange), conditions..."
              className="w-full p-3.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
            />
          </Card>
        </div>

        {/* Sidebar Summary (1 col) */}
        <div className="space-y-6">
          {/* Summary Card */}
          <Card className="bg-gradient-to-b from-slate-900 to-slate-950 text-white border-slate-800 shadow-elevated">
            <CardHeader className="pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <CardTitle className="text-base text-white">
                  Récapitulatif Financier
                </CardTitle>
              </div>
            </CardHeader>

            <div className="space-y-3.5 pt-4 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>Sous-total HT :</span>
                <span className="font-mono font-bold text-white text-sm">
                  {formatFCFA(subtotal)}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-1.5">
                  <span>TVA OHADA ({taxRate}%) :</span>
                </div>
                <span className="font-mono font-bold text-amber-400 text-sm">
                  {formatFCFA(taxAmount)}
                </span>
              </div>

              {/* Taux TVA Sélecteur rapide */}
              <div className="pt-2 pb-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTaxRate(company?.tvaRate ?? 18)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                    taxRate === (company?.tvaRate ?? 18)
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  Défaut ({company?.tvaRate ?? 18}%)
                </button>
                <button
                  type="button"
                  onClick={() => setTaxRate(19.25)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                    taxRate === 19.25
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  19.25% (Cameroun)
                </button>
                <button
                  type="button"
                  onClick={() => setTaxRate(0)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                    taxRate === 0
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-sm"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                  }`}
                >
                  0%
                </button>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-extrabold text-sm text-white block">
                    Total TTC (XAF)
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Net à payer en FCFA
                  </span>
                </div>
                <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
                  {formatFCFA(total)}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 space-y-2.5">
              <Button
                variant="primary"
                size="lg"
                icon={<Send className="w-4 h-4" />}
                className="w-full shadow-lg shadow-indigo-600/30"
                onClick={() => handleSubmit("sent")}
              >
                {isEdit ? "Enregistrer les modifications" : "Valider & Envoyer"}
              </Button>
              <Button
                variant="outline"
                size="md"
                className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs font-bold"
                onClick={() => handleSubmit("draft")}
              >
                Enregistrer en Brouillon
              </Button>
            </div>
          </Card>

          {/* Quick Payment Channel Info Card */}
          <Card className="border-slate-100 bg-slate-50/50">
            <h5 className="font-bold text-slate-900 text-xs mb-1.5">
              💡 Encaissement Express
            </h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              Dès l&apos;émission de la facture, un lien sécurisé de règlement **MTN Mobile Money** et **Orange Money** est automatiquement généré pour votre client.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
