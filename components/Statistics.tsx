'use client';

import { motion } from 'framer-motion';
import { Habit } from '@/hooks/useHabits';
import { Activity, Zap, Target, Calendar } from 'lucide-react';

interface StatisticsProps {
  habits: Habit[];
  getStreak: (habit: Habit) => number;
  getLongestStreak: (habit: Habit) => number;
  getCompletionRate: (habit: Habit) => number;
}

export const Statistics = ({
  habits,
  getStreak,
  getLongestStreak,
  getCompletionRate,
}: StatisticsProps) => {
  const activeHabits = habits.length;
  const currentStreaks = habits.map(h => getStreak(h));
  const bestStreak = Math.max(...(habits.map(h => getLongestStreak(h)) || [0]));
  const avgCompletion = habits.length > 0
    ? Math.round(habits.reduce((sum, h) => sum + getCompletionRate(h), 0) / habits.length)
    : 0;

  const stats = [
    {
      icon: Activity,
      label: 'Active Habits',
      value: activeHabits,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Zap,
      label: 'Best Streak',
      value: bestStreak,
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Target,
      label: 'Avg Completion',
      value: `${avgCompletion}%`,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Calendar,
      label: 'Total Completions',
      value: habits.reduce((sum, h) => sum + h.completionDates.length, 0),
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
            className="p-3 sm:p-6 rounded-xl sm:rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br ${stat.color}`}>
                <Icon className="text-white" size={18} />
              </div>
            </div>
            <h3 className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
              {stat.label}
            </h3>
            <p className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
          </motion.div>
        );
      })}
    </div>
  );
};
