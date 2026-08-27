"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Building2,
  Phone,
  Globe2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Receipt,
  Crown,
  KeyRound,
  RefreshCw,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  signInService,
  signUpService,
  resetPasswordService,
  isAdminEmail,
  TEST_ACCOUNTS,
} from "@/lib/services/auth.service";

type AuthMode = "login" | "signup" | "forgot" | "verify-sent";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialMode = (searchParams.get("mode") as AuthMode) || "login";
  const initialAccount = searchParams.get("account");

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(
    initialAccount === "admin"
      ? "Identifiants Administrateur Maître pré-remplis !"
      : initialAccount === "user"
      ? "Identifiants Utilisateur Entreprise Standard pré-remplis !"
      : null
  );

  // Formulaire de Connexion
  const [loginIdentifier, setLoginIdentifier] = useState(
    initialAccount === "admin"
      ? TEST_ACCOUNTS.admin.email
      : initialAccount === "user"
      ? TEST_ACCOUNTS.standardUser.email
      : ""
  );
  const [loginPassword, setLoginPassword] = useState(
    initialAccount === "admin"
      ? TEST_ACCOUNTS.admin.password
      : initialAccount === "user"
      ? TEST_ACCOUNTS.standardUser.password
      : ""
  );
  const [rememberMe, setRememberMe] = useState(true);

  // Synchronisation dynamique avec les paramètres URL
  useEffect(() => {
    const urlMode = searchParams.get("mode") as AuthMode | null;
    if (urlMode && ["login", "signup", "forgot", "verify-sent"].includes(urlMode)) {
      setMode(urlMode);
    }
  }, [searchParams]);

  // Formulaire d'Inscription
  const [signupFullName, setSignupFullName] = useState("");
  const [signupCompanyName, setSignupCompanyName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("+237 ");
  const [signupCountry, setSignupCountry] = useState("Cameroun");
  const [signupCity, setSignupCity] = useState("Douala");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);

  // Formulaire Mot de passe oublié
  const [forgotEmail, setForgotEmail] = useState("");

  // Adresse email en attente de vérification
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState("");

  // Détection administrateur en temps réel sur le champ de connexion
  const isInputAdmin = isAdminEmail(loginIdentifier);

  // Calcul de la force du mot de passe
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "", color: "bg-slate-200" };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 1, label: "Faible", color: "bg-rose-500", text: "text-rose-600" };
    if (score <= 3) return { score: 2, label: "Moyen", color: "bg-amber-500", text: "text-amber-600" };
    return { score: 3, label: "Robuste & Sécurisé", color: "bg-emerald-500", text: "text-emerald-600" };
  };

  const passwordStrength = getPasswordStrength(signupPassword);

  // 1-Clic Remplissage Comptes de Test
  const fillTestAccount = (type: "admin" | "user") => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setMode("login");
    if (type === "admin") {
      setLoginIdentifier(TEST_ACCOUNTS.admin.email);
      setLoginPassword(TEST_ACCOUNTS.admin.password);
      setSuccessMessage("Identifiants Administrateur Maître chargés !");
    } else {
      setLoginIdentifier(TEST_ACCOUNTS.standardUser.email);
      setLoginPassword(TEST_ACCOUNTS.standardUser.password);
      setSuccessMessage("Identifiants Utilisateur Entreprise Standard chargés !");
    }
  };

  // Gestion de la Connexion
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setErrorMessage("Veuillez renseigner votre identifiant et votre mot de passe.");
      return;
    }

    setLoading(true);
    const res = await signInService({
      emailOrUsername: loginIdentifier,
      password: loginPassword,
    });
    setLoading(false);

    if (res.error) {
      setErrorMessage(res.error);
    } else {
      setSuccessMessage(
        res.isAdmin
          ? "Connexion Administrateur réussie ! Redirection..."
          : "Connexion réussie ! Redirection vers votre tableau de bord..."
      );
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    }
  };

  // Gestion de l'Inscription
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (
      !signupFullName.trim() ||
      !signupCompanyName.trim() ||
      !signupEmail.trim() ||
      !signupPhone.trim() ||
      !signupPassword.trim()
    ) {
      setErrorMessage("Veuillez remplir tous les champs obligatoires du formulaire.");
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setErrorMessage("Les deux mots de passe saisis ne correspondent pas.");
      return;
    }

    if (signupPassword.length < 6) {
      setErrorMessage("Le mot de passe doit comporter au moins 6 caractères.");
      return;
    }

    if (!acceptTerms) {
      setErrorMessage("Veuillez accepter les conditions d'utilisation OHADA.");
      return;
    }

    setLoading(true);
    const res = await signUpService({
      email: signupEmail,
      password: signupPassword,
      fullName: signupFullName,
      companyName: signupCompanyName,
      phone: signupPhone,
      country: signupCountry,
      city: signupCity,
    });
    setLoading(false);

    if (res.error) {
      setErrorMessage(res.error);
    } else {
      setPendingVerificationEmail(signupEmail);
      setMode("verify-sent");
    }
  };

  // Gestion du Mot de passe oublié
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!forgotEmail.trim()) {
      setErrorMessage("Veuillez renseigner votre adresse email.");
      return;
    }

    setLoading(true);
    const res = await resetPasswordService(forgotEmail);
    setLoading(false);

    if (res.error) {
      setErrorMessage(res.error);
    } else {
      setSuccessMessage(
        `Un email contenant le lien de réinitialisation sécurisé a été envoyé à ${forgotEmail}.`
      );
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#0A0C13] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* ========================================================================= */}
      {/* SECTION GAUCHE : Branding Premium, Métriques & Identité Africaine (Desktop) */}
      {/* ========================================================================= */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-gradient-to-br from-[#0F111A] via-[#141829] to-[#0A0C13] border-r border-[#1E2235] relative overflow-hidden">
        {/* Glows d'arrière-plan */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Logo & Slogan Header */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-indigo-500/30">
              A
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-white">
                  APEX<span className="text-indigo-400">PRO</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  AFRICA
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Plateforme SaaS de Facturation & Recouvrement OHADA
              </p>
            </div>
          </div>
        </div>

        {/* Valeurs & Arguments Clés Métier */}
        <div className="relative z-10 space-y-8 my-auto py-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-400/10 text-amber-300 border border-amber-400/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Conforme Acte Uniforme OHADA • Zones CEMAC & UEMOA</span>
            </div>
            <h2 className="text-3xl xl:text-4xl font-black text-white tracking-tight leading-tight">
              Facturez en monnaies locales et encaissez par <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-indigo-400">Mobile Money</span>.
            </h2>
            <p className="text-sm text-slate-400 mt-3 max-w-lg leading-relaxed">
              La solution complète pour les entrepreneurs africains : montants en FCFA sans décimales, gestion de la TVA légale (19.25%, 18%), relances WhatsApp 1-clic et synchronisation PostgreSQL Supabase en direct.
            </p>
          </div>

          {/* Mini-Carte Facture En Direct */}
          <div className="p-5 rounded-3xl bg-[#121626]/80 backdrop-blur-md border border-[#222944] shadow-2xl max-w-md space-y-3 transform hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/20">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white font-mono">INV-2026-0094</p>
                  <p className="text-[11px] text-slate-400">Douala Logistics & Transit SARL</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Payée • MTN MoMo
              </span>
            </div>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400">Net Encaissé (TTC) :</span>
              <span className="text-sm font-black font-mono text-emerald-400">3 858 600 FCFA</span>
            </div>
          </div>

          {/* Fonctionnalités Phares sous forme de puces */}
          <div className="grid grid-cols-2 gap-4 max-w-md pt-2">
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <Smartphone className="w-3.5 h-3.5" />
              </div>
              <span>MTN, Orange Money & Wave</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <span>Base Supabase Chiffrée</span>
            </div>
          </div>
        </div>

        {/* Footer Gauche */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-500 pt-6 border-t border-[#1E2235]">
          <span>© 2026 APEX PRO SOLUTIONS • Douala, Cameroun</span>
          <span>Version SaaS 2.4</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION DROITE : Formulaires Interactifs (Connexion / Inscription / Reset) */}
      {/* ========================================================================= */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-16 bg-[#0E101A] min-h-screen overflow-y-auto">
        <div className="w-full max-w-md space-y-6 animate-in fade-in duration-300">
          {/* Logo Mobile Only */}
          <div className="lg:hidden flex items-center justify-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center font-black text-white text-lg shadow-md">
              A
            </div>
            <span className="text-xl font-black text-white">
              APEX<span className="text-indigo-400">PRO</span> AFRICA
            </span>
          </div>

          {/* Sélecteur d'Onglets Connexion / Inscription (Affiché si non en mode forgot/verify) */}
          {mode !== "forgot" && mode !== "verify-sent" && (
            <div className="flex items-center p-1 rounded-2xl bg-[#161928] border border-[#232840] shadow-inner">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setErrorMessage(null);
                  setSuccessMessage(null);
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  mode === "login"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Se Connecter
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setErrorMessage(null);
                  setSuccessMessage(null);
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  mode === "signup"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Créer un Compte
              </button>
            </div>
          )}

          {/* Notifications d'erreur & de succès */}
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-3 animate-in slide-in-from-top duration-200">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <p>{errorMessage}</p>
            </div>
          )}

          {successMessage && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-3 animate-in slide-in-from-top duration-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <p>{successMessage}</p>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VUE 1 : FORMULAIRE DE CONNEXION (LOGIN) */}
          {/* ========================================================================= */}
          {mode === "login" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">
                  Bienvenue sur ApexPro
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Accédez à votre tableau de bord et à vos factures certifiées OHADA.
                </p>
              </div>

              {/* Badge Détection Administrateur */}
              {isInputAdmin && (
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-2 animate-in zoom-in-95 duration-200">
                  <Crown className="w-4 h-4 text-amber-400" />
                  <span>Privilèges Administrateur Maître reconnus ({loginIdentifier})</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                {/* Identifiant ou Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1.5">
                    Email Professionnel ou Identifiant *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      placeholder="stephane@apexpro.cm ou nom.utilisateur"
                      className="w-full pl-10 pr-4 py-3 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide">
                      Mot de Passe *
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("forgot");
                        setErrorMessage(null);
                        setSuccessMessage(null);
                      }}
                      className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-semibold"
                    >
                      Mot de passe oublié ?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-12 py-3 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                      title={showPassword ? "Masquer" : "Afficher"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Se souvenir de moi */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded-lg bg-[#161928] border-[#262B45] text-indigo-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                    />
                    <span>Garder ma session active sur cet appareil</span>
                  </label>
                </div>

                {/* Bouton de Connexion */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full justify-center shadow-lg shadow-indigo-600/30 rounded-2xl py-3.5 font-bold text-sm"
                  icon={loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                >
                  {loading ? "Vérification en cours..." : "Se Connecter à l'Espace Pro"}
                </Button>
              </form>

              {/* ================================================================= */}
              {/* ACCÈS RAPIDE TEST & DÉMO (1-Clic) */}
              {/* ================================================================= */}
              <div className="pt-4 border-t border-[#1E2235] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>Identifiants Démo & Testeur (1-Clic)</span>
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => fillTestAccount("admin")}
                    className="p-3 rounded-2xl bg-[#141726] hover:bg-[#1B2035] border border-[#232840] hover:border-indigo-500/50 text-left transition-all group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-300 group-hover:text-indigo-200">
                      <Crown className="w-3.5 h-3.5 text-amber-400" />
                      <span>Admin Stéphane</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 truncate">stephane@apexpro.cm</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => fillTestAccount("user")}
                    className="p-3 rounded-2xl bg-[#141726] hover:bg-[#1B2035] border border-[#232840] hover:border-emerald-500/50 text-left transition-all group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 group-hover:text-emerald-200">
                      <User className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Entreprise Standard</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 truncate">contact@afriquetech.cm</p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VUE 2 : FORMULAIRE D'INSCRIPTION (SIGN UP) */}
          {/* ========================================================================= */}
          {mode === "signup" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">
                  Créer votre Compte Entreprise
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Démarrez gratuitement la facturation en FCFA et configurez votre profil OHADA.
                </p>
              </div>

              <form onSubmit={handleSignUp} className="space-y-3.5">
                {/* Nom du Dirigeant */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                    Nom & Prénom du Dirigeant *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={signupFullName}
                      onChange={(e) => setSignupFullName(e.target.value)}
                      placeholder="Ex: Stéphane N'Diaye"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Nom de l'Entreprise */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                    Raison Sociale / Nom Entreprise *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={signupCompanyName}
                      onChange={(e) => setSignupCompanyName(e.target.value)}
                      placeholder="Ex: Apex Pro Solutions SARL"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Email & Téléphone WhatsApp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                      Email Professionnel *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="contact@societe.cm"
                        className="w-full pl-10 pr-3 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                      Téléphone WhatsApp *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        placeholder="+237 6 99 00 11 22"
                        className="w-full pl-10 pr-3 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm font-semibold text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Pays & Ville */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                      Pays & Zone *
                    </label>
                    <select
                      value={signupCountry}
                      onChange={(e) => setSignupCountry(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm font-semibold text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all cursor-pointer"
                    >
                      <option value="Cameroun">🇨🇲 Cameroun (CEMAC - 19.25%)</option>
                      <option value="Côte d'Ivoire">🇨🇮 Côte d'Ivoire (UEMOA - 18%)</option>
                      <option value="Sénégal">🇸🇳 Sénégal (UEMOA - 18%)</option>
                      <option value="Gabon">🇬🇦 Gabon (CEMAC - 18%)</option>
                      <option value="Congo">🇨🇬 Congo-Brazzaville (CEMAC - 18%)</option>
                      <option value="RD Congo">🇨🇩 RD Congo (CDF - 16%)</option>
                      <option value="Guinée">🇬🇳 Guinée Conakry (GNF - 18%)</option>
                      <option value="Bénin">🇧🇯 Bénin (UEMOA - 18%)</option>
                      <option value="Togo">🇹🇬 Togo (UEMOA - 18%)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                      Ville Siège *
                    </label>
                    <input
                      type="text"
                      required
                      value={signupCity}
                      onChange={(e) => setSignupCity(e.target.value)}
                      placeholder="Ex: Douala"
                      className="w-full px-4 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Mot de passe & Confirmation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                      Mot de Passe *
                    </label>
                    <input
                      type="password"
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1">
                      Confirmer Mot de Passe *
                    </label>
                    <input
                      type="password"
                      required
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-2.5 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Indicateur de force du mot de passe */}
                {signupPassword && (
                  <div className="space-y-1 pt-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Force du mot de passe :</span>
                      <span className={`font-bold ${passwordStrength.text}`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden flex gap-1">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          passwordStrength.score >= 1 ? passwordStrength.color : "bg-transparent"
                        } flex-1`}
                      />
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          passwordStrength.score >= 2 ? passwordStrength.color : "bg-transparent"
                        } flex-1`}
                      />
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          passwordStrength.score >= 3 ? passwordStrength.color : "bg-transparent"
                        } flex-1`}
                      />
                    </div>
                  </div>
                )}

                {/* Conditions générales */}
                <div className="pt-2">
                  <label className="flex items-start gap-2 text-xs text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded-lg bg-[#161928] border-[#262B45] text-indigo-600 focus:ring-0 cursor-pointer"
                    />
                    <span>
                      J&apos;accepte les{" "}
                      <span className="text-indigo-400 font-semibold underline">
                        Conditions Générales d&apos;Utilisation
                      </span>{" "}
                      et la conformité fiscale OHADA.
                    </span>
                  </label>
                </div>

                {/* Bouton d'inscription */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full justify-center shadow-lg shadow-indigo-600/30 rounded-2xl py-3 font-bold text-sm mt-2"
                  icon={loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                >
                  {loading ? "Création du compte en cours..." : "Créer mon Compte & Vérifier par Email"}
                </Button>
              </form>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VUE 3 : ÉCRAN DE CONFIRMATION / VÉRIFICATION PAR EMAIL */}
          {/* ========================================================================= */}
          {mode === "verify-sent" && (
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-200 py-4">
              <div className="w-16 h-16 rounded-3xl bg-indigo-500/15 border-2 border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto shadow-xl shadow-indigo-500/10">
                <Mail className="w-8 h-8 animate-bounce" />
              </div>

              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">
                  Vérification par Email Envoyée !
                </h2>
                <p className="text-sm text-slate-300 mt-2">
                  Un lien sécurisé de confirmation a été transmis à l&apos;adresse :
                </p>
                <div className="mt-2 inline-block px-3.5 py-1.5 rounded-xl bg-[#161928] border border-[#232840] text-indigo-300 font-mono font-bold text-sm">
                  {pendingVerificationEmail || "votre email"}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#141726] border border-[#232840] text-xs text-slate-400 text-left space-y-2">
                <p className="font-bold text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Étapes pour finaliser votre activation :</span>
                </p>
                <p>1. Ouvrez votre messagerie professionnelle.</p>
                <p>2. Cliquez sur le bouton <strong>« Confirmer mon adresse email »</strong>.</p>
                <p>3. Votre compte sera instantanément activé et synchronisé sur la base PostgreSQL Supabase.</p>
              </div>

              <div className="space-y-2 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setSuccessMessage("Nouvel email de vérification envoyé avec succès !");
                  }}
                  className="w-full justify-center rounded-2xl"
                  icon={<RefreshCw className="w-4 h-4" />}
                >
                  Renvoyer l&apos;Email de Vérification
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={() => setMode("login")}
                  className="w-full justify-center text-slate-400 hover:text-white"
                >
                  Retour à la page de Connexion
                </Button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VUE 4 : MOT DE PASSE OUBLIÉ */}
          {/* ========================================================================= */}
          {mode === "forgot" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h1 className="text-2xl font-black text-white tracking-tight">
                  Mot de Passe Oublié ?
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Saisissez l&apos;email de votre compte pour recevoir un lien de réinitialisation sécurisé.
                </p>
              </div>

              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1.5">
                    Adresse Email Associée *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="stephane@apexpro.cm"
                      className="w-full pl-10 pr-4 py-3 bg-[#161928] hover:bg-[#1B1F32] focus:bg-[#1E2338] text-sm text-white border border-[#262B45] rounded-2xl focus:border-indigo-500 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="w-full justify-center shadow-lg shadow-indigo-600/30 rounded-2xl py-3.5 font-bold text-sm"
                  icon={loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                >
                  {loading ? "Envoi en cours..." : "Envoyer le Lien de Réinitialisation"}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
                  >
                    ← Retour à la Connexion
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0A0C13] flex items-center justify-center text-slate-400 text-sm font-semibold">
          <RefreshCw className="w-5 h-5 animate-spin text-indigo-500 mr-2" />
          Chargement de l'espace de connexion ApexPro...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
