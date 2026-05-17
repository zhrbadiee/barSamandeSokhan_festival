"use client";
import { ReactNode, useEffect, useState } from "react";
import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";
import { ToastProvider } from "@/components/ui/toast/ToastProvider";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setOpen(true);
    }
  }, []);

  return (
    <ToastProvider>
      <div className="h-screen bg-[#F5F7FB]" dir="rtl">
        <Sidebar open={open} setOpen={setOpen} />

        <main
          className={`
          transition-all duration-300
          h-screen overflow-hidden
          ${open ? "lg:mr-72" : "lg:mr-0"}
        `}
        >
          <Header open={open} setOpen={setOpen} />

          <div className="p-6 overflow-y-auto h-[calc(100vh-64px)]">
            {children}
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}
