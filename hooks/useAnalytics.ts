import type { Habit } from './useHabits';

export interface WeeklyData {
  week: string;
  completions: number;
  percentage: number;
}

export interface MonthlyData {
  month: string;
  completions: number;
  percentage: number;
}

export interface HabitInsight {
  habitName: string;
  streak: number;
  completionRate: number;
  trend: 'up' | 'down' | 'stable';
  bestDay: string;
  averageCompletion: number;
}

export const useAnalytics = () => {
  const getWeeklyStats = (habit: Habit): WeeklyData[] => {
    const weeks: WeeklyData[] = [];
    const today = new Date();

    for (let i = 11; i >= 0; i--) {
      const weekStart = new Date(today);
      weekStart.setDate(weekStart.getDate() - i * 7);
      weekStart.setHours(0, 0, 0, 0);

      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      weekEnd.setHours(23, 59, 59, 999);

      const completions = habit.completionDates.filter(d => {
        const date = new Date(d);
        return date >= weekStart && date <= weekEnd;
      }).length;

      const weekLabel = `Week ${Math.floor((today.getTime() - weekStart.getTime()) / (7 * 24 * 60 * 60 * 1000))}`;

      weeks.push({
        week: weekLabel,
        completions,
        percentage: Math.round((completions / 7) * 100),
      });
    }

    return weeks;
  };

  const getMonthlyStats = (habit: Habit): MonthlyData[] => {
    const months: MonthlyData[] = [];
    const today = new Date();

    for (let i = 11; i >= 0; i--) {
      const monthStart = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0);

      const completions = habit.completionDates.filter(d => {
        const date = new Date(d);
        return date >= monthStart && date <= monthEnd;
      }).length;

      const daysInMonth = monthEnd.getDate();
      const monthLabel = monthStart.toLocaleString('default', { month: 'short' });

      months.push({
        month: monthLabel,
        completions,
        percentage: Math.round((completions / daysInMonth) * 100),
      });
    }

    return months;
  };

  const getHabitInsights = (habit: Habit): HabitInsight => {
    const streak = calculateStreak(habit);
    const completionRate = calculateCompletionRate(habit);
    const dayCompletions = calculateDayCompletions(habit);
    const bestDay = Object.entries(dayCompletions).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    // Calculate trend (last 7 days vs previous 7 days)
    const lastWeekCompletions = habit.completionDates.filter(d => {
      const date = new Date(d);
      const daysAgo = Math.floor((new Date().getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
      return daysAgo <= 7;
    }).length;

    const prevWeekCompletions = habit.completionDates.filter(d => {
      const date = new Date(d);
      const daysAgo = Math.floor((new Date().getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
      return daysAgo > 7 && daysAgo <= 14;
    }).length;

    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (lastWeekCompletions > prevWeekCompletions) trend = 'up';
    if (lastWeekCompletions < prevWeekCompletions) trend = 'down';

    const averageCompletion = completionRate;

    return {
      habitName: habit.name,
      streak,
      completionRate,
      trend,
      bestDay,
      averageCompletion,
    };
  };

  const getHabitComparison = (habits: Habit[]): Array<{ name: string; streak: number; completion: number }> => {
    return habits
      .map(h => ({
        name: h.name,
        streak: calculateStreak(h),
        completion: calculateCompletionRate(h),
      }))
      .sort((a, b) => b.streak - a.streak);
  };

  const getCompletionTrend = (habit: Habit): number[] => {
    const trend = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const completed = habit.completionDates.includes(dateStr) ? 1 : 0;
      trend.push(completed);
    }

    return trend;
  };

  return {
    getWeeklyStats,
    getMonthlyStats,
    getHabitInsights,
    getHabitComparison,
    getCompletionTrend,
  };
};

function calculateStreak(habit: any): number {
  if (habit.completionDates.length === 0) return 0;

  const sortedDates = [...habit.completionDates]
    .map((d: string) => new Date(d))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const date of sortedDates) {
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor(
      (currentDate.getTime() - checkDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

function calculateCompletionRate(habit: any): number {
  const daysSinceCreated = Math.floor(
    (new Date().getTime() - new Date(habit.createdAt).getTime()) /
      (1000 * 60 * 60 * 24)
  ) + 1;
  return Math.round((habit.completionDates.length / daysSinceCreated) * 100);
}

function calculateDayCompletions(habit: any): Record<string, number> {
  const dayMap: Record<string, number> = {
    Sunday: 0,
    Monday: 0,
    Tuesday: 0,
    Wednesday: 0,
    Thursday: 0,
    Friday: 0,
    Saturday: 0,
  };

  const dayNames = Object.keys(dayMap);

  habit.completionDates.forEach((dateStr: string) => {
    const date = new Date(dateStr);
    const dayName = dayNames[date.getDay()];
    dayMap[dayName]++;
  });

  return dayMap;
}
