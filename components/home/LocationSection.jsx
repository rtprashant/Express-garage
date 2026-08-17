import React from "react";
import { MapPin, Phone, Clock, Navigation, ArrowUpRight, ShieldCheck, Car } from "lucide-react";
import { GARAGE_INFO } from "@/data/servicesData";

export default function LocationSection() {
  return (
    <section id="location" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Workshop Details & Action Buttons */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-[#0f131c] border border-slate-800 shadow-2xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-1">
                  Visit Workshop
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Express Garage Ghaziabad
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Centrally located in Vasundhara Sector 10A, serving car owners across Ghaziabad and Delhi NCR.
                </p>
              </div>

              {/* Contact Information List */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-red-600/10 text-red-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Address
                    </span>
                    <address className="not-italic text-sm font-semibold text-white leading-snug mt-0.5">
                      {GARAGE_INFO.address.full}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-emerald-600/10 text-emerald-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Direct Hotline
                    </span>
                    <a
                      href={GARAGE_INFO.phoneTel}
                      className="text-base font-bold text-white hover:text-red-400 transition-colors mt-0.5 block"
                    >
                      {GARAGE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="w-9 h-9 rounded-lg bg-blue-600/10 text-blue-400 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Operating Hours
                    </span>
                    <span className="text-sm font-bold text-white flex items-center gap-2 mt-0.5">
                      <span>Open 24 Hours (Monday - Sunday)</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800">
              <a
                href={GARAGE_INFO.phoneTel}
                className="py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Now</span>
              </a>

              <a
                href={GARAGE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-950/60"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0f131c] border border-slate-800 shadow-2xl overflow-hidden min-h-[380px] flex flex-col relative group">
            <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between z-10">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>Google Maps View: Vasundhara Sector 10A</span>
              </div>
              <a
                href={GARAGE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
              >
                <span>Full Map</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex-1 w-full h-full relative min-h-[340px] bg-slate-950">
              <iframe
                title="Express Garage Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14006.77259648938!2d77.3718!3d28.6657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf05c6d3df3e5%3A0x1d4ffbc5943896!2sVasundhara%20Sector%2010A%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
