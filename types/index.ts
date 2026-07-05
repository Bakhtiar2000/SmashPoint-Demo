/** Shared domain types for the SmashPoint demo. All data is mock/dummy. */

export type TableStatus = "Available" | "Occupied" | "Reserved" | "Maintenance";
export type AttendanceStatus = "Present" | "Late" | "Absent";
export type StudentStatus = "Active" | "Suspended" | "Left";
export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";
export type PlayStyle = "Offensive" | "Defensive" | "All-round" | "Counter-attack";

export interface Branch {
  id: string;
  slug: string;
  name: string;
  address: string;
  area: string;
  phone: string;
  hours: string;
  tableCount: number;
  capacity: number;
  features: string[];
  /** Position on the stylized illustrated map, percentage coordinates. */
  mapPosition: { x: number; y: number };
}

export interface Coach {
  id: string;
  slug: string;
  name: string;
  title: string;
  experienceYears: number;
  playingLevel: string;
  playStyle: PlayStyle;
  specialty: string;
  certifications: string[];
  achievements: string[];
  bio: string;
  branchId: string;
  batchIds: string[];
  rating: number;
  studentsCoached: number;
  /** Avatar palette + initials for the generated SVG portrait. */
  avatar: AvatarSpec;
  availability: CoachAvailability[];
}

export interface AvatarSpec {
  initials: string;
  /** Background hue of the geometric avatar. */
  tone: "red" | "wood" | "dark" | "cream";
  /** Which abstract pose silhouette variant to draw. */
  pose: 1 | 2 | 3 | 4;
}

export interface CoachAvailability {
  day: string;
  slots: string[];
}

export interface Batch {
  id: string;
  name: string;
  level: SkillLevel;
  schedule: string;
  days: string[];
  time: string;
  coachId: string;
  branchId: string;
  capacity: number;
  enrolled: number;
  monthlyFee: number;
  admissionFee: number;
  description: string;
  highlights: string[];
}

export interface Student {
  id: string;
  name: string;
  level: SkillLevel;
  status: StudentStatus;
  batchId: string;
  joinedOn: string;
  attendanceRate: number;
  avatar: AvatarSpec;
  skills: SkillRating[];
  progress: MonthlyProgress[];
}

export interface SkillRating {
  skill: string;
  score: number; // 0-100
}

export interface MonthlyProgress {
  month: string;
  rating: number;
  attendance: number;
}

export interface CourtTable {
  id: string;
  branchId: string;
  name: string;
  number: number;
  type: "Standard" | "Competition" | "Training";
  status: TableStatus;
  hourlyRate: number;
}

export interface MembershipPlan {
  id: string;
  module: "Academy" | "Indoor Zone";
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  period: string;
  features: string[];
  highlighted?: boolean;
  discountNote?: string;
}

export interface Tournament {
  id: string;
  slug: string;
  name: string;
  status: "Upcoming" | "Registration Open" | "Completed";
  date: string;
  venue: string;
  branchId: string;
  entryFee: number;
  prizePool: number;
  categories: string[];
  description: string;
  format: string;
  registered: number;
  maxPlayers: number;
  schedule: { time: string; event: string }[];
  pastWinners?: { year: string; category: string; winner: string }[];
  bracket?: BracketRound[];
}

export interface BracketRound {
  round: string;
  matches: { p1: string; p2: string; score?: string; winner?: 1 | 2 }[];
}

export interface RankingEntry {
  rank: number;
  player: string;
  points: number;
  wins: number;
  losses: number;
  category: string;
  avatar: AvatarSpec;
}

export interface Booking {
  id: string;
  ref: string;
  tableId: string;
  branchId: string;
  date: string;
  time: string;
  durationHours: number;
  amount: number;
  status: "Confirmed" | "Completed" | "Cancelled";
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "Racket" | "Ball" | "Robot" | "Table" | "Net" | "Flooring" | "Facility";
  count: number;
  condition: "New" | "Good" | "Needs Service";
  description: string;
  icon: "paddle" | "ball" | "robot" | "table" | "net" | "floor" | "ac" | "lights";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: AvatarSpec;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface DashboardNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: "class" | "payment" | "tournament" | "booking" | "loyalty";
  unread?: boolean;
}

export interface PaymentRecord {
  id: string;
  date: string;
  description: string;
  method: "bKash" | "Card" | "Cash" | "Nagad";
  amount: number;
  status: "Paid" | "Due" | "Refunded";
}
