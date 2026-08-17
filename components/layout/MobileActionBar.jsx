"use client";

import React from "react";
import { Phone, Calendar, MapPin } from "lucide-react";
import { GARAGE_INFO } from "@/data/servicesData";

export default function MobileActionBar({ onBookClick }) {
  const handleBook = () => {
    if (onBookClick) {
      onBookClick();
    } else {
      const element = document.getElementById("booking-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <aside
      aria-label="Quick mobile actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0c0f15]/95 backdrop-blur-xl border-t border-slate-800/90 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center gap-3">
        <a
          href={GARAGE_INFO.phoneTel}
          id="mobile-sticky-call-btn"
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 border border-slate-700/80 text-white font-bold text-sm tracking-wide active:scale-95 transition-transform"
        >
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Phone className="w-3.5 h-3.5" />
          </div>
          <span>Call Now</span>
        </a>

        <button
          onClick={handleBook}
          id="mobile-sticky-book-btn"
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-red-950/60 active:scale-95 transition-transform"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Service</span>
        </button>
      </div>
    </aside>
  );
}
