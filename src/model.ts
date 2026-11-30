export const societies = [
  {
    name: "Aurora",
    match: 98,
    rate: 18,
    liberty: 98,
    health: 96,
    green: 94,
    motto: "Civil liberties & open governance",
    flag: "✳",
  },
  {
    name: "Nordia",
    match: 94,
    rate: 24,
    liberty: 96,
    health: 99,
    green: 98,
    motto: "Shared welfare & sustainability",
    flag: "✣",
  },
  {
    name: "Liberta",
    match: 91,
    rate: 12,
    liberty: 94,
    health: 88,
    green: 85,
    motto: "Free enterprise & individual choice",
    flag: "✦",
  },
  {
    name: "Solaria",
    match: 64,
    rate: 22,
    liberty: 68,
    health: 87,
    green: 80,
    motto: "Local tradition & public services",
    flag: "☀",
  },
];
export type Society = (typeof societies)[number];
export type Entry = { from: string; to: string; mode: string; reason: string };
export const modes = ["Stay in my current city", "Relocate to the new society"];
export const reasons = ["Political course", "Tax", "Quality of life", "Other"];
export const key = "civitas.history.v1";
export function loadHistory(): Entry[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    let current = "Solaria";
    if (!Array.isArray(data)) return [];
    for (const row of data) {
      if (
        !row ||
        row.from !== current ||
        row.to === current ||
        !societies.some((s) => s.name === row.to) ||
        !modes.includes(row.mode) ||
        !reasons.includes(row.reason)
      )
        return [];
      current = row.to;
    }
    return data;
  } catch {
    return [];
  }
}
export const money = (v: number) =>
  v.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
