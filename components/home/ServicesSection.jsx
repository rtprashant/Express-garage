"use client";

import React from "react";
import { ArrowRight, Check, Sparkles, Clock, Wrench } from "lucide-react";
import { SERVICES } from "@/data/servicesData";

export default function ServicesSection({ onSelectServiceToBook }) {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-red-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Comprehensive Workshop Services</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Everything Your Car Needs. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-amber-400">
              Under One Roof.
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            From routine lube servicing to complex clutch overhauls and electronic diagnostic scans — our skilled technicians treat every car with expert precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl bg-[#0f131c] border border-slate-800/90 overflow-hidden shadow-xl hover:border-slate-700 transition-all duration-300 hover:-translate-y-1.5 flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                <img
                  src={service.image}
                  alt={`${service.title} in Ghaziabad`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90 contrast-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f131c] via-transparent to-black/30" />
                
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                    {service.badge}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3.5 text-xs text-slate-300 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 font-medium">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{service.duration}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  {/* Feature checklist */}
                  <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="mt-6 pt-4 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => onSelectServiceToBook(service.id)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-gradient-to-r hover:from-red-600 hover:to-red-700 border border-slate-800 hover:border-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md group-hover:shadow-red-950/50 cursor-pointer"
                  >
                    <span>Book {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
