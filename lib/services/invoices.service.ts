import { createClient } from "@/lib/supabase/client";
import { InvoiceFull, InvoiceItem, InvoiceStatus } from "@/lib/store/billing-store";

export async function getInvoicesService(companyId?: string): Promise<{ data: InvoiceFull[]; error: any }> {
  const supabase = createClient();
  try {
    let query = supabase
      .from("invoices")
      .select(`
        *,
        invoice_items (*)
      `)
      .order("created_at", { ascending: false });

    if (companyId) {
      query = query.eq("company_id", companyId);
    }

    const { data, error } = await query;

    if (error) {
      console.warn("Error fetching invoices from Supabase:", error);
      return { data: [], error };
    }

    const mappedInvoices: InvoiceFull[] = (data || []).map((inv: any) => {
      const items: InvoiceItem[] = (inv.invoice_items || []).map((item: any) => ({
        id: item.id,
        description: item.description,
        quantity: Number(item.quantity) || 1,
        unitPrice: Number(item.unit_price) || 0,
        total: Number(item.total) || 0,
      }));

      const initials = (inv.client_name || "CL")
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

      return {
        id: inv.id,
        invoiceNumber: inv.number,
        clientId: inv.client_id || "",
        client: {
          id: inv.client_id || "",
          name: inv.client_name,
          email: inv.client_email || "",
          phone: inv.client_phone || "",
          address: inv.client_address || "",
          city: "Douala",
          country: "Cameroun",
          taxNumber: inv.client_nif || "",
          avatarBg: "bg-indigo-100 text-indigo-700",
          initials,
          createdAt: inv.created_at,
        },
        issueDate: inv.issue_date,
        dueDate: inv.due_date,
        status: inv.status as InvoiceStatus,
        items,
        subtotal: Number(inv.subtotal) || 0,
        taxRate: Number(inv.tax_rate) || 18,
        taxAmount: Number(inv.tax_amount) || 0,
        total: Number(inv.total) || 0,
        paidAmount: Number(inv.paid_amount) || (inv.status === "paid" ? Number(inv.total) : 0),
        paymentMethod: inv.payment_method || (inv.status === "paid" ? "MTN Mobile Money" : undefined),
        notes: inv.notes || "",
        createdAt: inv.created_at,
      };
    });

    return { data: mappedInvoices, error: null };
  } catch (err) {
    console.error("getInvoicesService failed:", err);
    return { data: [], error: err };
  }
}

export async function createInvoiceService(
  invoiceData: Omit<InvoiceFull, "id" | "createdAt">,
  companyId?: string
): Promise<{ data: InvoiceFull | null; error: any }> {
  const supabase = createClient();
  try {
    // 1. Insérer la facture
    const { data: inv, error: invError } = await supabase
      .from("invoices")
      .insert({
        company_id: companyId || null,
        client_id: invoiceData.clientId ? invoiceData.clientId : null,
        client_name: invoiceData.client?.name || "Client",
        client_email: invoiceData.client?.email || null,
        client_phone: invoiceData.client?.phone || null,
        client_address: invoiceData.client?.address || null,
        client_nif: invoiceData.client?.taxNumber || null,
        number: invoiceData.invoiceNumber,
        issue_date: invoiceData.issueDate,
        due_date: invoiceData.dueDate,
        status: invoiceData.status,
        subtotal: invoiceData.subtotal,
        tax_rate: invoiceData.taxRate,
        tax_amount: invoiceData.taxAmount,
        total: invoiceData.total,
        paid_amount: invoiceData.paidAmount,
        payment_method: invoiceData.paymentMethod || null,
        currency: "FCFA (XAF)",
        notes: invoiceData.notes || null,
      })
      .select()
      .single();

    if (invError) throw invError;

    // 2. Insérer les lignes de la facture
    if (invoiceData.items && invoiceData.items.length > 0) {
      const itemsPayload = invoiceData.items.map((it) => ({
        invoice_id: inv.id,
        description: it.description,
        quantity: it.quantity,
        unit_price: it.unitPrice,
        total: it.total,
      }));

      const { error: itemsError } = await supabase.from("invoice_items").insert(itemsPayload);
      if (itemsError) {
        console.warn("Failed to insert invoice items:", itemsError);
      }
    }

    const created: InvoiceFull = {
      ...invoiceData,
      id: inv.id,
      createdAt: inv.created_at,
    };

    return { data: created, error: null };
  } catch (error) {
    console.error("createInvoiceService error:", error);
    return { data: null, error };
  }
}

export async function updateInvoiceService(
  id: string,
  updated: Partial<InvoiceFull>
): Promise<{ success: boolean; error: any }> {
  const supabase = createClient();
  try {
    const payload: any = {
      updated_at: new Date().toISOString(),
    };

    if (updated.invoiceNumber !== undefined) payload.number = updated.invoiceNumber;
    if (updated.issueDate !== undefined) payload.issue_date = updated.issueDate;
    if (updated.dueDate !== undefined) payload.due_date = updated.dueDate;
    if (updated.status !== undefined) payload.status = updated.status;
    if (updated.subtotal !== undefined) payload.subtotal = updated.subtotal;
    if (updated.taxRate !== undefined) payload.tax_rate = updated.taxRate;
    if (updated.taxAmount !== undefined) payload.tax_amount = updated.taxAmount;
    if (updated.total !== undefined) payload.total = updated.total;
    if (updated.paidAmount !== undefined) payload.paid_amount = updated.paidAmount;
    if (updated.paymentMethod !== undefined) payload.payment_method = updated.paymentMethod;
    if (updated.notes !== undefined) payload.notes = updated.notes;

    if (updated.client) {
      payload.client_name = updated.client.name;
      payload.client_email = updated.client.email;
      payload.client_phone = updated.client.phone;
      payload.client_address = updated.client.address;
      payload.client_nif = updated.client.taxNumber;
    }

    const { error: updateError } = await supabase.from("invoices").update(payload).eq("id", id);
    if (updateError) throw updateError;

    // Si les items ont changé, réinsérer
    if (updated.items) {
      await supabase.from("invoice_items").delete().eq("invoice_id", id);
      const itemsPayload = updated.items.map((it) => ({
        invoice_id: id,
        description: it.description,
        quantity: it.quantity,
        unit_price: it.unitPrice,
        total: it.total,
      }));
      await supabase.from("invoice_items").insert(itemsPayload);
    }

    return { success: true, error: null };
  } catch (error) {
    console.error("updateInvoiceService error:", error);
    return { success: false, error };
  }
}

export async function updateInvoiceStatusService(
  id: string,
  status: InvoiceStatus,
  paidAmount?: number,
  paymentMethod?: string
): Promise<{ success: boolean; error: any }> {
  const supabase = createClient();
  try {
    const isPaid = status === "paid";
    const payload: any = {
      status,
      updated_at: new Date().toISOString(),
    };
    if (paidAmount !== undefined) payload.paid_amount = paidAmount;
    if (paymentMethod !== undefined) payload.payment_method = paymentMethod;

    const { error } = await supabase.from("invoices").update(payload).eq("id", id);
    if (error) throw error;
    return { success: true, error: null };
  } catch (error) {
    console.error("updateInvoiceStatusService error:", error);
    return { success: false, error };
  }
}

export async function deleteInvoiceService(id: string): Promise<{ success: boolean; error: any }> {
  const supabase = createClient();
  try {
    const { error } = await supabase.from("invoices").delete().eq("id", id);
    if (error) throw error;
    return { success: true, error: null };
  } catch (error) {
    console.error("deleteInvoiceService error:", error);
    return { success: false, error };
  }
}
