import { useState, useEffect } from 'react';
import type { Habit } from './useHabits';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  requirement: string;
  color: string;
}

const ACHIEVEMENTS_KEY = 'habit-tracker-achievements';

export const BADGE_DEFINITIONS: Achievement[] = [
  {
    id: 'first-habit',
    name: 'First Step',
    description: 'Created your first habit',
    icon: '🌱',
    requirement: 'Create 1 habit',
    color: 'from-green-400 to-emerald-500',
  },
  {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '⚡',
    requirement: '7-day streak',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 'month-master',
    name: 'Month Master',
    description: 'Maintain a 30-day streak',
    icon: '🏆',
    requirement: '30-day streak',
    color: 'from-purple-400 to-pink-500',
  },
  {
    id: 'century-champion',
    name: 'Century Champion',
    description: 'Achieve a 100-day streak',
    icon: '👑',
    requirement: '100-day streak',
    color: 'from-red-400 to-rose-500',
  },
  {
    id: 'habit-collector',
    name: 'Habit Collector',
    description: 'Create 5 different habits',
    icon: '📚',
    requirement: '5 habits',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: 'perfect-day',
    name: 'Perfect Day',
    description: 'Complete all daily habits in one day',
    icon: '⭐',
    requirement: 'All habits in 1 day',
    color: 'from-indigo-400 to-blue-500',
  },
  {
    id: 'consistency-king',
    name: 'Consistency King',
    description: 'Maintain 90% completion rate',
    icon: '✨',
    requirement: '90% completion',
    color: 'from-fuchsia-400 to-purple-500',
  },
  {
    id: 'comeback-kid',
    name: 'Comeback Kid',
    description: 'Restore a habit after a break',
    icon: '🔄',
    requirement: 'Restore habit',
    color: 'from-teal-400 to-green-500',
  },
];

export const useAchievements = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [newlyUnlocked, setNewlyUnlocked] = useState<Achievement | null>(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(ACHIEVEMENTS_KEY);
      if (stored) {
        setUnlockedAchievements(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load achievements:', error);
    }
  }, []);

  const checkAchievements = (habits: Habit[], totalCompletions: number) => {
    const newUnlocked: string[] = [];

    // First Habit
    if (habits.length >= 1 && !unlockedAchievements.includes('first-habit')) {
      newUnlocked.push('first-habit');
    }

    // Habit Collector
    if (habits.length >= 5 && !unlockedAchievements.includes('habit-collector')) {
      newUnlocked.push('habit-collector');
    }

    // Week Warrior, Month Master, Century Champion
    habits.forEach(habit => {
      const streak = calculateStreak(habit);
      
      if (streak >= 7 && !unlockedAchievements.includes('week-warrior')) {
        newUnlocked.push('week-warrior');
      }
      if (streak >= 30 && !unlockedAchievements.includes('month-master')) {
        newUnlocked.push('month-master');
      }
      if (streak >= 100 && !unlockedAchievements.includes('century-champion')) {
        newUnlocked.push('century-champion');
      }
    });

    // Consistency King
    if (habits.length > 0) {
      const avgCompletion =
        habits.reduce((sum, h) => {
          const rate = calculateCompletionRate(h);
          return sum + rate;
        }, 0) / habits.length;

      if (avgCompletion >= 90 && !unlockedAchievements.includes('consistency-king')) {
        newUnlocked.push('consistency-king');
      }
    }

    if (newUnlocked.length > 0) {
      const updated = [...unlockedAchievements, ...newUnlocked];
      setUnlockedAchievements(updated);
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(updated));

      // Show first newly unlocked
      const badge = BADGE_DEFINITIONS.find(b => b.id === newUnlocked[0]);
      if (badge) {
        setNewlyUnlocked({ ...badge, unlockedAt: new Date().toISOString() });
        setTimeout(() => setNewlyUnlocked(null), 4000);
      }
    }
  };

  const getUnlockedBadges = (): Achievement[] => {
    return BADGE_DEFINITIONS.filter(b =>
      unlockedAchievements.includes(b.id)
    ).map(b => ({
      ...b,
      unlockedAt: new Date().toISOString(),
    }));
  };

  const getLockBadges = (): Achievement[] => {
    return BADGE_DEFINITIONS.filter(b =>
      !unlockedAchievements.includes(b.id)
    );
  };

  return {
    achievements: BADGE_DEFINITIONS,
    unlockedAchievements,
    newlyUnlocked,
    checkAchievements,
    getUnlockedBadges,
    getLockBadges,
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
