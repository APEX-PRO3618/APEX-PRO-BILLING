"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Plus,
  Search,
  Building2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Edit,
  Trash2,
  X,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  CreditCard,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBilling, Client } from "@/lib/store/billing-store";
import { formatFCFA } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

export default function ClientsPage() {
  const { clients, invoices, addClient, updateClient, deleteClient } = useBilling();
  const [searchTerm, setSearchTerm] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "Douala",
    country: "Cameroun",
    taxNumber: "",
  });

  const handleOpenAddModal = () => {
    setEditingClient(null);
    setFormData({
      name: "",
      email: "",
      phone: "+237 ",
      address: "",
      city: "Douala",
      country: "Cameroun",
      taxNumber: "",
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (client: Client) => {
    setEditingClient(client);
    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      address: client.address,
      city: client.city,
      country: client.country,
      taxNumber: client.taxNumber || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmitModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("Veuillez renseigner le nom de l'entreprise ou du client.");
      return;
    }

    if (editingClient) {
      await updateClient(editingClient.id, formData);
    } else {
      await addClient(formData);
    }
    setIsModalOpen(false);
  };

  // Filtrage des clients
  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calcul du volume facturé par client
  const getClientStats = (clientId: string) => {
    const clientInvoices = invoices.filter((i) => i.clientId === clientId);
    const totalInvoiced = clientInvoices.reduce((sum, i) => sum + i.total, 0);
    const totalPaid = clientInvoices
      .filter((i) => i.status === "paid")
      .reduce((sum, i) => sum + i.total, 0);
    return {
      invoiceCount: clientInvoices.length,
      totalInvoiced,
      totalPaid,
    };
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Répertoire Clients
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              {clients.length} comptes actifs
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Gérez votre portefeuille client, leurs coordonnées de facturation et leur historique financier.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={<Plus className="w-4 h-4" />}
          onClick={handleOpenAddModal}
          className="shadow-md shadow-indigo-500/25"
        >
          Nouveau Client
        </Button>
      </div>

      {/* Top Stat Mini Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Entreprises
            </span>
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {clients.length}
          </p>
          <span className="text-[11px] text-slate-400">
            Entreprises enregistrées (Cameroun & OHADA)
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Volume Facturé Cumulé
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-600 mt-2 font-mono">
            {formatFCFA(invoices.reduce((sum, i) => sum + i.total, 0))}
          </p>
          <span className="text-[11px] text-emerald-700 font-semibold">
            {invoices.length} factures générées au total
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Facturation Moyenne / Client
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900 mt-2 font-mono">
            {clients.length > 0
              ? formatFCFA(
                  Math.round(
                    invoices.reduce((sum, i) => sum + i.total, 0) / clients.length
                  )
                )
              : "0 FCFA"}
          </p>
          <span className="text-[11px] text-slate-400">
            Moyenne sur le portefeuille
          </span>
        </Card>
      </div>

      {/* Search Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher par nom d'entreprise, ville, email..."
            className="w-full pl-10 pr-4 py-2.5 bg-white text-xs sm:text-sm text-slate-800 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none shadow-subtle transition-all"
          />
        </div>
      </div>

      {/* Clients Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => {
          const stats = getClientStats(client.id);

          return (
            <Card
              key={client.id}
              className="p-6 flex flex-col justify-between hover:shadow-elevated transition-all duration-200 group"
            >
              <div>
                {/* Client Header */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 shadow-sm",
                        client.avatarBg
                      )}
                    >
                      {client.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors truncate">
                        {client.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {client.city}, {client.country}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Actions Dropdown / Buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditModal(client)}
                      className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
                      title="Modifier le client"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (
                          confirm(
                            `Voulez-vous vraiment supprimer le client ${client.name} ?`
                          )
                        ) {
                          deleteClient(client.id);
                        }
                      }}
                      className="p-1.5 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                      title="Supprimer le client"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Contact details */}
                <div className="py-4 space-y-2 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{client.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{client.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{client.address}</span>
                  </p>
                  {client.taxNumber && (
                    <p className="text-[11px] text-slate-400 font-mono">
                      NIF / RCCM : <strong className="text-slate-700">{client.taxNumber}</strong>
                    </p>
                  )}
                </div>
              </div>

              {/* Financial stats footer */}
              <div className="pt-4 border-t border-slate-100 bg-slate-50/60 -mx-6 -mb-6 p-4 rounded-b-3xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Total Facturé
                  </span>
                  <span className="text-xs font-black text-slate-900 font-mono">
                    {formatFCFA(stats.totalInvoiced)}
                  </span>
                </div>

                <Link
                  href="/invoices/new"
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-indigo-600 text-xs font-bold flex items-center gap-1 shadow-subtle transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Facturer
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Add / Edit Client Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 space-y-6 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {editingClient ? "Modifier le Client" : "Nouveau Client"}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Renseignez les coordonnées de facturation de l&apos;entreprise
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitModal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Raison Sociale / Nom de l&apos;Entreprise *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Ex: Douala Logistics SARL"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Email de Contact *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="contact@entreprise.cm"
                    className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Téléphone (WhatsApp) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+237 6 99 00 11 22"
                    className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Adresse Physique / Quartier
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Ex: Rue Prince Bell, Bonanjo"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Ville *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    placeholder="Douala, Yaoundé..."
                    className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Numéro Fiscal (NIF / RCCM)
                  </label>
                  <input
                    type="text"
                    value={formData.taxNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, taxNumber: e.target.value })
                    }
                    placeholder="M051812345678A"
                    className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setIsModalOpen(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  icon={<CheckCircle2 className="w-4 h-4" />}
                >
                  {editingClient ? "Enregistrer les modifications" : "Créer le Client"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
