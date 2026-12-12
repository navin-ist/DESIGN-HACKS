export const TOTAL_PRIZE_POOL = "₹3,00,000";

export interface PodiumPrize {
  rank: string;
  amount: string;
  accent: "gold" | "silver" | "bronze";
}

export interface DomainChampionPrize {
  track: string;
  award: string;
  amount: string;
}

export const PODIUM_PRIZES: readonly PodiumPrize[] = [
  { rank: "Overall Champion", amount: "₹90,000", accent: "gold" },
  { rank: "Overall Runner-up", amount: "₹65,000", accent: "silver" },
  { rank: "Overall Second Runner-up", amount: "₹40,000", accent: "bronze" },
] as const;

export const DOMAIN_CHAMPION_PRIZES: readonly DomainChampionPrize[] = [
  { track: "Mechanical", award: "Mechanical Champion", amount: "₹25,000" },
  { track: "Civil", award: "Civil Champion", amount: "₹25,000" },
  { track: "EEE", award: "EEE Champion", amount: "₹25,000" },
  { track: "ECE", award: "ECE Champion", amount: "₹25,000" },
] as const;

export const QUIZ_PRIZE = {
  eyebrow: "SPECIAL CHALLENGE",
  title: "Quiz Challenge Winner",
  amount: "₹5,000",
} as const;
