/**
 * ==============================================================================
 * EXPRESS GARAGE - BOOKING SERVICE LAYER
 * ==============================================================================
 * 
 * ARCHITECTURE NOTICE FOR FUTURE BACKEND INTEGRATION:
 * ------------------------------------------------------------------------------
 * This module encapsulates all booking and slot availability business logic.
 * Currently, it uses browser `localStorage` and realistic asynchronous simulation
 * to provide a fully functioning, state-persistent frontend demo.
 * 
 * WHEN CONNECTING THE NODE.JS + EXPRESS + POSTGRESQL BACKEND:
 * 1. Replace the localStorage operations below with standard REST API calls:
 *    - getAvailableSlots(date) -> GET /api/v1/availability?date=${date}
 *    - createBooking(payload)   -> POST /api/v1/bookings
 *    - getBookings()            -> GET /api/v1/bookings
 *    - cancelBooking(id)        -> DELETE /api/v1/bookings/${id}
 * 
 * 2. In PostgreSQL, enforce transactional slot uniqueness via database constraints:
 *    CREATE UNIQUE INDEX idx_slot_unique ON bookings (booking_date, booking_time) WHERE status != 'CANCELLED';
 *    This prevents race conditions and simultaneous concurrent bookings across multiple users.
 * ==============================================================================
 */

import { TIME_SLOTS } from "@/data/servicesData";

const STORAGE_KEY = "express_garage_bookings_v1";

/**
 * Helper to safely access localStorage in Next.js (SSR safe)
 */
function getStorageBookings() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed an initial demo booking so the user sees real booked slot state on day 1
      const initialSeed = [
        {
          id: "EG-DEMO-101",
          slotKey: `${getTodayIsoString()}_02:00 PM`,
          serviceId: "car-service",
          serviceName: "Car Servicing",
          date: getTodayIsoString(),
          time: "02:00 PM",
          customerName: "Rahul Sharma",
          phone: "9876543210",
          carModel: "Hyundai Creta 2022",
          notes: "Routine 20k km service check",
          createdAt: new Date().toISOString(),
          status: "CONFIRMED"
        }
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSeed));
      return initialSeed;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to read bookings from localStorage:", error);
    return [];
  }
}

function saveStorageBookings(bookings) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch (error) {
    console.error("Failed to save bookings to localStorage:", error);
  }
}

/**
 * Generate slot key for unique collision checking: YYYY-MM-DD_HH:MM AM/PM
 */
export function generateSlotKey(dateStr, timeStr) {
  return `${dateStr}_${timeStr}`;
}

export function getTodayIsoString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Fetches available and booked time slots for a specified date string (YYYY-MM-DD)
 * @param {string} dateStr - Target date in YYYY-MM-DD format
 * @returns {Promise<Array<{ time: string, isBooked: boolean, slotKey: string, booking?: object }>>}
 */
export async function getAvailableSlots(dateStr) {
  // Simulate network latency (50ms) for realistic async behavior
  await new Promise((resolve) => setTimeout(resolve, 50));

  const allBookings = getStorageBookings();
  const activeBookingsOnDate = allBookings.filter(
    (b) => b.date === dateStr && b.status !== "CANCELLED"
  );

  const bookedMap = new Map();
  activeBookingsOnDate.forEach((b) => {
    bookedMap.set(b.time, b);
  });

  return TIME_SLOTS.map((time) => {
    const slotKey = generateSlotKey(dateStr, time);
    const existing = bookedMap.get(time);
    return {
      time,
      slotKey,
      isBooked: Boolean(existing),
      booking: existing || null
    };
  });
}

/**
 * Creates a new booking.
 * Throws an error if the selected slot is already booked (collision prevention).
 * 
 * @param {Object} bookingData
 * @param {string} bookingData.serviceId
 * @param {string} bookingData.serviceName
 * @param {string} bookingData.date - YYYY-MM-DD
 * @param {string} bookingData.time - e.g. "10:00 AM"
 * @param {string} bookingData.customerName
 * @param {string} bookingData.phone
 * @param {string} bookingData.carModel
 * @param {string} [bookingData.notes]
 * @returns {Promise<Object>} Created booking record
 */
export async function createBooking(bookingData) {
  // Simulate realistic network delay
  await new Promise((resolve) => setTimeout(resolve, 200));

  const { serviceId, serviceName, date, time, customerName, phone, carModel, notes } = bookingData;

  if (!serviceId || !date || !time || !customerName || !phone || !carModel) {
    throw new Error("Please complete all required fields before booking.");
  }

  const slotKey = generateSlotKey(date, time);
  const allBookings = getStorageBookings();

  // Collision Check: Verify if slot is already occupied
  const isAlreadyBooked = allBookings.some(
    (b) => b.slotKey === slotKey && b.status !== "CANCELLED"
  );

  if (isAlreadyBooked) {
    // IMPORTANT: Exact error message per requirement
    throw new Error("This time slot has already been booked. Please choose another time.");
  }

  const newBooking = {
    id: `EG-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
    slotKey,
    serviceId,
    serviceName,
    date,
    time,
    customerName: customerName.trim(),
    phone: phone.trim(),
    carModel: carModel.trim(),
    notes: (notes || "").trim(),
    createdAt: new Date().toISOString(),
    status: "CONFIRMED"
  };

  allBookings.push(newBooking);
  saveStorageBookings(allBookings);

  return newBooking;
}

/**
 * Retrieves all bookings stored locally
 * @returns {Promise<Array>}
 */
export async function getBookings() {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return getStorageBookings();
}

/**
 * Cancels a booking by ID
 * @param {string} bookingId
 */
export async function cancelBooking(bookingId) {
  await new Promise((resolve) => setTimeout(resolve, 50));
  const allBookings = getStorageBookings();
  const updated = allBookings.map((b) =>
    b.id === bookingId ? { ...b, status: "CANCELLED" } : b
  );
  saveStorageBookings(updated);
  return { success: true };
}

/**
 * Utility helper to reset or seed demo bookings
 */
export function resetDemoBookings() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  return getStorageBookings();
}
