import React from "react";
import { Wrench, ShieldCheck, CalendarCheck, Sparkles, Clock, CheckCircle } from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: <Wrench className="w-6 h-6 text-red-500" />,
      title: "Skilled Service",
      description: "Experienced professionals focused on doing the job right with genuine tools and proper diagnostic methods."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: "Honest Approach",
      description: "Clear communication and service recommendations without unnecessary complexity or hidden charges."
    },
    {
      icon: <CalendarCheck className="w-6 h-6 text-blue-400" />,
      title: "Convenient Booking",
      description: "Choose your preferred service, select an available time slot online, and enjoy dedicated bay priority."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: "Quality-Focused Work",
      description: "Every vehicle gets strict attention to detail, using high-grade fluids, filters, and precision checks."
    },
    {
      icon: <Clock className="w-6 h-6 text-purple-400" />,
      title: "Open 24 Hours",
      description: "Customers can reach the garage whenever they need assistance, day or night, for planned work or emergencies."
    }
  ];

  return (
    <section id="why-us" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07090c] relative overflow-hidden">
      {/* Carbon grid background subtle effect */}
      <div className="absolute inset-0 carbon-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Mission */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-bold uppercase tracking-wider">
              <span>Why Express Garage</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
              More Than a Garage. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-400">
                A Better Service Experience.
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              We know your vehicle is an essential part of your daily routine. That’s why we’ve built our garage experience around transparency, skilled workmanship, and respect for your time.
            </p>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2.5 text-white font-bold text-sm">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Our Core Promise to Every Customer</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Direct mechanic consultation, genuine replacement parts, and exact timeline estimates for every service job.
              </p>
            </div>
          </div>

          {/* Right Column: Benefit Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl bg-[#0f131c] border border-slate-800/90 shadow-lg hover:border-slate-700 transition-all group ${
                  index === benefits.length - 1 ? "sm:col-span-2 sm:flex sm:items-center sm:gap-5" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 sm:mb-0 shrink-0 group-hover:scale-105 transition-transform">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-white group-hover:text-red-400 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
