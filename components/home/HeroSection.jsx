"use client";

import React from "react";
import { Star, Phone, Calendar, Clock, MapPin, ShieldCheck, ArrowRight, Wrench, Sparkles } from "lucide-react";
import { GARAGE_INFO } from "@/data/servicesData";

export default function HeroSection({ onBookClick }) {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Image with Dark Automotive Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=2000&q=85"
          alt="Express Garage Workshop in Ghaziabad"
          className="w-full h-full object-cover object-center scale-105 opacity-25 filter brightness-75 contrast-125"
        />
        {/* Radial Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b0e] via-[#090b0e]/85 to-[#090b0e]/60" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#090b0e]/70 to-[#090b0e]" />
        {/* Subtle red ambiance */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-red-600/10 blur-[140px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            
            {/* Top Badges: 24/7 Status + Location */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wide backdrop-blur-md shadow-lg shadow-emerald-950/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>OPEN 24 HOURS • VAPOUR & BAY READY</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span>Vasundhara, Ghaziabad</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Your Car <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
                Deserves
              </span>{" "}
              <span className="relative inline-block text-red-500 font-black">
                Better.
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-400 rounded-full opacity-80" />
              </span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
              Reliable car servicing, repairs and maintenance in Ghaziabad — handled by skilled professionals with a focus on quality, transparency and timely service.
            </p>

            {/* Trust Highlights Strip */}
            <div className="flex flex-wrap items-center gap-6 py-2">
              {/* Google Reviews */}
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-sm">
                <div className="flex -space-x-1">
                  <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-slate-950 font-black text-xs shadow">
                    G
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-extrabold text-white text-base leading-none">4.7</span>
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 block mt-0.5">
                    282+ Google Reviews
                  </span>
                </div>
              </div>

              {/* Skilled Guarantee */}
              <div className="hidden sm:flex items-center gap-2.5 text-xs text-slate-300">
                <div className="w-8 h-8 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-red-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">Skilled Technicians</span>
                  <span className="text-slate-400 text-[11px]">Honest, transparent pricing</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
              <button
                onClick={onBookClick}
                id="hero-book-cta-btn"
                className="py-4 px-8 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-red-950/70 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={GARAGE_INFO.phoneTel}
                id="hero-call-cta-btn"
                className="py-4 px-6 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-slate-600 text-slate-100 hover:text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-all hover:bg-slate-800"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Phone className="w-3 h-3" />
                </div>
                <span>Call {GARAGE_INFO.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Quick Card / Visual Showpiece */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-slate-700/50 via-slate-800/30 to-red-900/20 shadow-2xl">
              <div className="rounded-[22px] bg-[#0d1117] p-6 sm:p-7 overflow-hidden border border-slate-800/80">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-500">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-white">
                        Express Service Hub
                      </h2>
                      <span className="text-[11px] text-slate-400">Vasundhara Sector 10A</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase">
                    Bay Open Now
                  </span>
                </div>

                {/* Quick Service Checklist */}
                <div className="py-5 space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800/80">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <div>
                        <span className="font-semibold text-xs text-white block">Periodic Service & Fluids</span>
                        <span className="text-[11px] text-slate-400">Castrol / Motul Synthetic Oils</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-slate-300">Fast Bay</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800/80">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <div>
                        <span className="font-semibold text-xs text-white block">Clutch & Transmission Work</span>
                        <span className="text-[11px] text-slate-400">Skilled mechanics overhaul</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-slate-300">Skilled</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800/80">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      <div>
                        <span className="font-semibold text-xs text-white block">AC Service & Diagnostics</span>
                        <span className="text-[11px] text-slate-400">High-cooling recovery & scan</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-slate-300">Computerized</span>
                  </div>
                </div>

                {/* Bottom Quick Callout */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <div className="text-slate-400">
                    Need immediate emergency help?
                  </div>
                  <a
                    href={GARAGE_INFO.phoneTel}
                    className="font-bold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
                  >
                    <span>24/7 Hotline</span>
                    <span>→</span>
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
