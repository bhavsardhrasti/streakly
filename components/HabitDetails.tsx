'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Habit } from '@/hooks/useHabits';
import { CalendarHeatmap } from './CalendarHeatmap';
import { X, Calendar, TrendingUp, CheckCircle, Flame } from 'lucide-react';
import { getMonthName, getDaysInMonth, getFirstDayOfMonth, formatDate, isToday } from '@/lib/dateUtils';

interface HabitDetailsProps {
  habit: Habit | null;
  isOpen: boolean;
  onClose: () => void;
  streak: number;
  longestStreak: number;
  completionRate: number;
  onDateClick: (date: string) => void;
}

export const HabitDetails = ({
  habit,
  isOpen,
  onClose,
  streak,
  longestStreak,
  completionRate,
  onDateClick,
}: HabitDetailsProps) => {
  if (!habit) return null;

  const currentDate = new Date();
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);

  const calendarDays: (Date | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
    calendarDays.push(date);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-y-auto z-50"
          >
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">{habit.name}</h2>
                  {habit.description && (
                    <p className="text-muted-foreground">{habit.description}</p>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={24} className="text-foreground" />
                </motion.button>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="text-orange-500" size={18} />
                    <span className="text-xs font-medium text-muted-foreground">Current Streak</span>
                  </div>
                  <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{streak}</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="text-purple-500" size={18} />
                    <span className="text-xs font-medium text-muted-foreground">Best Streak</span>
                  </div>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{longestStreak}</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="text-green-500" size={18} />
                    <span className="text-xs font-medium text-muted-foreground">Completion</span>
                  </div>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">{completionRate}%</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="text-blue-500" size={18} />
                    <span className="text-xs font-medium text-muted-foreground">Total Days</span>
                  </div>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{habit.completionDates.length}</p>
                </motion.div>
              </div>

              {/* Calendar heatmap */}
              <div className="mb-8">
                <CalendarHeatmap habit={habit} onDateClick={onDateClick} />
              </div>

              {/* Month calendar */}
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
                <h3 className="text-lg font-bold mb-4 text-foreground">{getMonthName(currentDate)}</h3>
                
                {/* Day labels */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-2">
                  {calendarDays.map((date, idx) => {
                    if (!date) {
                      return <div key={`empty-${idx}`} className="aspect-square" />;
                    }

                    const dateStr = formatDate(date);
                    const isCompleted = habit.completionDates.includes(dateStr);
                    const isTodayDate = isToday(dateStr);

                    return (
                      <motion.button
                        key={dateStr}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDateClick(dateStr)}
                        className={`aspect-square rounded-lg font-semibold text-sm transition-all border-2 ${
                          isCompleted
                            ? `bg-gradient-to-br ${habit.color} text-white border-transparent`
                            : isTodayDate
                            ? 'bg-muted text-foreground border-primary'
                            : 'bg-muted text-muted-foreground border-transparent hover:border-primary'
                        }`}
                      >
                        {date.getDate()}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
