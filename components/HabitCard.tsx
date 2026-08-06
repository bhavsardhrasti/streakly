'use client';

import { motion } from 'framer-motion';
import { Habit } from '@/hooks/useHabits';
import { Trash2, Flame, TrendingUp, CheckCircle } from 'lucide-react';
import { formatDate } from '@/lib/dateUtils';

interface HabitCardProps {
  habit: Habit;
  streak: number;
  longestStreak: number;
  completionRate: number;
  isCompletedToday: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onViewDetails: () => void;
}

export const HabitCard = ({
  habit,
  streak,
  longestStreak,
  completionRate,
  isCompletedToday,
  onToggle,
  onDelete,
  onViewDetails,
}: HabitCardProps) => {
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle();
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Delete "${habit.name}"?`)) {
      onDelete();
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
      onClick={onViewDetails}
    >
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${habit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

      {/* Card content */}
      <div className="relative p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3 sm:mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-xl font-bold text-foreground mb-1 truncate">{habit.name}</h3>
            {habit.description && (
              <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                {habit.description}
              </p>
            )}
          </div>

          {/* Delete button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="ml-2 p-2 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Trash2 size={16} className="sm:size-[18px]" />
          </motion.button>
        </div>

        {/* Tags and category */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${habit.color} text-white`}>
            {habit.category}
          </span>
          {habit.tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950"
          >
            <div className="flex items-center gap-1 sm:gap-2 mb-1">
              <Flame className="text-orange-500" size={14} />
              <span className="text-xs font-medium text-muted-foreground hidden sm:inline">Streak</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{streak}</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950"
          >
            <div className="flex items-center gap-1 sm:gap-2 mb-1">
              <TrendingUp className="text-purple-500" size={14} />
              <span className="text-xs font-medium text-muted-foreground hidden sm:inline">Best</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{longestStreak}</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950"
          >
            <div className="flex items-center gap-1 sm:gap-2 mb-1">
              <CheckCircle className="text-green-500" size={14} />
              <span className="text-xs font-medium text-muted-foreground hidden sm:inline">Rate</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{completionRate}%</p>
          </motion.div>
        </div>

        {/* Toggle button */}
        <motion.button
          onClick={handleToggle}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          animate={isCompletedToday ? { scale: [1, 1.1, 1] } : {}}
          transition={isCompletedToday ? { duration: 0.3 } : {}}
          className={`w-full py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all flex items-center justify-center gap-2 min-h-[44px] ${
            isCompletedToday
              ? `bg-gradient-to-r ${habit.color} text-white shadow-lg`
              : 'bg-muted text-foreground hover:bg-accent hover:text-accent-foreground'
          }`}
        >
          <CheckCircle size={16} />
          <span className="hidden sm:inline">{isCompletedToday ? 'Completed Today!' : 'Mark Complete'}</span>
          <span className="sm:hidden">{isCompletedToday ? 'Done' : 'Complete'}</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
