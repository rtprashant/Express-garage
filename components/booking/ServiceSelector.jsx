"use client";

import React from "react";
import { Check, Clock, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/servicesData";

export default function ServiceSelector({ selectedServiceId, onSelectService }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white text-[11px]">
            1
          </span>
          Select Service Type
        </label>
        <span className="text-xs text-slate-400">
          {SERVICES.length} available services
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SERVICES.map((service) => {
          const isSelected = selectedServiceId === service.id;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.id)}
              className={`text-left p-4 rounded-xl border transition-all relative overflow-hidden group flex flex-col justify-between ${
                isSelected
                  ? "bg-red-950/30 border-red-500 ring-2 ring-red-500/30 shadow-lg shadow-red-950/40"
                  : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50"
              }`}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {service.badge}
                  </span>
                </div>
                <h4 className="font-bold text-base text-white group-hover:text-red-400 transition-colors">
                  {service.title}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {service.duration}
                </span>
                <span className={`font-semibold ${isSelected ? "text-red-400" : "text-slate-400"}`}>
                  {isSelected ? "Selected" : "Select →"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
