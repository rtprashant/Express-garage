import { getAvailableSlots, createBooking, getBookings, cancelBooking, resetDemoBookings, generateSlotKey } from "../services/bookingService.js";

// Mock localStorage for Node environment
class LocalStorageMock {
  constructor() {
    this.store = {};
  }
  clear() {
    this.store = {};
  }
  getItem(key) {
    return this.store[key] || null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
}

global.window = {};
global.localStorage = new LocalStorageMock();

async function runTests() {
  console.log("=== RUNNING BOOKING SERVICE TEST SUITE ===");

  const testDate = "2026-08-18";
  const testTime = "10:00 AM";

  // Test 1: Fetch initial availability
  const initialSlots = await getAvailableSlots(testDate);
  console.log("✓ Initial slots count:", initialSlots.length);
  const targetSlot = initialSlots.find(s => s.time === testTime);
  console.log("✓ Target slot initial status:", targetSlot ? (targetSlot.isBooked ? "BOOKED" : "AVAILABLE") : "NOT FOUND");

  // Test 2: Create a new booking
  const bookingData = {
    serviceId: "clutch-general-repairs",
    serviceName: "Clutch & General Repairs",
    date: testDate,
    time: testTime,
    customerName: "Amit Verma",
    phone: "9876543210",
    carModel: "Honda City 2021",
    notes: "Clutch pedal hard"
  };

  const created = await createBooking(bookingData);
  console.log("✓ Created booking ID:", created.id);
  console.log("✓ Created booking slot key:", created.slotKey);

  // Test 3: Check slots again - slot must now be isBooked === true
  const updatedSlots = await getAvailableSlots(testDate);
  const updatedTargetSlot = updatedSlots.find(s => s.time === testTime);
  if (!updatedTargetSlot || !updatedTargetSlot.isBooked) {
    throw new Error("FAIL: Slot was expected to be booked!");
  }
  console.log("✓ Slot is now properly marked as BOOKED");

  // Test 4: Collision Prevention - try booking the exact same date and time slot
  try {
    await createBooking({
      serviceId: "car-service",
      serviceName: "Car Servicing",
      date: testDate,
      time: testTime,
      customerName: "Another Person",
      phone: "9988776655",
      carModel: "Hyundai Creta"
    });
    throw new Error("FAIL: Collision prevention failed! Duplicate slot was allowed.");
  } catch (err) {
    console.log("✓ Collision safeguard triggered successfully:", err.message);
    if (err.message !== "This time slot has already been booked. Please choose another time.") {
      throw new Error(`Unexpected error message: ${err.message}`);
    }
  }

  // Test 5: Verify booking list
  const allBookings = await getBookings();
  console.log("✓ Total stored bookings in localStorage:", allBookings.length);

  // Test 6: Cancel booking and verify slot releases
  await cancelBooking(created.id);
  const afterCancelSlots = await getAvailableSlots(testDate);
  const afterCancelTargetSlot = afterCancelSlots.find(s => s.time === testTime);
  if (afterCancelTargetSlot.isBooked) {
    throw new Error("FAIL: Slot should have been released after cancellation!");
  }
  console.log("✓ Slot was released successfully after cancellation");

  console.log("=== ALL 6 TESTS PASSED WITH 100% SUCCESS ===");
}

runTests().catch(err => {
  console.error("Test Error:", err);
  process.exit(1);
});
