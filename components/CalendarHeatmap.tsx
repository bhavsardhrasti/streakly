'use client';

import { motion } from 'framer-motion';
import { Habit } from '@/hooks/useHabits';
import { formatDate } from '@/lib/dateUtils';

interface CalendarHeatmapProps {
  habit: Habit;
  onDateClick: (date: string) => void;
}

export const CalendarHeatmap = ({ habit, onDateClick }: CalendarHeatmapProps) => {
  const today = new Date();
  const weeks: Date[][] = [];
  
  // Generate 12 weeks of dates
  for (let i = 0; i < 12; i++) {
    const week: Date[] = [];
    for (let j = 0; j < 7; j++) {
      const date = new Date(today);
      date.setDate(date.getDate() - (11 - i) * 7 - j);
      week.push(date);
    }
    weeks.push(week);
  }

  const getIntensity = (date: Date): number => {
    const dateStr = formatDate(date);
    return habit.completionDates.includes(dateStr) ? 1 : 0;
  };

  const getColor = (intensity: number, idx: number): string => {
    if (intensity === 0) {
      return 'bg-muted dark:bg-slate-700';
    }
    
    // Cycle through vibrant colors
    const colors = [
      'bg-gradient-to-br from-green-400 to-emerald-500',
      'bg-gradient-to-br from-blue-400 to-indigo-500',
      'bg-gradient-to-br from-purple-400 to-pink-500',
      'bg-gradient-to-br from-cyan-400 to-blue-500',
    ];
    return colors[idx % colors.length];
  };

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
      <h3 className="text-lg font-bold mb-4 text-foreground">Last 12 Weeks</h3>
      
      <div className="flex gap-2">
        {/* Day labels */}
        <div className="flex flex-col gap-1">
          {dayLabels.map((day, idx) => (
            <div
              key={day}
              className={`w-8 h-8 flex items-center justify-center text-xs font-semibold text-muted-foreground ${
                idx === 0 || idx === 6 ? 'opacity-50' : ''
              }`}
            >
              {day.slice(0, 1)}
            </div>
          ))}
        </div>

        {/* Heatmap grid */}
        <div className="flex gap-1 overflow-x-auto pb-2">
          {weeks.map((week, weekIdx) => (
            <motion.div
              key={weekIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: weekIdx * 0.05 }}
              className="flex flex-col gap-1"
            >
              {week.map((date, dayIdx) => {
                const intensity = getIntensity(date);
                const isCompleted = intensity === 1;
                
                return (
                  <motion.button
                    key={formatDate(date)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onDateClick(formatDate(date))}
                    className={`w-8 h-8 rounded-lg transition-all cursor-pointer border-2 border-transparent hover:border-primary ${
                      getColor(intensity, weekIdx)
                    }`}
                    title={formatDate(date)}
                  />
                );
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
