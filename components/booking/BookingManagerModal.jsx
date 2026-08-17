"use client";

import React, { useState, useEffect } from "react";
import { X, Trash2, RefreshCw, CheckCircle2, AlertTriangle, Database } from "lucide-react";
import { getBookings, cancelBooking, resetDemoBookings } from "@/services/bookingService";

export default function BookingManagerModal({ isOpen, onClose, onDataChanged }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getBookings();
      setBookings(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const handleCancel = async (id) => {
    await cancelBooking(id);
    await loadData();
    if (onDataChanged) onDataChanged();
  };

  const handleReset = () => {
    resetDemoBookings();
    loadData();
    if (onDataChanged) onDataChanged();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-600/20 text-red-400 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                Demo Slot & Booking State Manager
              </h3>
              <p className="text-xs text-slate-400">
                Inspect active localStorage reservations & test collision prevention
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-semibold text-slate-200 block">Frontend State Simulation:</span>
              <p className="text-slate-400 leading-relaxed">
                Slots booked here become instantly disabled on that date. Attempting to book the same date + time triggers the collision safeguard: <code className="text-red-300 font-mono bg-slate-900 px-1 py-0.5 rounded">This time slot has already been booked. Please choose another time.</code>
              </p>
            </div>
          </div>

          {loading ? (
            <div className="py-8 text-center text-sm text-slate-400">Loading bookings...</div>
          ) : bookings.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              No active bookings found in localStorage.
            </div>
          ) : (
            <div className="space-y-2.5">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                    b.status === "CANCELLED"
                      ? "bg-slate-950/50 border-slate-800/60 opacity-60 line-through"
                      : "bg-slate-950 border-slate-800"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{b.serviceName}</span>
                      <span className="font-mono text-[10px] text-red-400 bg-red-950/40 px-1.5 py-0.5 rounded border border-red-900/40">
                        {b.date} @ {b.time}
                      </span>
                    </div>
                    <div className="text-slate-400 flex items-center gap-3">
                      <span><strong>Customer:</strong> {b.customerName} ({b.phone})</span>
                      <span>•</span>
                      <span><strong>Car:</strong> {b.carModel}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      Key: {b.slotKey} | ID: {b.id}
                    </div>
                  </div>

                  {b.status !== "CANCELLED" && (
                    <button
                      onClick={() => handleCancel(b.id)}
                      className="px-3 py-1.5 rounded-lg bg-red-950/30 border border-red-900/50 text-red-300 hover:bg-red-900/40 text-xs font-semibold self-end sm:self-center transition-colors flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Release Slot</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Storage</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
