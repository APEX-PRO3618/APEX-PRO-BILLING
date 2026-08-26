import { createClient } from "@/lib/supabase/client";
import { CompanySettings, INITIAL_COMPANY } from "@/lib/store/billing-store";

export async function getCompanyService(): Promise<{ data: CompanySettings & { id?: string } | null; error: any }> {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from("companies")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.warn("Supabase fetch company error:", error);
      return { data: null, error };
    }

    if (!data) {
      // Auto-seed de l'entreprise par défaut dans Supabase
      const { data: inserted, error: insertError } = await supabase
        .from("companies")
        .insert({
          name: INITIAL_COMPANY.name,
          legal_name: INITIAL_COMPANY.legalName,
          nif: INITIAL_COMPANY.taxNumber,
          rccm: INITIAL_COMPANY.rccm,
          capital: INITIAL_COMPANY.capital,
          address: INITIAL_COMPANY.address,
          city: INITIAL_COMPANY.city,
          country: INITIAL_COMPANY.country,
          email: INITIAL_COMPANY.email,
          phone: INITIAL_COMPANY.phone,
          currency: INITIAL_COMPANY.currency,
          tva_rate: INITIAL_COMPANY.tvaRate,
          momo_number: INITIAL_COMPANY.momoNumber,
          orange_money_number: INITIAL_COMPANY.omNumber,
          bank_name: INITIAL_COMPANY.bankName,
          bank_rib: INITIAL_COMPANY.iban,
        })
        .select()
        .single();

      if (insertError) {
        return { data: INITIAL_COMPANY, error: insertError };
      }

      return {
        data: {
          id: inserted.id,
          name: inserted.name,
          legalName: inserted.legal_name,
          taxNumber: inserted.nif,
          rccm: inserted.rccm,
          capital: inserted.capital,
          address: inserted.address,
          city: inserted.city,
          country: inserted.country,
          email: inserted.email,
          phone: inserted.phone,
          currency: inserted.currency,
          tvaRate: Number(inserted.tva_rate),
          momoNumber: inserted.momo_number || "",
          omNumber: inserted.orange_money_number || "",
          bankName: inserted.bank_name || "",
          iban: inserted.bank_rib || "",
        },
        error: null,
      };
    }

    return {
      data: {
        id: data.id,
        name: data.name,
        legalName: data.legal_name,
        taxNumber: data.nif,
        rccm: data.rccm,
        capital: data.capital,
        address: data.address,
        city: data.city,
        country: data.country,
        email: data.email,
        phone: data.phone,
        currency: data.currency,
        tvaRate: Number(data.tva_rate),
        momoNumber: data.momo_number || "",
        omNumber: data.orange_money_number || "",
        bankName: data.bank_name || "",
        iban: data.bank_rib || "",
      },
      error: null,
    };
  } catch (err) {
    console.error("Failed in getCompanyService:", err);
    return { data: null, error: err };
  }
}

export async function saveCompanyService(
  settings: Partial<CompanySettings>,
  companyId?: string
): Promise<{ success: boolean; data?: any; error?: any }> {
  const supabase = createClient();
  try {
    const payload: any = {
      updated_at: new Date().toISOString(),
    };

    if (settings.name !== undefined) payload.name = settings.name;
    if (settings.legalName !== undefined) payload.legal_name = settings.legalName;
    if (settings.taxNumber !== undefined) payload.nif = settings.taxNumber;
    if (settings.rccm !== undefined) payload.rccm = settings.rccm;
    if (settings.capital !== undefined) payload.capital = settings.capital;
    if (settings.address !== undefined) payload.address = settings.address;
    if (settings.city !== undefined) payload.city = settings.city;
    if (settings.country !== undefined) payload.country = settings.country;
    if (settings.email !== undefined) payload.email = settings.email;
    if (settings.phone !== undefined) payload.phone = settings.phone;
    if (settings.currency !== undefined) payload.currency = settings.currency;
    if (settings.tvaRate !== undefined) payload.tva_rate = settings.tvaRate;
    if (settings.momoNumber !== undefined) payload.momo_number = settings.momoNumber;
    if (settings.omNumber !== undefined) payload.orange_money_number = settings.omNumber;
    if (settings.bankName !== undefined) payload.bank_name = settings.bankName;
    if (settings.iban !== undefined) payload.bank_rib = settings.iban;

    if (companyId) {
      const { data, error } = await supabase
        .from("companies")
        .update(payload)
        .eq("id", companyId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } else {
      // Upsert
      const { data: existing } = await supabase.from("companies").select("id").limit(1).maybeSingle();
      if (existing) {
        const { data, error } = await supabase
          .from("companies")
          .update(payload)
          .eq("id", existing.id)
          .select()
          .single();
        if (error) throw error;
        return { success: true, data };
      } else {
        const { data, error } = await supabase.from("companies").insert(payload).select().single();
        if (error) throw error;
        return { success: true, data };
      }
    }
  } catch (error) {
    console.error("saveCompanyService error:", error);
    return { success: false, error };
  }
}
