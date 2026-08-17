"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import HeroSection from "@/components/home/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import ReviewsSection from "@/components/home/ReviewsSection";
import LocationSection from "@/components/home/LocationSection";
import BookingEngine from "@/components/booking/BookingEngine";

export default function HomePage() {
  const [activeBookingService, setActiveBookingService] = useState("car-service");

  const scrollToBooking = (serviceId = null) => {
    if (serviceId) {
      setActiveBookingService(serviceId);
    }
    const element = document.getElementById("booking-section");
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

  return (
    <div className="flex flex-col min-h-screen bg-[#090b0e] text-white selection:bg-red-600 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar onBookServiceClick={() => scrollToBooking()} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection onBookClick={() => scrollToBooking()} />

        {/* 2. Trust & Social Proof Strip */}
        <TrustStrip />

        {/* 3. Services Showcase */}
        <ServicesSection
          onSelectServiceToBook={(serviceId) => scrollToBooking(serviceId)}
        />

        {/* 4. Interactive Booking Engine (Core Feature) */}
        <section id="booking-section" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-transparent via-[#0b0e14] to-transparent">
          <BookingEngine initialServiceId={activeBookingService} />
        </section>

        {/* 5. Why Choose Express Garage */}
        <WhyChooseUs />

        {/* 6. How It Works 3-Step Flow */}
        <HowItWorks />

        {/* 7. Customer Reviews & Google Rating Proof */}
        <ReviewsSection />

        {/* 8. Location, Directions & Working Hours */}
        <LocationSection />
      </main>

      {/* Comprehensive Footer */}
      <Footer />

      {/* Mobile Sticky Action Bar */}
      <MobileActionBar onBookClick={() => scrollToBooking()} />
    </div>
  );
}
