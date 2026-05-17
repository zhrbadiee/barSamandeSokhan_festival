"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // حذف خودکار بعد از ۴ ثانیه
    setTimeout(() => removeToast(id), 4000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Container برای نمایش Toast‌ها */}
      <div className="fixed top-6 left-1/2 z-[999] flex -translate-x-1/2 flex-col gap-3 w-full max-w-[400px] px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center justify-between rounded-2xl border p-4 shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-top-4 
              ${
                toast.type === "success"
                  ? "bg-white border-green-100 text-green-800"
                  : "bg-white border-red-100 text-red-800"
              }`}
          >
            <div className="flex items-center gap-3">
              {toast.type === "success" ? (
                <div className="rounded-full bg-green-100 p-1 text-green-600">
                  <CheckCircle2 size={20} />
                </div>
              ) : (
                <div className="rounded-full bg-red-100 p-1 text-red-600">
                  <AlertCircle size={20} />
                </div>
              )}
              <span className="text-sm font-medium">{toast.message}</span>
            </div>
            
            <button 
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
