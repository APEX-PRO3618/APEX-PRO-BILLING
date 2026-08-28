-- ==============================================================================
-- APEX-PRO BILLING AFRICA — Schéma de Base de Données Supabase (PostgreSQL)
-- ==============================================================================
-- Exécutez ce script dans l'éditeur SQL de votre projet Supabase :
-- https://supabase.com/dashboard/project/_/sql

-- 1. EXTENSIONS NÉCESSAIRES
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABLE DES ENTREPRISES / PROFILS UTILISATEURS (COMPANIES)
CREATE TABLE IF NOT EXISTS public.companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    legal_name VARCHAR(255) NOT NULL,
    nif VARCHAR(100) NOT NULL,
    rccm VARCHAR(100) NOT NULL,
    capital VARCHAR(100) DEFAULT '10 000 000 FCFA',
    address TEXT NOT NULL,
    city VARCHAR(100) DEFAULT 'Douala',
    country VARCHAR(100) DEFAULT 'Cameroun',
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    currency VARCHAR(20) DEFAULT 'FCFA (XAF)',
    tva_rate NUMERIC(5,2) DEFAULT 18.00,
    momo_number VARCHAR(50),
    momo_name VARCHAR(255),
    orange_money_number VARCHAR(50),
    orange_money_name VARCHAR(255),
    bank_name VARCHAR(255),
    bank_rib VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. TABLE DU PORTEFEUILLE CLIENTS (CLIENTS)
CREATE TABLE IF NOT EXISTS public.clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    nif VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(50) NOT NULL,
    address TEXT,
    city VARCHAR(100) DEFAULT 'Douala',
    country VARCHAR(100) DEFAULT 'Cameroun',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. TABLE DES FACTURES (INVOICES)
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    client_name VARCHAR(255) NOT NULL,
    client_email VARCHAR(255),
    client_phone VARCHAR(50),
    client_address TEXT,
    client_nif VARCHAR(100),
    number VARCHAR(50) NOT NULL,
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('paid', 'sent', 'overdue', 'draft')),
    subtotal NUMERIC(15,2) NOT NULL DEFAULT 0,
    tax_rate NUMERIC(5,2) NOT NULL DEFAULT 18.00,
    tax_amount NUMERIC(15,2) NOT NULL DEFAULT 0,
    total NUMERIC(15,2) NOT NULL DEFAULT 0,
    currency VARCHAR(20) DEFAULT 'FCFA (XAF)',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. TABLE DES LIGNES DE FACTURES (INVOICE_ITEMS)
CREATE TABLE IF NOT EXISTS public.invoice_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_id UUID REFERENCES public.invoices(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    quantity NUMERIC(10,2) NOT NULL DEFAULT 1,
    unit_price NUMERIC(15,2) NOT NULL DEFAULT 0,
    total NUMERIC(15,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. TABLE DES DEVIS & PROFORMAS (QUOTES)
CREATE TABLE IF NOT EXISTS public.quotes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
    client_name VARCHAR(255) NOT NULL,
    number VARCHAR(50) NOT NULL,
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    valid_until DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'sent' CHECK (status IN ('accepted', 'sent', 'rejected', 'expired')),
    total NUMERIC(15,2) NOT NULL DEFAULT 0,
    currency VARCHAR(20) DEFAULT 'FCFA (XAF)',
    converted_to_invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. TABLE DES PAIEMENTS & ENCAISSEMENTS (PAYMENTS)
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES public.companies(id) ON DELETE CASCADE,
    invoice_id UUID REFERENCES public.invoices(id) ON DELETE SET NULL,
    invoice_number VARCHAR(50),
    client_name VARCHAR(255) NOT NULL,
    amount NUMERIC(15,2) NOT NULL,
    currency VARCHAR(20) DEFAULT 'FCFA (XAF)',
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    method VARCHAR(50) NOT NULL CHECK (method IN ('MTN Mobile Money', 'Orange Money', 'Wave', 'Virement Bancaire', 'Espèces')),
    reference VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. TABLE DE RATE LIMITING & SÉCURITÉ AUTHENTIFICATION (5 TENTATIVES / HEURE)
CREATE TABLE IF NOT EXISTS public.auth_rate_limits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    identifier TEXT NOT NULL,
    action TEXT NOT NULL,
    attempt_count INT NOT NULL DEFAULT 1,
    first_attempt_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_attempt_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_rate_limits_identifier_action ON public.auth_rate_limits(identifier, action);

-- ==============================================================================
-- 9. ROW LEVEL SECURITY (RLS) — SÉCURITÉ PAR ENTREPRISE / UTILISATEUR
-- ==============================================================================
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auth_rate_limits ENABLE ROW LEVEL SECURITY;

-- Politiques de sécurité (Permet aux utilisateurs authentifiés d'accéder à leurs propres données)
CREATE POLICY "Users can view their own companies" ON public.companies
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own clients" ON public.clients
    FOR ALL USING (company_id IN (SELECT id FROM public.companies WHERE user_id = auth.uid()));

CREATE POLICY "Users can view their own invoices" ON public.invoices
    FOR ALL USING (company_id IN (SELECT id FROM public.companies WHERE user_id = auth.uid()));

CREATE POLICY "Users can view their own invoice items" ON public.invoice_items
    FOR ALL USING (invoice_id IN (SELECT id FROM public.invoices WHERE company_id IN (SELECT id FROM public.companies WHERE user_id = auth.uid())));

CREATE POLICY "Users can view their own quotes" ON public.quotes
    FOR ALL USING (company_id IN (SELECT id FROM public.companies WHERE user_id = auth.uid()));

CREATE POLICY "Users can view their own payments" ON public.payments
    FOR ALL USING (company_id IN (SELECT id FROM public.companies WHERE user_id = auth.uid()));

CREATE POLICY "Enable all access for rate limits" ON public.auth_rate_limits
    FOR ALL USING (true) WITH CHECK (true);

