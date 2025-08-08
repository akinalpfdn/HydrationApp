export interface HydrationEntry {
  id: string;
  amount: number; // ml cinsinden
  timestamp: Date;
  note?: string;
}

export interface DailyHydration {
  date: string; // YYYY-MM-DD formatında
  totalAmount: number;
  entries: HydrationEntry[];
  goal: number; // Günlük hedef (ml)
}

export interface HydrationStats {
  todayTotal: number;
  todayGoal: number;
  todayPercentage: number;
  weeklyAverage: number;
  monthlyAverage: number;
}
