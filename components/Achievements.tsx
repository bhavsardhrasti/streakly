'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { Achievement } from '@/hooks/useAchievements';

interface AchievementsProps {
  unlockedBadges: Achievement[];
  lockedBadges: Achievement[];
  newlyUnlocked: Achievement | null;
}

export function Achievements({ unlockedBadges, lockedBadges, newlyUnlocked }: AchievementsProps) {
  return (
    <div className="space-y-6">
      {/* Newly Unlocked Toast */}
      <AnimatePresence>
        {newlyUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className={`bg-gradient-to-r ${newlyUnlocked.color} rounded-2xl p-6 shadow-2xl text-white`}>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.6, repeat: 2 }}
                className="text-6xl mb-2"
              >
                {newlyUnlocked.icon}
              </motion.div>
              <h3 className="text-2xl font-bold">{newlyUnlocked.name}</h3>
              <p className="text-sm opacity-90">{newlyUnlocked.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unlocked Badges */}
      {unlockedBadges.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Achievements Unlocked</h3>
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {unlockedBadges.map((badge, idx) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05, rotateZ: 5 }}
                  className={`bg-gradient-to-br ${badge.color} rounded-2xl p-6 text-center text-white cursor-pointer shadow-lg hover:shadow-xl transition-shadow group relative`}
                >
                  <div className="absolute top-2 right-2 text-lg opacity-75">✓</div>
                  <motion.div className="text-4xl mb-2">{badge.icon}</motion.div>
                  <h4 className="font-bold text-sm">{badge.name}</h4>
                  <p className="text-xs opacity-90 mt-1">{badge.description}</p>
                  
                  {/* Unlock date tooltip */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-background text-foreground text-xs rounded whitespace-nowrap pointer-events-none"
                  >
                    Unlocked!
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {/* Locked Badges */}
      {lockedBadges.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Badges to Unlock</h3>
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {lockedBadges.map((badge, idx) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-muted to-muted/50 rounded-2xl p-6 text-center text-muted-foreground cursor-pointer opacity-60 group relative"
                >
                  <div className="text-4xl mb-2 filter grayscale">{badge.icon}</div>
                  <h4 className="font-bold text-sm">{badge.name}</h4>
                  <p className="text-xs mt-1">{badge.description}</p>
                  
                  {/* Requirement tooltip */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-background text-foreground text-xs rounded whitespace-nowrap pointer-events-none"
                  >
                    {badge.requirement}
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {/* Summary */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-4 border border-border/50">
        <p className="text-center text-sm text-muted-foreground">
          <span className="font-bold text-primary">{unlockedBadges.length}</span> of <span className="font-bold text-foreground">{unlockedBadges.length + lockedBadges.length}</span> badges unlocked
        </p>
      </div>
    </div>
  );
}
