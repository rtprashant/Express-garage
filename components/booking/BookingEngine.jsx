"use client";

import React, { useState, useEffect, useCallback } from "react";
import ServiceSelector from "./ServiceSelector";
import DatePicker from "./DatePicker";
import TimeSlotGrid from "./TimeSlotGrid";
import BookingForm from "./BookingForm";
import BookingReceipt from "./BookingReceipt";
import BookingManagerModal from "./BookingManagerModal";
import Toast from "@/components/ui/Toast";
import { SERVICES } from "@/data/servicesData";
import {
  getAvailableSlots,
  createBooking,
  getTodayIsoString
} from "@/services/bookingService";
import { Calendar, CheckCircle2, Shield, Settings2, Info } from "lucide-react";

export default function BookingEngine({ initialServiceId = null }) {
  const [selectedServiceId, setSelectedServiceId] = useState(
    initialServiceId || "car-service"
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    carModel: "",
    notes: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [toast, setToast] = useState(null);
  const [managerOpen, setManagerOpen] = useState(false);

  // Initialize with today's date
  useEffect(() => {
    const today = getTodayIsoString();
    setSelectedDate(today);
  }, []);

  // Update selectedServiceId if prop changes
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  // Load slot availability whenever selectedDate changes
  const loadSlots = useCallback(async (date) => {
    if (!date) return;
    setLoadingSlots(true);
    try {
      const data = await getAvailableSlots(date);
      setSlots(data);
      // If currently selected time was booked on this date, clear selection
      setSelectedTime((prevTime) => {
        const slot = data.find((s) => s.time === prevTime);
        if (slot && slot.isBooked) return "";
        return prevTime;
      });
    } catch (err) {
      console.error("Error loading slots:", err);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate) {
      loadSlots(selectedDate);
    }
  }, [selectedDate, loadSlots]);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.customerName.trim()) {
      errors.customerName = "Please enter your full name.";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Please enter your phone number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim().replace(/\D/g, ""))) {
      errors.phone = "Please enter a valid 10-digit Indian phone number.";
    }
    if (!formData.carModel.trim()) {
      errors.carModel = "Please enter your vehicle make and model.";
    }
    if (!selectedTime) {
      showToast("Please select a time slot to continue.", "error");
      errors.time = "Time slot required";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!validateForm()) return;

    const selectedService = SERVICES.find((s) => s.id === selectedServiceId);

    setIsSubmitting(true);
    try {
      const bookingPayload = {
        serviceId: selectedServiceId,
        serviceName: selectedService ? selectedService.title : "Car Service",
        date: selectedDate,
        time: selectedTime,
        customerName: formData.customerName,
        phone: formData.phone,
        carModel: formData.carModel,
        notes: formData.notes
      };

      const bookingRecord = await createBooking(bookingPayload);
      setConfirmedBooking(bookingRecord);
      showToast("Booking confirmed successfully!", "success");

      // Refresh slot list to lock the newly booked slot
      await loadSlots(selectedDate);
    } catch (err) {
      showToast(err.message || "Failed to confirm booking. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setConfirmedBooking(null);
    setSelectedTime("");
    setFormData({
      customerName: "",
      phone: "",
      carModel: "",
      notes: ""
    });
    setFormErrors({});
    loadSlots(selectedDate);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Toast notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Demo slot inspector modal */}
      <BookingManagerModal
        isOpen={managerOpen}
        onClose={() => setManagerOpen(false)}
        onDataChanged={() => loadSlots(selectedDate)}
      />

      <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-[#0e1219] border border-slate-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* Subtle decorative accent */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider">
                Instant Reservation
              </span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Availability
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Book Your Service
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Select your service, choose a date & time slot, and bring your car to Express Garage.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setManagerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
              title="Inspect or reset demo booked slots"
            >
              <Settings2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Demo State Manager</span>
            </button>
          </div>
        </div>

        {/* Dynamic Booking Body: Form vs Confirmation Receipt */}
        <div className="pt-8">
          {confirmedBooking ? (
            <BookingReceipt
              booking={confirmedBooking}
              onBookAnother={handleBookAnother}
            />
          ) : (
            <div className="space-y-8">
              {/* Step 1: Service */}
              <ServiceSelector
                selectedServiceId={selectedServiceId}
                onSelectService={(id) => setSelectedServiceId(id)}
              />

              {/* Step 2: Date */}
              <DatePicker
                selectedDate={selectedDate}
                onSelectDate={(date) => {
                  setSelectedDate(date);
                  setSelectedTime(""); // reset slot selection on date switch
                }}
              />

              {/* Step 3: Time Slot */}
              <TimeSlotGrid
                slots={slots}
                selectedTime={selectedTime}
                onSelectTime={(time) => setSelectedTime(time)}
                isLoading={loadingSlots}
              />

              {/* Step 4: Customer Details Form */}
              <div className="pt-4 border-t border-slate-800/80">
                <BookingForm
                  formData={formData}
                  onChange={handleInputChange}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                  errors={formErrors}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
