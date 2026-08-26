import { createClient } from "@/lib/supabase/client";
import { Client } from "@/lib/store/billing-store";

export async function getClientsService(companyId?: string): Promise<{ data: Client[]; error: any }> {
  const supabase = createClient();
  try {
    let query = supabase.from("clients").select("*").order("created_at", { ascending: false });

    if (companyId) {
      query = query.eq("company_id", companyId);
    }

    const { data, error } = await query;

    if (error) {
      console.warn("Error fetching clients from Supabase:", error);
      return { data: [], error };
    }

    const mappedClients: Client[] = (data || []).map((c, index) => {
      const colors = [
        "bg-emerald-100 text-emerald-700",
        "bg-blue-100 text-blue-700",
        "bg-indigo-100 text-indigo-700",
        "bg-purple-100 text-purple-700",
        "bg-amber-100 text-amber-700",
        "bg-rose-100 text-rose-700",
      ];
      const initials = (c.name || "CL")
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

      return {
        id: c.id,
        name: c.name,
        email: c.email || "",
        phone: c.phone || "",
        address: c.address || "",
        city: c.city || "Douala",
        country: c.country || "Cameroun",
        taxNumber: c.nif || "",
        avatarBg: colors[index % colors.length],
        initials,
        createdAt: c.created_at || new Date().toISOString(),
      };
    });

    return { data: mappedClients, error: null };
  } catch (err) {
    console.error("getClientsService failed:", err);
    return { data: [], error: err };
  }
}

export async function createClientService(
  clientData: Omit<Client, "id" | "createdAt" | "avatarBg" | "initials">,
  companyId?: string
): Promise<{ data: Client | null; error: any }> {
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from("clients")
      .insert({
        company_id: companyId || null,
        name: clientData.name,
        nif: clientData.taxNumber || null,
        email: clientData.email || null,
        phone: clientData.phone,
        address: clientData.address || null,
        city: clientData.city || "Douala",
        country: clientData.country || "Cameroun",
      })
      .select()
      .single();

    if (error) throw error;

    const initials = clientData.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const createdClient: Client = {
      id: data.id,
      name: data.name,
      email: data.email || "",
      phone: data.phone || "",
      address: data.address || "",
      city: data.city || "Douala",
      country: data.country || "Cameroun",
      taxNumber: data.nif || "",
      avatarBg: "bg-indigo-100 text-indigo-700",
      initials,
      createdAt: data.created_at,
    };

    return { data: createdClient, error: null };
  } catch (error) {
    console.error("createClientService error:", error);
    return { data: null, error };
  }
}

export async function updateClientService(
  id: string,
  clientData: Partial<Client>
): Promise<{ success: boolean; error: any }> {
  const supabase = createClient();
  try {
    const payload: any = {
      updated_at: new Date().toISOString(),
    };
    if (clientData.name !== undefined) payload.name = clientData.name;
    if (clientData.taxNumber !== undefined) payload.nif = clientData.taxNumber;
    if (clientData.email !== undefined) payload.email = clientData.email;
    if (clientData.phone !== undefined) payload.phone = clientData.phone;
    if (clientData.address !== undefined) payload.address = clientData.address;
    if (clientData.city !== undefined) payload.city = clientData.city;
    if (clientData.country !== undefined) payload.country = clientData.country;

    const { error } = await supabase.from("clients").update(payload).eq("id", id);
    if (error) throw error;

    return { success: true, error: null };
  } catch (error) {
    console.error("updateClientService error:", error);
    return { success: false, error };
  }
}

export async function deleteClientService(id: string): Promise<{ success: boolean; error: any }> {
  const supabase = createClient();
  try {
    const { error } = await supabase.from("clients").delete().eq("id", id);
    if (error) throw error;
    return { success: true, error: null };
  } catch (error) {
    console.error("deleteClientService error:", error);
    return { success: false, error };
  }
}
