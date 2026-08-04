'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { HabitInsight } from '@/hooks/useAnalytics';

interface AnalyticsDashboardProps {
  insights: HabitInsight[];
}

export function AnalyticsDashboard({ insights }: AnalyticsDashboardProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Habit Performance Analytics</h2>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {insights.map((insight, idx) => {
          const getTrendIcon = () => {
            if (insight.trend === 'up') return <TrendingUp className="text-green-500" size={20} />;
            if (insight.trend === 'down') return <TrendingDown className="text-red-500" size={20} />;
            return <Minus className="text-amber-500" size={20} />;
          };

          const trendColor = insight.trend === 'up' ? 'text-green-500' : insight.trend === 'down' ? 'text-red-500' : 'text-amber-500';

          return (
            <motion.div
              key={insight.habitName}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-bold text-lg text-foreground">{insight.habitName}</h3>
                <div className="p-2 bg-muted rounded-lg">{getTrendIcon()}</div>
              </div>

              <div className="space-y-3">
                {/* Streak */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Current Streak</span>
                  <motion.span
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="text-2xl font-bold text-primary"
                  >
                    {insight.streak}
                  </motion.span>
                </div>

                {/* Completion Rate */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Completion Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${insight.completionRate}%` }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                    <span className="text-sm font-semibold text-foreground">{insight.completionRate}%</span>
                  </div>
                </div>

                {/* Best Day */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Best Day</span>
                  <span className="text-sm font-semibold text-foreground">{insight.bestDay}</span>
                </div>

                {/* Trend indicator */}
                <div className="pt-2 border-t border-border/50">
                  <p className={`text-xs font-semibold ${trendColor}`}>
                    {insight.trend === 'up' && '↗ Performance increasing'}
                    {insight.trend === 'down' && '↘ Performance declining'}
                    {insight.trend === 'stable' && '→ Consistent performance'}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Empty state */}
      {insights.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-muted-foreground">Create habits to see analytics</p>
        </motion.div>
      )}
    </div>
  );
}
