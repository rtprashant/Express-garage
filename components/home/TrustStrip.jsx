import React from "react";
import { Star, Clock, Award, ShieldCheck } from "lucide-react";
import { GARAGE_INFO } from "@/data/servicesData";

export default function TrustStrip() {
  const trustPillars = [
    {
      icon: <Star className="w-5 h-5 text-amber-400 fill-amber-400" />,
      title: "4.7 ★ Google Rating",
      subtitle: `${GARAGE_INFO.reviewCount}+ Verified Reviews`,
      accent: "from-amber-500/20 to-transparent"
    },
    {
      icon: <Clock className="w-5 h-5 text-emerald-400" />,
      title: "24/7 Availability",
      subtitle: "Open Every Day & Night",
      accent: "from-emerald-500/20 to-transparent"
    },
    {
      icon: <Award className="w-5 h-5 text-red-400" />,
      title: "Professional Service",
      subtitle: "Skilled Technicians",
      accent: "from-red-500/20 to-transparent"
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-blue-400" />,
      title: "Transparent Pricing",
      subtitle: "Service You Can Trust",
      accent: "from-blue-500/20 to-transparent"
    }
  ];

  return (
    <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {trustPillars.map((item, index) => (
          <div
            key={index}
            className="p-4 sm:p-5 rounded-2xl bg-[#0f131c] border border-slate-800 shadow-xl flex items-center gap-4 transition-transform hover:-translate-y-1 relative overflow-hidden group"
          >
            <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${item.accent}`} />

            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
              {item.icon}
            </div>

            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
