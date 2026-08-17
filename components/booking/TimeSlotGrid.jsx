"use client";

import React from "react";
import { Clock, Lock, CheckCircle2 } from "lucide-react";

export default function TimeSlotGrid({
  slots = [],
  selectedTime,
  onSelectTime,
  isLoading = false
}) {
  const availableCount = slots.filter((s) => !s.isBooked).length;
  const bookedCount = slots.filter((s) => s.isBooked).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white text-[11px]">
            3
          </span>
          Select Available Time Slot
        </label>
        
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {availableCount} Available
          </span>
          {bookedCount > 0 && (
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              {bookedCount} Booked
            </span>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 animate-pulse">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-12 bg-slate-800/50 rounded-xl border border-slate-700/50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {slots.map((slot) => {
            const isSelected = selectedTime === slot.time;
            const isBooked = slot.isBooked;

            return (
              <button
                key={slot.time}
                type="button"
                disabled={isBooked}
                onClick={() => !isBooked && onSelectTime(slot.time)}
                className={`py-3 px-3 rounded-xl border text-center font-semibold text-xs transition-all relative flex items-center justify-between gap-2 ${
                  isBooked
                    ? "bg-slate-950/80 border-slate-800/80 text-slate-600 cursor-not-allowed line-through opacity-60"
                    : isSelected
                    ? "bg-red-600 border-red-500 text-white shadow-lg shadow-red-950/60 ring-2 ring-red-400/40"
                    : "bg-slate-900/80 border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-800/80"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Clock className={`w-3.5 h-3.5 ${isSelected ? "text-white" : isBooked ? "text-slate-600" : "text-slate-400"}`} />
                  <span>{slot.time}</span>
                </div>

                {isBooked ? (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-500 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" />
                    Booked
                  </span>
                ) : isSelected ? (
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
