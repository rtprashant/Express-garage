"use client";

import React, { useState, useEffect } from "react";
import { Wrench, Phone, Menu, X, Calendar, Clock, ShieldCheck, MapPin } from "lucide-react";
import { GARAGE_INFO } from "@/data/servicesData";

export default function Navbar({ onBookServiceClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    if (onBookServiceClick) {
      onBookServiceClick();
    } else {
      const element = document.getElementById("booking-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#090b0e]/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3"
          : "bg-gradient-to-b from-[#090b0e]/95 via-[#090b0e]/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            onClick={(e) => handleNavClick(e, "hero")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg shadow-red-900/40 group-hover:scale-105 transition-transform">
              <Wrench className="w-5 h-5 text-white transform -rotate-12 group-hover:rotate-0 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
                EXPRESS <span className="text-red-500 font-black">GARAGE</span>
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-widest text-slate-400 -mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                Vasundhara, Ghaziabad • 24/7
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "hero")}
              className="text-sm font-medium text-slate-300 hover:text-white hover:text-red-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, "services")}
              className="text-sm font-medium text-slate-300 hover:text-white hover:text-red-400 transition-colors"
            >
              Services
            </a>
            <a
              href="#why-us"
              onClick={(e) => handleNavClick(e, "why-us")}
              className="text-sm font-medium text-slate-300 hover:text-white hover:text-red-400 transition-colors"
            >
              Why Us
            </a>
            <a
              href="#reviews"
              onClick={(e) => handleNavClick(e, "reviews")}
              className="text-sm font-medium text-slate-300 hover:text-white hover:text-red-400 transition-colors"
            >
              Reviews
            </a>
            <a
              href="#location"
              onClick={(e) => handleNavClick(e, "location")}
              className="text-sm font-medium text-slate-300 hover:text-white hover:text-red-400 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={GARAGE_INFO.phoneTel}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200 hover:border-slate-700 hover:text-white text-xs font-semibold tracking-wide transition-all shadow-sm"
              title="Call Express Garage"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <span>{GARAGE_INFO.phone}</span>
            </a>

            <button
              onClick={handleBookClick}
              id="nav-book-service-btn"
              className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-950/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="flex items-center gap-2 relative z-10">
                <Calendar className="w-3.5 h-3.5" />
                Book a Service
              </span>
            </button>
          </div>

          {/* Mobile Actions: Phone Icon + Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={GARAGE_INFO.phoneTel}
              aria-label="Call Express Garage"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 hover:bg-slate-800 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              id="mobile-menu-btn"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bg-[#0c0f15]/98 border-b border-slate-800/90 backdrop-blur-xl p-5 shadow-2xl transition-all">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Open 24 Hours • Vasundhara Sec-10A</span>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">
                LIVE
              </span>
            </div>

            <nav className="flex flex-col gap-2">
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, "hero")}
                className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800/60 hover:text-red-400 transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                onClick={(e) => handleNavClick(e, "services")}
                className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800/60 hover:text-red-400 transition-colors"
              >
                Services
              </a>
              <a
                href="#why-us"
                onClick={(e) => handleNavClick(e, "why-us")}
                className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800/60 hover:text-red-400 transition-colors"
              >
                Why Us
              </a>
              <a
                href="#reviews"
                onClick={(e) => handleNavClick(e, "reviews")}
                className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800/60 hover:text-red-400 transition-colors"
              >
                Customer Reviews
              </a>
              <a
                href="#location"
                onClick={(e) => handleNavClick(e, "location")}
                className="px-4 py-3 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800/60 hover:text-red-400 transition-colors"
              >
                Location & Contact
              </a>
            </nav>

            <div className="pt-2 border-t border-slate-800 flex flex-col gap-3">
              <button
                onClick={handleBookClick}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-950/60"
              >
                <Calendar className="w-4 h-4" />
                Book a Service
              </button>

              <a
                href={GARAGE_INFO.phoneTel}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                Call 095820 08080
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
