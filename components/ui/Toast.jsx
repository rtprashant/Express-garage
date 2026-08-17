"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    error: <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />,
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-400 shrink-0" />
  };

  const bgStyles = {
    error: "bg-red-950/90 border-red-800/80 text-red-200 shadow-red-950/50",
    success: "bg-emerald-950/90 border-emerald-800/80 text-emerald-200 shadow-emerald-950/50",
    info: "bg-slate-900/95 border-slate-700 text-slate-200 shadow-slate-950/50"
  };

  const type = toast.type || "info";

  return (
    <AnimatePresence>
      <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 max-w-md w-full px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          className={`pointer-events-auto p-4 rounded-xl border backdrop-blur-md shadow-2xl flex items-start gap-3.5 ${bgStyles[type]}`}
        >
          {icons[type]}
          <div className="flex-1 text-sm font-medium leading-relaxed">
            {toast.message}
          </div>
          <button
            onClick={onClose}
            aria-label="Close notification"
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
