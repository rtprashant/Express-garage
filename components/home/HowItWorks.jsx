import React from "react";
import { Wrench, Calendar, Car, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: <Wrench className="w-6 h-6 text-red-500" />,
      title: "Choose Your Service",
      description: "Tell us what your car needs — from periodic lube servicing to clutch or AC maintenance."
    },
    {
      num: "02",
      icon: <Calendar className="w-6 h-6 text-amber-400" />,
      title: "Pick Your Time",
      description: "Choose a convenient date and guaranteed available time slot with real-time reservation."
    },
    {
      num: "03",
      icon: <Car className="w-6 h-6 text-emerald-400" />,
      title: "Bring Your Car",
      description: "Visit Express Garage in Vasundhara at your scheduled time. Our team is ready immediately."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-red-500">
            Hassle-Free Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-400 text-sm">
            Getting your car serviced shouldn’t be stressful. We’ve streamlined the whole journey into three quick steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-[#0f131c] border border-slate-800/90 shadow-xl relative overflow-hidden flex flex-col justify-between group hover:border-slate-700 transition-all"
            >
              {/* Giant Watermark Step Number */}
              <div className="absolute top-3 right-4 text-6xl font-black text-slate-800/30 select-none group-hover:text-red-500/10 transition-colors">
                {step.num}
              </div>

              <div>
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-inner">
                  {step.icon}
                </div>

                <div className="text-xs font-bold text-red-500 tracking-widest uppercase mb-1">
                  Step {step.num}
                </div>

                <h3 className="text-xl font-extrabold text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center text-xs font-semibold text-slate-400 group-hover:text-white transition-colors">
                <span>{index === 2 ? "Ready to roll" : "Next step"}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
