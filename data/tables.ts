import type { CourtTable } from "@/types";

/**
 * Initial table states per branch. The booking page copies this into local
 * state and mutates it there to simulate live availability.
 */
export const tables: CourtTable[] = [
  // Gulshan — 12 tables
  { id: "t-g-1", branchId: "br-gulshan", name: "Arena 1", number: 1, type: "Competition", status: "Available", hourlyRate: 500 },
  { id: "t-g-2", branchId: "br-gulshan", name: "Arena 2", number: 2, type: "Competition", status: "Occupied", hourlyRate: 500 },
  { id: "t-g-3", branchId: "br-gulshan", name: "Arena 3", number: 3, type: "Competition", status: "Available", hourlyRate: 500 },
  { id: "t-g-4", branchId: "br-gulshan", name: "Arena 4", number: 4, type: "Standard", status: "Reserved", hourlyRate: 400 },
  { id: "t-g-5", branchId: "br-gulshan", name: "Arena 5", number: 5, type: "Standard", status: "Available", hourlyRate: 400 },
  { id: "t-g-6", branchId: "br-gulshan", name: "Arena 6", number: 6, type: "Standard", status: "Occupied", hourlyRate: 400 },
  { id: "t-g-7", branchId: "br-gulshan", name: "Arena 7", number: 7, type: "Standard", status: "Available", hourlyRate: 400 },
  { id: "t-g-8", branchId: "br-gulshan", name: "Arena 8", number: 8, type: "Standard", status: "Available", hourlyRate: 400 },
  { id: "t-g-9", branchId: "br-gulshan", name: "Arena 9", number: 9, type: "Training", status: "Occupied", hourlyRate: 350 },
  { id: "t-g-10", branchId: "br-gulshan", name: "Arena 10", number: 10, type: "Training", status: "Available", hourlyRate: 350 },
  { id: "t-g-11", branchId: "br-gulshan", name: "Arena 11", number: 11, type: "Training", status: "Maintenance", hourlyRate: 350 },
  { id: "t-g-12", branchId: "br-gulshan", name: "Robot Lane", number: 12, type: "Training", status: "Available", hourlyRate: 600 },
  // Dhanmondi — 8 tables
  { id: "t-d-1", branchId: "br-dhanmondi", name: "Court 1", number: 1, type: "Competition", status: "Available", hourlyRate: 450 },
  { id: "t-d-2", branchId: "br-dhanmondi", name: "Court 2", number: 2, type: "Competition", status: "Reserved", hourlyRate: 450 },
  { id: "t-d-3", branchId: "br-dhanmondi", name: "Court 3", number: 3, type: "Standard", status: "Occupied", hourlyRate: 380 },
  { id: "t-d-4", branchId: "br-dhanmondi", name: "Court 4", number: 4, type: "Standard", status: "Available", hourlyRate: 380 },
  { id: "t-d-5", branchId: "br-dhanmondi", name: "Court 5", number: 5, type: "Standard", status: "Available", hourlyRate: 380 },
  { id: "t-d-6", branchId: "br-dhanmondi", name: "Court 6", number: 6, type: "Standard", status: "Occupied", hourlyRate: 380 },
  { id: "t-d-7", branchId: "br-dhanmondi", name: "Court 7", number: 7, type: "Training", status: "Available", hourlyRate: 320 },
  { id: "t-d-8", branchId: "br-dhanmondi", name: "Court 8", number: 8, type: "Training", status: "Maintenance", hourlyRate: 320 },
  // Uttara — 10 tables
  { id: "t-u-1", branchId: "br-uttara", name: "Bay 1", number: 1, type: "Competition", status: "Occupied", hourlyRate: 450 },
  { id: "t-u-2", branchId: "br-uttara", name: "Bay 2", number: 2, type: "Competition", status: "Available", hourlyRate: 450 },
  { id: "t-u-3", branchId: "br-uttara", name: "Bay 3", number: 3, type: "Standard", status: "Available", hourlyRate: 380 },
  { id: "t-u-4", branchId: "br-uttara", name: "Bay 4", number: 4, type: "Standard", status: "Reserved", hourlyRate: 380 },
  { id: "t-u-5", branchId: "br-uttara", name: "Bay 5", number: 5, type: "Standard", status: "Available", hourlyRate: 380 },
  { id: "t-u-6", branchId: "br-uttara", name: "Bay 6", number: 6, type: "Standard", status: "Available", hourlyRate: 380 },
  { id: "t-u-7", branchId: "br-uttara", name: "Bay 7", number: 7, type: "Training", status: "Occupied", hourlyRate: 320 },
  { id: "t-u-8", branchId: "br-uttara", name: "Bay 8", number: 8, type: "Training", status: "Available", hourlyRate: 320 },
  { id: "t-u-9", branchId: "br-uttara", name: "Robot Bay A", number: 9, type: "Training", status: "Available", hourlyRate: 550 },
  { id: "t-u-10", branchId: "br-uttara", name: "Robot Bay B", number: 10, type: "Training", status: "Maintenance", hourlyRate: 550 },
];

export const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM",
];

export const bookingRules = [
  {
    title: "Session duration",
    detail: "Book from 1 to 3 hours per session. Extensions on the day are allowed if the next slot is free — ask the front desk before your time ends.",
  },
  {
    title: "Cancellation policy",
    detail: "Free cancellation up to 4 hours before your slot. Later cancellations forfeit 50% of the booking fee; no-shows forfeit the full amount.",
  },
  {
    title: "Late arrival",
    detail: "Your table is held for 15 minutes past the start time. After that the slot may be released to walk-in players, and a ৳100 late fee applies to keep the reservation.",
  },
  {
    title: "Equipment",
    detail: "Rackets and balls are available at the desk free with any booking. Premium carbon rackets rent for ৳150/session. Non-marking indoor shoes required.",
  },
  {
    title: "Peak hours",
    detail: "6:00–10:00 PM on weekdays and all day Friday–Saturday are peak hours. Peak bookings carry a 20% surcharge, already shown in the price.",
  },
];
