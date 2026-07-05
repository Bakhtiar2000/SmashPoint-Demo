import type { Branch } from "@/types";

export const branches: Branch[] = [
  {
    id: "br-gulshan",
    slug: "gulshan",
    name: "SmashPoint Gulshan",
    address: "House 14, Road 45, Gulshan 2, Dhaka 1212",
    area: "Gulshan",
    phone: "+880 1711-000201",
    hours: "7:00 AM – 11:00 PM",
    tableCount: 12,
    capacity: 80,
    features: ["12 competition tables", "Robot training lane", "Pro shop", "Café lounge", "AC hall"],
    mapPosition: { x: 68, y: 30 },
  },
  {
    id: "br-dhanmondi",
    slug: "dhanmondi",
    name: "SmashPoint Dhanmondi",
    address: "Plot 7A, Road 27, Dhanmondi, Dhaka 1209",
    area: "Dhanmondi",
    phone: "+880 1711-000202",
    hours: "8:00 AM – 10:30 PM",
    tableCount: 8,
    capacity: 55,
    features: ["8 tables", "Academy HQ", "Video analysis room", "Locker rooms", "Sprung wood flooring"],
    mapPosition: { x: 38, y: 58 },
  },
  {
    id: "br-uttara",
    slug: "uttara",
    name: "SmashPoint Uttara",
    address: "Sector 7, Sonargaon Janapath, Uttara, Dhaka 1230",
    area: "Uttara",
    phone: "+880 1711-000203",
    hours: "7:30 AM – 11:00 PM",
    tableCount: 10,
    capacity: 65,
    features: ["10 tables", "Junior development wing", "2 robot machines", "Physio corner", "Free parking"],
    mapPosition: { x: 52, y: 12 },
  },
];

export function getBranch(id: string): Branch {
  return branches.find((b) => b.id === id) ?? branches[0];
}
