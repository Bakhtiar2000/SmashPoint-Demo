import type {
  Booking,
  DashboardNotification,
  FAQ,
  InventoryItem,
  PaymentRecord,
  Student,
  Testimonial,
} from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "ts-1",
    name: "Imran Kabir",
    role: "Parent — Mini Smashers, Gulshan",
    quote:
      "My son went from never holding a racket to winning a medal at Junior Masters in eight months. The coaches send progress videos every month — it feels like a proper sports academy, not a hobby class.",
    rating: 5,
    avatar: { initials: "IK", tone: "red", pose: 2 },
  },
  {
    id: "ts-2",
    name: "Farhana Akter",
    role: "Advanced squad member",
    quote:
      "Match Forge is the closest thing to a national camp you'll find in Dhaka. Video analysis, tactical plans, real sparring partners. My ranking points doubled in one season.",
    rating: 5,
    avatar: { initials: "FA", tone: "wood", pose: 3 },
  },
  {
    id: "ts-3",
    name: "Tanjim Rahman",
    role: "Monthly Unlimited member",
    quote:
      "I book a table on my phone on the way from the office and it's ready when I arrive. The live availability grid is genuinely accurate — no more calling the front desk.",
    rating: 5,
    avatar: { initials: "TR", tone: "dark", pose: 1 },
  },
  {
    id: "ts-4",
    name: "Nusrat Jahan",
    role: "After Hours batch",
    quote:
      "As a complete beginner I was nervous, but Coach Hasan's adult batch is full of people exactly like me. Two months in, I can rally thirty shots and I've stopped losing to my little brother.",
    rating: 4,
    avatar: { initials: "NJ", tone: "cream", pose: 4 },
  },
  {
    id: "ts-5",
    name: "Shafin Ahmed",
    role: "Captain, BrainStation 23 TT team",
    quote:
      "The Corporate League is the best team event our office does all year. Professional umpires, live scores on the big screen, and the awards night is legendary.",
    rating: 5,
    avatar: { initials: "SA", tone: "red", pose: 1 },
  },
  {
    id: "ts-6",
    name: "Mehnaz Chowdhury",
    role: "VIP member, Gulshan",
    quote:
      "The reserved VIP window means my table is always waiting at 7 AM. Locker, laundry, robot lane — it's a proper club. Worth every taka.",
    rating: 5,
    avatar: { initials: "MC", tone: "wood", pose: 2 },
  },
];

export const inventory: InventoryItem[] = [
  {
    id: "inv-1",
    name: "Butterfly-grade competition tables",
    category: "Table",
    count: 30,
    condition: "Good",
    description: "ITTF-approved 25mm tops across all three branches, resurfaced every season.",
    icon: "table",
  },
  {
    id: "inv-2",
    name: "Training robots",
    category: "Robot",
    count: 4,
    condition: "New",
    description: "Programmable spin & placement robots with 100+ drill presets, bookable by the hour.",
    icon: "robot",
  },
  {
    id: "inv-3",
    name: "Pro carbon rackets",
    category: "Racket",
    count: 60,
    condition: "Good",
    description: "Loaner fleet from starter flat bats to carbon blades with tournament rubbers.",
    icon: "paddle",
  },
  {
    id: "inv-4",
    name: "3-star competition balls",
    category: "Ball",
    count: 1200,
    condition: "New",
    description: "ABS 40+ tournament balls, replaced monthly. Training balls in every hall bucket.",
    icon: "ball",
  },
  {
    id: "inv-5",
    name: "Tournament nets & barriers",
    category: "Net",
    count: 45,
    condition: "Good",
    description: "ITTF-spec net sets plus full court barrier systems for event days.",
    icon: "net",
  },
  {
    id: "inv-6",
    name: "Sprung wooden flooring",
    category: "Flooring",
    count: 3,
    condition: "Good",
    description: "Joint-friendly sprung wood floors with anti-slip matting in every hall.",
    icon: "floor",
  },
  {
    id: "inv-7",
    name: "Climate control",
    category: "Facility",
    count: 18,
    condition: "Good",
    description: "Draft-free AC units keep every hall at a ball-friendly 24°C year round.",
    icon: "ac",
  },
  {
    id: "inv-8",
    name: "Anti-glare LED lighting",
    category: "Facility",
    count: 96,
    condition: "New",
    description: "1000-lux shadow-free lighting rigs, tuned to tournament broadcast standards.",
    icon: "lights",
  },
];

export const faqs: FAQ[] = [
  {
    question: "I've never played before. Can I still join the academy?",
    answer:
      "Absolutely. Every new student starts with a free 20-minute assessment, after which we place you in a Foundation batch that matches your age and pace. Loaner rackets are free for your first month.",
  },
  {
    question: "How does table booking work?",
    answer:
      "Pick a branch, date, time and duration on the booking page, then choose any green (available) table from the live grid. You'll get a booking reference instantly. Pay at the desk or through bKash when you arrive.",
  },
  {
    question: "What should I bring to my first session?",
    answer:
      "Just sportswear and non-marking indoor shoes. We provide rackets and balls. If you have your own racket, bring it and a coach will check the rubbers.",
  },
  {
    question: "Do you offer trials before committing to a membership?",
    answer:
      "Yes — your first academy class is free, and Indoor Zone first-timers get 30 minutes free with any paid hour. No card required for either.",
  },
  {
    question: "Can I freeze or transfer my membership?",
    answer:
      "Memberships can be frozen up to 30 days per year for travel or exams. Transfers between branches are free and instant — your plan works at all three locations.",
  },
  {
    question: "How do tournament registrations work?",
    answer:
      "Open the tournament page, hit register, and pay the entry fee at any branch desk within 72 hours to confirm your spot. Members get 48-hour early access to every draw.",
  },
  {
    question: "Is there parking?",
    answer:
      "Uttara has free on-site parking. Gulshan and Dhanmondi have valet arrangements after 5 PM — the front desk can validate your ticket.",
  },
];

export const demoStudent: Student = {
  id: "st-demo",
  name: "Sadman Sakib",
  level: "Intermediate",
  status: "Active",
  batchId: "ba-int-1",
  joinedOn: "March 2024",
  attendanceRate: 92,
  avatar: { initials: "SS", tone: "red", pose: 1 },
  skills: [
    { skill: "Forehand drive", score: 82 },
    { skill: "Backhand loop", score: 68 },
    { skill: "Serve variety", score: 74 },
    { skill: "Footwork", score: 79 },
    { skill: "Receive", score: 63 },
    { skill: "Match tactics", score: 71 },
  ],
  progress: [
    { month: "Jan", rating: 1420, attendance: 88 },
    { month: "Feb", rating: 1480, attendance: 92 },
    { month: "Mar", rating: 1465, attendance: 85 },
    { month: "Apr", rating: 1560, attendance: 96 },
    { month: "May", rating: 1640, attendance: 94 },
    { month: "Jun", rating: 1725, attendance: 92 },
  ],
};

export const demoBookings: Booking[] = [
  { id: "bk-1", ref: "SP-K4T7NQ", tableId: "t-g-3", branchId: "br-gulshan", date: "Jul 8, 2026", time: "7:00 PM", durationHours: 2, amount: 1000, status: "Confirmed" },
  { id: "bk-2", ref: "SP-M2XW9A", tableId: "t-d-4", branchId: "br-dhanmondi", date: "Jun 28, 2026", time: "6:00 PM", durationHours: 1, amount: 380, status: "Completed" },
  { id: "bk-3", ref: "SP-Q8RB3F", tableId: "t-g-12", branchId: "br-gulshan", date: "Jun 21, 2026", time: "10:00 AM", durationHours: 1, amount: 600, status: "Completed" },
  { id: "bk-4", ref: "SP-Z5HJ2D", tableId: "t-u-2", branchId: "br-uttara", date: "Jun 14, 2026", time: "8:00 PM", durationHours: 2, amount: 900, status: "Cancelled" },
];

export const demoPayments: PaymentRecord[] = [
  { id: "pm-1", date: "Jul 1, 2026", description: "Spin Lab — monthly fee", method: "bKash", amount: 5000, status: "Paid" },
  { id: "pm-2", date: "Jun 20, 2026", description: "Table booking SP-Q8RB3F", method: "Cash", amount: 600, status: "Paid" },
  { id: "pm-3", date: "Jun 1, 2026", description: "Spin Lab — monthly fee", method: "bKash", amount: 5000, status: "Paid" },
  { id: "pm-4", date: "May 18, 2026", description: "SmashPoint Open early-bird entry", method: "Card", amount: 1200, status: "Paid" },
  { id: "pm-5", date: "May 1, 2026", description: "Spin Lab — monthly fee", method: "Nagad", amount: 5000, status: "Paid" },
  { id: "pm-6", date: "Aug 1, 2026", description: "Spin Lab — monthly fee", method: "bKash", amount: 5000, status: "Due" },
];

export const demoNotifications: DashboardNotification[] = [
  { id: "nt-1", title: "Class rescheduled", body: "Thursday's Spin Lab moves to 6:30 PM this week (court resurfacing).", time: "2h ago", type: "class", unread: true },
  { id: "nt-2", title: "Booking confirmed", body: "Arena 3 at Gulshan is locked in for Jul 8, 7:00 PM (2 hrs).", time: "1d ago", type: "booking", unread: true },
  { id: "nt-3", title: "You earned 120 loyalty points", body: "June activity bonus applied. You're 380 points from Silver.", time: "3d ago", type: "loyalty" },
  { id: "nt-4", title: "SmashPoint Open draw published", body: "You're in Group D. First match Aug 14, 10:40 AM, Table 2.", time: "5d ago", type: "tournament" },
  { id: "nt-5", title: "Payment reminder", body: "August academy fee (৳5,000) is due by Aug 5.", time: "6d ago", type: "payment" },
];

export const stats = {
  studentsTrained: 1450,
  branches: 3,
  coaches: 6,
  tournamentsHosted: 42,
  tablesAvailable: 30,
  satisfactionRate: 97,
};
