"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { MobileNav } from "@/components/layout/MobileNav";
import { BillingProvider } from "@/lib/store/billing-store";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <BillingProvider>
      <div className="flex h-screen overflow-hidden bg-[#F8FAFC] print:h-auto print:overflow-visible print:bg-white">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex lg:w-72 lg:flex-col lg:shrink-0 print:hidden no-print">
          <Sidebar className="w-full h-full" />
        </div>

        {/* Mobile Navigation Drawer */}
        <MobileNav
          isOpen={isMobileNavOpen}
          onClose={() => setIsMobileNavOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden print:overflow-visible print:block">
          <Topbar onOpenMobileNav={() => setIsMobileNavOpen(true)} />
          <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 lg:py-8 print:p-0 print:m-0 print:overflow-visible">
            <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-300 print:max-w-none print:space-y-0 print:p-0">
              {children}
            </div>
          </main>
        </div>
      </div>
    </BillingProvider>
  );
}
