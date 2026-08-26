"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useBilling } from "@/lib/store/billing-store";
import { InvoiceForm } from "@/components/invoices/InvoiceForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditInvoicePage() {
  const params = useParams();
  const router = useRouter();
  const { invoices } = useBilling();

  const invoiceId = params.id as string;
  const invoice = invoices.find((inv) => inv.id === invoiceId);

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
            Retour aux factures
          </Button>
        </Link>
      </div>
    );
  }

  return <InvoiceForm initialInvoice={invoice} isEdit={true} />;
}
