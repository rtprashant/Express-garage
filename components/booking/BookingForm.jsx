"use client";

import React from "react";
import { User, Phone, Car, MessageSquare, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";

export default function BookingForm({
  formData,
  onChange,
  onSubmit,
  isSubmitting = false,
  errors = {}
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white text-[11px]">
            4
          </span>
          Vehicle & Contact Information
        </label>
        <span className="text-xs text-slate-400">All fields required except notes</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={onChange}
              placeholder="e.g. Rajesh Sharma"
              className={`w-full bg-slate-900/90 border rounded-xl pl-10 pr-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                errors.customerName
                  ? "border-red-500 ring-1 ring-red-500"
                  : "border-slate-800 focus:border-red-500 focus:ring-1 focus:ring-red-500"
              }`}
            />
          </div>
          {errors.customerName && (
            <p className="text-[11px] text-red-400 mt-1">{errors.customerName}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Phone Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              name="phone"
              maxLength={10}
              value={formData.phone}
              onChange={onChange}
              placeholder="e.g. 9876543210"
              className={`w-full bg-slate-900/90 border rounded-xl pl-10 pr-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                errors.phone
                  ? "border-red-500 ring-1 ring-red-500"
                  : "border-slate-800 focus:border-red-500 focus:ring-1 focus:ring-red-500"
              }`}
            />
          </div>
          {errors.phone && (
            <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Car Model */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Car Make & Model *
          </label>
          <div className="relative">
            <Car className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="carModel"
              value={formData.carModel}
              onChange={onChange}
              placeholder="e.g. Hyundai Creta / Honda City / Maruti Baleno"
              className={`w-full bg-slate-900/90 border rounded-xl pl-10 pr-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                errors.carModel
                  ? "border-red-500 ring-1 ring-red-500"
                  : "border-slate-800 focus:border-red-500 focus:ring-1 focus:ring-red-500"
              }`}
            />
          </div>
          {errors.carModel && (
            <p className="text-[11px] text-red-400 mt-1">{errors.carModel}</p>
          )}
        </div>

        {/* Optional Notes / Symptoms */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Specific Issue or Notes (Optional)
          </label>
          <div className="relative">
            <MessageSquare className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            <textarea
              name="notes"
              rows={2}
              value={formData.notes}
              onChange={onChange}
              placeholder="Mention any specific noise, clutch hardness, AC cooling issue, or specific request..."
              className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all resize-none"
            />
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          id="confirm-booking-submit-btn"
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-red-950/70 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Reserving Your Slot...</span>
            </>
          ) : (
            <>
              <span>Confirm Service Booking</span>
              <ArrowRight className="w-4 h-4 stroke-[3]" />
            </>
          )}
        </button>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>No advance payment needed • Instant confirmation • Free cancellation</span>
        </div>
      </div>
    </div>
  );
}
