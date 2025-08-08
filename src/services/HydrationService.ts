import AsyncStorage from '@react-native-async-storage/async-storage';
import { HydrationEntry, DailyHydration, HydrationStats } from '../models/HydrationEntry';
import { getTodayString, getWeekStart, getMonthStart, isToday, formatDate } from '../utils/dateUtils';

const STORAGE_KEY = 'hydration_data';
const GOAL_KEY = 'daily_goal';

export class HydrationService {
  private static instance: HydrationService;
  private defaultGoal = 2000; // 2 litre varsayılan hedef

  private constructor() {}

  public static getInstance(): HydrationService {
    if (!HydrationService.instance) {
      HydrationService.instance = new HydrationService();
    }
    return HydrationService.instance;
  }

  // Günlük hedefi getir
  async getDailyGoal(): Promise<number> {
    try {
      const goal = await AsyncStorage.getItem(GOAL_KEY);
      return goal ? parseInt(goal) : this.defaultGoal;
    } catch (error) {
      console.error('Hedef getirilemedi:', error);
      return this.defaultGoal;
    }
  }

  // Günlük hedefi güncelle
  async setDailyGoal(goal: number): Promise<void> {
    try {
      await AsyncStorage.setItem(GOAL_KEY, goal.toString());
    } catch (error) {
      console.error('Hedef kaydedilemedi:', error);
    }
  }

  // Tüm verileri getir
  private async getAllData(): Promise<Record<string, DailyHydration>> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Veriler getirilemedi:', error);
      return {};
    }
  }

  // Verileri kaydet
  private async saveAllData(data: Record<string, DailyHydration>): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Veriler kaydedilemedi:', error);
    }
  }

  // Bugünkü verileri getir
  async getTodayData(): Promise<DailyHydration> {
    const today = getTodayString();
    const allData = await this.getAllData();
    const goal = await this.getDailyGoal();

    if (!allData[today]) {
      allData[today] = {
        date: today,
        totalAmount: 0,
        entries: [],
        goal
      };
    }

    return allData[today];
  }

  // Su tüketimi ekle
  async addHydrationEntry(amount: number, note?: string): Promise<void> {
    const today = getTodayString();
    const allData = await this.getAllData();
    const goal = await this.getDailyGoal();

    if (!allData[today]) {
      allData[today] = {
        date: today,
        totalAmount: 0,
        entries: [],
        goal
      };
    }

    const newEntry: HydrationEntry = {
      id: Date.now().toString(),
      amount,
      timestamp: new Date(),
      note
    };

    allData[today].entries.push(newEntry);
    allData[today].totalAmount += amount;

    await this.saveAllData(allData);
  }

  // Girişi sil
  async deleteEntry(entryId: string): Promise<void> {
    const today = getTodayString();
    const allData = await this.getAllData();

    if (allData[today]) {
      const entryIndex = allData[today].entries.findIndex(entry => entry.id === entryId);
      if (entryIndex !== -1) {
        const deletedAmount = allData[today].entries[entryIndex].amount;
        allData[today].entries.splice(entryIndex, 1);
        allData[today].totalAmount -= deletedAmount;
        await this.saveAllData(allData);
      }
    }
  }

  // İstatistikleri hesapla
  async getStats(): Promise<HydrationStats> {
    const allData = await this.getAllData();
    const today = getTodayString();
    const todayData = allData[today] || { totalAmount: 0, goal: await this.getDailyGoal() };

    // Haftalık ortalama
    const weekStart = getWeekStart(new Date());
    const weekData = Object.values(allData).filter(data => {
      const dataDate = new Date(data.date);
      return dataDate >= weekStart;
    });
    const weeklyTotal = weekData.reduce((sum, data) => sum + data.totalAmount, 0);
    const weeklyAverage = weekData.length > 0 ? weeklyTotal / weekData.length : 0;

    // Aylık ortalama
    const monthStart = getMonthStart(new Date());
    const monthData = Object.values(allData).filter(data => {
      const dataDate = new Date(data.date);
      return dataDate >= monthStart;
    });
    const monthlyTotal = monthData.reduce((sum, data) => sum + data.totalAmount, 0);
    const monthlyAverage = monthData.length > 0 ? monthlyTotal / monthData.length : 0;

    return {
      todayTotal: todayData.totalAmount,
      todayGoal: todayData.goal,
      todayPercentage: todayData.goal > 0 ? (todayData.totalAmount / todayData.goal) * 100 : 0,
      weeklyAverage,
      monthlyAverage
    };
  }

  // Son 7 günün verilerini getir
  async getWeeklyData(): Promise<DailyHydration[]> {
    const allData = await this.getAllData();
    const weekStart = getWeekStart(new Date());
    const weekData: DailyHydration[] = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + i);
      const dateString = formatDate(date);
      
      if (allData[dateString]) {
        weekData.push(allData[dateString]);
      } else {
        weekData.push({
          date: dateString,
          totalAmount: 0,
          entries: [],
          goal: await this.getDailyGoal()
        });
      }
    }

    return weekData;
  }
}
