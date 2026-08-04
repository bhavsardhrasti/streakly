import { useState, useEffect } from 'react';

export interface Habit {
  id: string;
  name: string;
  description?: string;
  category: string;
  tags: string[];
  color: string;
  createdAt: string;
  completionDates: string[];
}

const STORAGE_KEY = 'habit-tracker-data';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setHabits(JSON.parse(stored));
      } else {
        // Initialize with demo habits
        const demoHabits = getDefaultHabits();
        setHabits(demoHabits);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(demoHabits));
      }
    } catch (error) {
      console.error('Failed to load habits:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save to localStorage
  const saveHabits = (updatedHabits: Habit[]) => {
    setHabits(updatedHabits);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHabits));
  };

  const addHabit = (habit: Omit<Habit, 'id' | 'createdAt' | 'completionDates'>) => {
    const newHabit: Habit = {
      ...habit,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      completionDates: [],
    };
    saveHabits([...habits, newHabit]);
    return newHabit;
  };

  const deleteHabit = (id: string) => {
    saveHabits(habits.filter(h => h.id !== id));
  };

  const toggleCompletion = (habitId: string, date: string) => {
    const updated = habits.map(h => {
      if (h.id === habitId) {
        const completionDates = h.completionDates.includes(date)
          ? h.completionDates.filter(d => d !== date)
          : [...h.completionDates, date];
        return { ...h, completionDates };
      }
      return h;
    });
    saveHabits(updated);
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    saveHabits(
      habits.map(h => (h.id === id ? { ...h, ...updates } : h))
    );
  };

  const getStreak = (habit: Habit): number => {
    if (habit.completionDates.length === 0) return 0;

    const sortedDates = [...habit.completionDates]
      .map(d => new Date(d))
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
  };

  const getLongestStreak = (habit: Habit): number => {
    if (habit.completionDates.length === 0) return 0;

    const sortedDates = [...habit.completionDates]
      .map(d => new Date(d))
      .sort((a, b) => a.getTime() - b.getTime());

    let maxStreak = 1;
    let currentStreak = 1;

    for (let i = 1; i < sortedDates.length; i++) {
      const prevDate = new Date(sortedDates[i - 1]);
      const currDate = new Date(sortedDates[i]);
      prevDate.setHours(0, 0, 0, 0);
      currDate.setHours(0, 0, 0, 0);

      const daysDiff = Math.floor(
        (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysDiff === 1) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else if (daysDiff > 1) {
        currentStreak = 1;
      }
    }

    return maxStreak;
  };

  const getCompletionRate = (habit: Habit): number => {
    const daysSinceCreated = Math.floor(
      (new Date().getTime() - new Date(habit.createdAt).getTime()) /
        (1000 * 60 * 60 * 24)
    ) + 1;
    return Math.round((habit.completionDates.length / daysSinceCreated) * 100);
  };

  return {
    habits,
    loading,
    addHabit,
    deleteHabit,
    toggleCompletion,
    updateHabit,
    getStreak,
    getLongestStreak,
    getCompletionRate,
  };
};

function getDefaultHabits(): Habit[] {
  const today = new Date();
  const dates: string[] = [];
  
  for (let i = 0; i < 45; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }

  const completionPattern1 = dates.filter((_, i) => i % 2 === 0).slice(0, 35);
  const completionPattern2 = dates.filter((_, i) => i % 3 === 0).slice(0, 28);
  const completionPattern3 = dates.slice(0, 20);

  return [
    {
      id: '1',
      name: 'Morning Run',
      description: 'Get a quick 30-minute run every morning',
      category: 'Fitness',
      tags: ['exercise', 'morning', 'cardio'],
      color: 'from-green-400 to-emerald-500',
      createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      completionDates: completionPattern1,
    },
    {
      id: '2',
      name: 'Read',
      description: 'Read for at least 30 minutes',
      category: 'Learning',
      tags: ['education', 'wellness'],
      color: 'from-blue-400 to-indigo-500',
      createdAt: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString(),
      completionDates: completionPattern2,
    },
    {
      id: '3',
      name: 'Meditation',
      description: 'Daily meditation practice',
      category: 'Wellness',
      tags: ['mindfulness', 'health'],
      color: 'from-purple-400 to-pink-500',
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      completionDates: completionPattern3,
    },
  ];
}
