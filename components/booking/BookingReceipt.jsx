"use client";

import React, { useEffect } from "react";
import { CheckCircle, Calendar, Clock, Car, Phone, MapPin, ArrowRight, Share2, Sparkles, Navigation } from "lucide-react";
import confetti from "canvas-confetti";
import { GARAGE_INFO } from "@/data/servicesData";

export default function BookingReceipt({ booking, onBookAnother }) {
  useEffect(() => {
    // Fire confetti celebration on receipt mount
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ef233c", "#f59e0b", "#10b981", "#ffffff"]
      });
    } catch (e) {
      // Confetti fallback
    }
  }, []);

  if (!booking) return null;

  // Format date for readable display
  const formatDate = (dateStr) => {
    try {
      const parts = dateStr.split("-");
      const d = new Date(parts[0], parts[1] - 1, parts[2]);
      return d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      {/* Success Banner */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-2">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Your service is booked.
        </h3>
        <p className="text-sm text-slate-300 max-w-md mx-auto">
          We look forward to seeing you at <span className="text-white font-semibold">Express Garage</span>. A mechanic will be ready for your vehicle at the scheduled time.
        </p>
      </div>

      {/* Digital Service Pass Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-[#11151e] to-slate-900 border border-slate-700/80 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

        {/* Pass Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">
              Confirmed Reservation Pass
            </span>
            <h4 className="text-lg font-black text-white">
              {booking.serviceName}
            </h4>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block uppercase font-mono">
              Booking Ref
            </span>
            <span className="text-xs font-mono font-bold text-slate-200 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
              {booking.id}
            </span>
          </div>
        </div>

        {/* Pass Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-red-400 shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Appointment Date</span>
              <span className="font-bold text-white text-sm">
                {formatDate(booking.date)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-amber-400 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Time Slot</span>
              <span className="font-bold text-white text-sm">
                {booking.time}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-blue-400 shrink-0">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Vehicle</span>
              <span className="font-bold text-white text-sm">
                {booking.carModel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-emerald-400 shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Customer & Contact</span>
              <span className="font-bold text-white text-sm">
                {booking.customerName} ({booking.phone})
              </span>
            </div>
          </div>
        </div>

        {/* Location & Instructions */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Workshop:</strong> {GARAGE_INFO.address.line1}, {GARAGE_INFO.address.locality}, Ghaziabad
            </span>
          </div>
          <span className="text-emerald-400 font-semibold shrink-0">
            ✓ 24/7 Priority Bay Reserved
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <a
          href={GARAGE_INFO.phoneTel}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-white font-bold text-sm transition-all hover:bg-slate-800"
        >
          <Phone className="w-4 h-4 text-emerald-400" />
          <span>Call Garage (095820 08080)</span>
        </a>

        <a
          href={GARAGE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-sm shadow-lg shadow-red-950/50 hover:from-red-500 hover:to-red-600 transition-all"
        >
          <Navigation className="w-4 h-4" />
          <span>Get Directions</span>
        </a>
      </div>

      <div className="text-center pt-2">
        <button
          type="button"
          onClick={onBookAnother}
          className="text-xs font-semibold text-slate-400 hover:text-red-400 transition-colors inline-flex items-center gap-1.5"
        >
          <span>Need to book another car or date?</span>
          <span className="underline">Book Another Service</span>
        </button>
      </div>
    </div>
  );
}
