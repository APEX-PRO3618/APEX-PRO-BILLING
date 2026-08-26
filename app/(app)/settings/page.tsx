"use client";

import React, { useState, useEffect } from "react";
import {
  Settings,
  Building2,
  Percent,
  Wallet,
  Save,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  MapPin,
  Mail,
  Phone,
  X,
  Sparkles,
  Globe2,
  Coins,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBilling, CompanySettings } from "@/lib/store/billing-store";

interface AfricanCurrencyZone {
  id: string;
  country: string;
  region: string;
  currency: string;
  currencyCode: string;
  symbol: string;
  defaultTvaRate: number;
  flag: string;
}

const AFRICAN_CURRENCY_ZONES: AfricanCurrencyZone[] = [
  // Zone CEMAC (Afrique Centrale)
  {
    id: "cm-xaf",
    country: "Cameroun",
    region: "Zone CEMAC (Afrique Centrale)",
    currency: "FCFA (XAF)",
    currencyCode: "XAF",
    symbol: "FCFA",
    defaultTvaRate: 19.25,
    flag: "🇨🇲",
  },
  {
    id: "ga-xaf",
    country: "Gabon",
    region: "Zone CEMAC (Afrique Centrale)",
    currency: "FCFA (XAF)",
    currencyCode: "XAF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇬🇦",
  },
  {
    id: "cg-xaf",
    country: "Congo (Brazzaville)",
    region: "Zone CEMAC (Afrique Centrale)",
    currency: "FCFA (XAF)",
    currencyCode: "XAF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇨🇬",
  },
  {
    id: "td-xaf",
    country: "Tchad",
    region: "Zone CEMAC (Afrique Centrale)",
    currency: "FCFA (XAF)",
    currencyCode: "XAF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇹🇩",
  },
  {
    id: "gq-xaf",
    country: "Guinée Équatoriale",
    region: "Zone CEMAC (Afrique Centrale)",
    currency: "FCFA (XAF)",
    currencyCode: "XAF",
    symbol: "FCFA",
    defaultTvaRate: 15,
    flag: "🇬🇶",
  },
  {
    id: "cf-xaf",
    country: "Centrafrique",
    region: "Zone CEMAC (Afrique Centrale)",
    currency: "FCFA (XAF)",
    currencyCode: "XAF",
    symbol: "FCFA",
    defaultTvaRate: 19,
    flag: "🇨🇫",
  },

  // Zone UEMOA (Afrique de l'Ouest)
  {
    id: "ci-xof",
    country: "Côte d'Ivoire",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇨🇮",
  },
  {
    id: "sn-xof",
    country: "Sénégal",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇸🇳",
  },
  {
    id: "bj-xof",
    country: "Bénin",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇧🇯",
  },
  {
    id: "tg-xof",
    country: "Togo",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇹🇬",
  },
  {
    id: "bf-xof",
    country: "Burkina Faso",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇧🇫",
  },
  {
    id: "ml-xof",
    country: "Mali",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 18,
    flag: "🇲🇱",
  },
  {
    id: "ne-xof",
    country: "Niger",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 19,
    flag: "🇳🇪",
  },
  {
    id: "gw-xof",
    country: "Guinée-Bissau",
    region: "Zone UEMOA (Afrique de l'Ouest)",
    currency: "FCFA (XOF)",
    currencyCode: "XOF",
    symbol: "FCFA",
    defaultTvaRate: 17,
    flag: "🇬🇼",
  },

  // Autres Régions Africaines
  {
    id: "gn-gnf",
    country: "Guinée (Conakry)",
    region: "Afrique de l'Ouest",
    currency: "Franc Guinéen (GNF)",
    currencyCode: "GNF",
    symbol: "GNF",
    defaultTvaRate: 18,
    flag: "🇬🇳",
  },
  {
    id: "cd-cdf",
    country: "RD Congo",
    region: "Afrique Centrale",
    currency: "Franc Congolais (CDF)",
    currencyCode: "CDF",
    symbol: "CDF",
    defaultTvaRate: 16,
    flag: "🇨🇩",
  },
  {
    id: "rw-rwf",
    country: "Rwanda",
    region: "Afrique de l'Est",
    currency: "Franc Rwandais (RWF)",
    currencyCode: "RWF",
    symbol: "RWF",
    defaultTvaRate: 18,
    flag: "🇷🇼",
  },
  {
    id: "mg-mga",
    country: "Madagascar",
    region: "Océan Indien",
    currency: "Ariary Malgache (MGA)",
    currencyCode: "MGA",
    symbol: "Ar",
    defaultTvaRate: 20,
    flag: "🇲🇬",
  },
  {
    id: "ma-mad",
    country: "Maroc",
    region: "Afrique du Nord",
    currency: "Dirham Marocain (MAD)",
    currencyCode: "MAD",
    symbol: "DH",
    defaultTvaRate: 20,
    flag: "🇲🇦",
  },
];

export default function SettingsPage() {
  const { company, updateCompany } = useBilling();

  const [formData, setFormData] = useState<CompanySettings>(company);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setFormData(company);
  }, [company]);

  // Trouver la zone monétaire actuelle
  const currentZone =
    AFRICAN_CURRENCY_ZONES.find(
      (z) =>
        z.country.toLowerCase() === (formData.country || "").toLowerCase() ||
        z.currency === formData.currency
    ) || AFRICAN_CURRENCY_ZONES[0];

  const handleCountryZoneChange = (zoneId: string) => {
    const selected = AFRICAN_CURRENCY_ZONES.find((z) => z.id === zoneId);
    if (selected) {
      setFormData({
        ...formData,
        country: selected.country,
        currency: selected.currency,
        tvaRate: selected.defaultTvaRate,
      });
    }
  };

  const handleOpenConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmModal(true);
  };

  const handleConfirmSave = async () => {
    await updateCompany(formData);
    setShowConfirmModal(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Paramètres de l&apos;Entreprise
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
              <span>{currentZone.flag}</span>
              <span>{formData.city} • {formData.country}</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Configurez votre raison sociale, zone monétaire africaine, fiscalité OHADA et coordonnées d&apos;encaissement.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={<Save className="w-4 h-4" />}
          onClick={handleOpenConfirm}
          className="shadow-md shadow-indigo-500/25"
        >
          Enregistrer les modifications
        </Button>
      </div>

      {/* Success Notification Banner */}
      {savedSuccess && (
        <div className="p-4 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold flex items-center justify-between gap-3 animate-in slide-in-from-top duration-300">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-emerald-900">
                Paramètres enregistrés avec succès !
              </p>
              <p className="text-xs text-emerald-700 font-normal mt-0.5">
                La zone {formData.country} ({formData.currency}) et le taux de TVA ({formData.tvaRate}%) sont automatiquement synchronisés sur vos factures.
              </p>
            </div>
          </div>
          <button
            onClick={() => setSavedSuccess(false)}
            className="p-1 rounded-xl text-emerald-600 hover:text-emerald-900 hover:bg-emerald-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleOpenConfirm} className="space-y-6">
        {/* Identité Juridique */}
        <Card>
          <CardHeader className="pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <CardTitle className="text-base">Identité Juridique & Siège Social</CardTitle>
                <CardDescription>Informations affichées sur les en-têtes et pieds de page de vos factures officielles</CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4 pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Nom Commercial (Marque) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Apex Pro Cameroun"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 font-semibold border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Raison Sociale Légale *
                </label>
                <input
                  type="text"
                  required
                  value={formData.legalName}
                  onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                  placeholder="Ex: Apex Pro Solutions Cameroun SARL"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Numéro Fiscal (NIF) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.taxNumber}
                  onChange={(e) => setFormData({ ...formData, taxNumber: e.target.value })}
                  placeholder="Ex: M012012345678X"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono font-bold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Registre du Commerce (RCCM) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.rccm}
                  onChange={(e) => setFormData({ ...formData, rccm: e.target.value })}
                  placeholder="Ex: RC/DLA/2026/B/1045"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono font-bold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Capital Social
                </label>
                <input
                  type="text"
                  value={formData.capital}
                  onChange={(e) => setFormData({ ...formData, capital: e.target.value })}
                  placeholder="Ex: 10 000 000 FCFA"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-bold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Adresse / Boulevard / Quartier *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Ex: Akwa, Boulevard de la Liberté"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Ville *
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Ex: Douala"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Pays *
                </label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="Ex: Cameroun"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-semibold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Email Entreprise *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contact@entreprise.cm"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Téléphone Principal (WhatsApp) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+237 6 99 00 11 22"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-semibold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Fiscalité & Devise avec Menu Déroulant Zone Monétaire Africaine */}
        <Card>
          <CardHeader className="pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <CardTitle className="text-base">Zone Monétaire & Fiscalité TVA en Afrique</CardTitle>
                <CardDescription>Sélectionnez votre pays ou zone monétaire pour préremplir la devise et la fiscalité officielle</CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4 pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Menu Déroulant Pays / Zone Monétaire (ENCADRÉ & MIS EN VALEUR) */}
              <div className="p-4 rounded-3xl bg-indigo-50/50 border-2 border-indigo-500/30 shadow-subtle hover:border-indigo-500/50 transition-all space-y-2">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs font-black text-indigo-950 uppercase tracking-wide">
                    <Globe2 className="w-4 h-4 text-indigo-600" />
                    <span>Pays & Zone Monétaire *</span>
                  </label>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-800 border border-indigo-200 animate-pulse">
                    Menu Déroulant
                  </span>
                </div>

                <div className="relative">
                  <select
                    value={currentZone.id}
                    onChange={(e) => handleCountryZoneChange(e.target.value)}
                    className="w-full px-4 py-3 bg-white text-sm font-extrabold text-slate-900 border-2 border-indigo-200/90 rounded-2xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/15 focus:outline-none transition-all cursor-pointer shadow-sm"
                  >
                    <optgroup label="🌍 Zone CEMAC — Franc CFA (XAF)">
                      {AFRICAN_CURRENCY_ZONES.filter((z) => z.currencyCode === "XAF").map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.flag} {zone.country} — {zone.currency} (TVA légale : {zone.defaultTvaRate}%)
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="🌍 Zone UEMOA — Franc CFA (XOF)">
                      {AFRICAN_CURRENCY_ZONES.filter((z) => z.currencyCode === "XOF").map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.flag} {zone.country} — {zone.currency} (TVA légale : {zone.defaultTvaRate}%)
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="🌍 Autres Pays & Devises d'Afrique">
                      {AFRICAN_CURRENCY_ZONES.filter(
                        (z) => z.currencyCode !== "XAF" && z.currencyCode !== "XOF"
                      ).map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.flag} {zone.country} — {zone.currency} (TVA légale : {zone.defaultTvaRate}%)
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <p className="text-[11px] text-indigo-900/80 font-medium flex items-center gap-1.5 pt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Ajuste en 1 clic la devise ({formData.currency}) et le taux légal ({currentZone.defaultTvaRate}%).</span>
                </p>
              </div>

              {/* Taux Standard TVA */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Taux Standard TVA (%) *
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, tvaRate: currentZone.defaultTvaRate })}
                      className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors"
                      title="Rétablir le taux légal du pays"
                    >
                      {currentZone.defaultTvaRate}% ({currentZone.country})
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, tvaRate: 18 })}
                      className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors"
                    >
                      18% OHADA
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, tvaRate: 0 })}
                      className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors"
                    >
                      0%
                    </button>
                  </div>
                </div>

                <input
                  type="number"
                  step="any"
                  min="0"
                  max="50"
                  required
                  value={formData.tvaRate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tvaRate: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono font-bold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Ce taux exact est appliqué et calculé sur toutes vos factures.
                </span>
              </div>
            </div>

            {/* Recap Card de la Zone Sélectionnée */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-50/80 via-indigo-50/40 to-slate-50 border border-indigo-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{currentZone.flag}</span>
                <div>
                  <p className="text-xs font-black text-slate-900">
                    {currentZone.country} • {currentZone.region}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Devise active : <strong className="text-indigo-700">{formData.currency}</strong> ({currentZone.symbol})
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  TVA Recommandée
                </span>
                <span className="text-sm font-black font-mono text-indigo-700">
                  {currentZone.defaultTvaRate}%
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Canaux d'Encaissement */}
        <Card>
          <CardHeader className="pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <CardTitle className="text-base">Comptes Marchands & Coordonnées Bancaires</CardTitle>
                <CardDescription>Informations de paiement imprimées sur vos factures</CardDescription>
              </div>
            </div>
          </CardHeader>

          <div className="space-y-4 pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Compte Marchand MTN MoMo
                </label>
                <input
                  type="text"
                  value={formData.momoNumber}
                  onChange={(e) => setFormData({ ...formData, momoNumber: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono font-bold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Compte Orange Money
                </label>
                <input
                  type="text"
                  value={formData.omNumber}
                  onChange={(e) => setFormData({ ...formData, omNumber: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono font-bold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Banque Partenaire
                </label>
                <input
                  type="text"
                  value={formData.bankName}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  placeholder="Ex: Afriland First Bank, Ecobank, UBA..."
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-semibold text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  IBAN / RIB Bancaire
                </label>
                <input
                  type="text"
                  value={formData.iban}
                  onChange={(e) => setFormData({ ...formData, iban: e.target.value })}
                  placeholder="CM21 10005 00012 12345678901 45"
                  className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 focus:bg-white text-sm font-mono text-slate-800 border border-slate-200/80 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </Card>
      </form>

      {/* Confirmation Dialog Box */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <Save className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    Enregistrer les modifications ?
                  </h3>
                  <p className="text-xs text-slate-500">
                    Validation des coordonnées et de la fiscalité
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs sm:text-sm text-slate-600 space-y-2">
              <p>
                Vous êtes sur le point de mettre à jour les paramètres de l&apos;entreprise :
              </p>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5 font-medium text-slate-800">
                <p>• <strong>{formData.name}</strong> ({formData.legalName})</p>
                <p>• Pays & Devise : <strong>{currentZone.flag} {formData.country}</strong> ({formData.currency})</p>
                <p>• NIF : <span className="font-mono">{formData.taxNumber}</span> • RCCM : <span className="font-mono">{formData.rccm}</span></p>
                <p>• Taux TVA Appliqué : <strong className="text-indigo-600">{formData.tvaRate}%</strong></p>
              </div>
              <p className="text-[11px] text-slate-500 italic">
                Ces informations seront automatiquement répercutées sur toutes vos factures imprimées, PDF et devis.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <Button
                variant="outline"
                size="md"
                onClick={() => setShowConfirmModal(false)}
              >
                Annuler
              </Button>
              <Button
                variant="primary"
                size="md"
                icon={<CheckCircle2 className="w-4 h-4" />}
                onClick={handleConfirmSave}
                className="shadow-md shadow-indigo-500/25"
              >
                Confirmer & Enregistrer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
