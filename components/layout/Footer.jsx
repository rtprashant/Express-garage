import React from "react";
import { Wrench, Phone, MapPin, Clock, Star, Shield, ArrowUpRight, Heart } from "lucide-react";
import { GARAGE_INFO, SERVICES } from "@/data/servicesData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#06080b] border-t border-slate-800/80 text-slate-400 pt-16 pb-28 md:pb-16 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-red-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-800/60">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg shadow-red-950/60">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                EXPRESS <span className="text-red-500 font-black">GARAGE</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Your one-stop destination for complete car servicing, mechanical repairs, engine diagnostics, and preventive maintenance in Ghaziabad. Trusted by hundreds of car owners with 24/7 assistance.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>4.7 ★ (282+ Google Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open 24 Hours</span>
              </div>
            </div>
          </div>

          {/* Quick Services */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="hover:text-red-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-red-500 transition-colors" />
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Workshop Location
            </h4>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <address className="not-italic leading-snug text-slate-300">
                  {GARAGE_INFO.address.full}
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={GARAGE_INFO.phoneTel}
                  className="text-white hover:text-red-400 font-semibold transition-colors"
                >
                  {GARAGE_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300">Open 24 Hours • 7 Days a Week</span>
              </div>
            </div>

            <a
              href={GARAGE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 text-xs font-semibold tracking-wide transition-colors w-fit"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Local Areas Served Strip */}
        <div className="py-6 border-b border-slate-800/40 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-400">Serving Local Areas:</span>
            <span>Vasundhara Sector 1-19</span>
            <span>•</span>
            <span>Vaishali</span>
            <span>•</span>
            <span>Indirapuram</span>
            <span>•</span>
            <span>Sahibabad</span>
            <span>•</span>
            <span>Mohan Nagar</span>
            <span>•</span>
            <span>Ghaziabad & Delhi NCR</span>
          </div>
          <div>Car Repair & Maintenance Service</div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} Express Garage. All rights reserved. Vasundhara, Ghaziabad.
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span>Built with precision for real automotive performance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
