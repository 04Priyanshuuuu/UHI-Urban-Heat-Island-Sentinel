import {
  Activity,
  BarChart3,
  FileText,
  Layers3,
  Map,
  Settings,
  SlidersHorizontal
} from "lucide-react";

export const navItems = [
  { label: "Overview", icon: Activity },
  { label: "Heat Maps", icon: Map },
  { label: "Analysis", icon: BarChart3 },
  { label: "Simulations", icon: Layers3 },
  { label: "Optimization", icon: SlidersHorizontal },
  { label: "Reports", icon: FileText },
  { label: "Settings", icon: Settings }
];

export const insightBullets = [
  "High surface temperatures driven by low-albedo roofs and dense pavement.",
  "Downtown, Northview, and Eastwood are priority mitigation zones.",
  "Cool pavements can reduce local surface temperatures by 8-14 C.",
  "Reflective roof retrofits reduce indoor cooling load by 2-4 C.",
  "Recommended: deploy cool roofs across 65% of Downtown blocks."
];

export const strategyData = [
  { name: "Cool Roofs", cooling: 12.4, fill: "#0ea5e9" },
  { name: "Cool Pavements", cooling: 9.8, fill: "#06b6d4" },
  { name: "High Albedo Paint", cooling: 6.3, fill: "#facc15" },
  { name: "Green Roofs", cooling: 7.1, fill: "#22c55e" },
  { name: "Urban Greening", cooling: 5.4, fill: "#16a34a" }
];

export const materials = [
  {
    material: "Conventional Asphalt",
    albedo: 0.08,
    surfaceTemp: 62.3,
    cooling: "-",
    cost: 450,
    durability: "7-10"
  },
  {
    material: "Cool Pavement (Light)",
    albedo: 0.45,
    surfaceTemp: 44.7,
    cooling: 9.8,
    cost: 650,
    durability: "10-15"
  },
  {
    material: "Cool Pavement (Dark)",
    albedo: 0.28,
    surfaceTemp: 50.2,
    cooling: 6.1,
    cost: 600,
    durability: "10-15"
  },
  {
    material: "White Reflective Roof",
    albedo: 0.78,
    surfaceTemp: 38.6,
    cooling: 12.4,
    cost: 500,
    durability: "10-20"
  },
  {
    material: "Green Roof",
    albedo: 0.65,
    surfaceTemp: 35.1,
    cooling: 7.1,
    cost: 1200,
    durability: "15-25"
  }
];

export const neighborhoods = [
  { name: "Downtown", heat: 9.2, population: 31245, priority: 92 },
  { name: "Northview", heat: 8.7, population: 18792, priority: 87 },
  { name: "Eastwood", heat: 8.3, population: 22881, priority: 83 },
  { name: "Riverside", heat: 6.5, population: 16245, priority: 65 },
  { name: "Westhill", heat: 5.8, population: 14105, priority: 58 },
  { name: "Southpark", heat: 5.2, population: 12480, priority: 52 },
  { name: "Lakeside", heat: 4.6, population: 12792, priority: 46 }
];

export function heatColor(value: number) {
  if (value >= 58) return "#dc2626";
  if (value >= 53) return "#f97316";
  if (value >= 48) return "#facc15";
  if (value >= 43) return "#22c55e";
  return "#06b6d4";
}
