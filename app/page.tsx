'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabits } from '@/hooks/useHabits';
import { HabitCard } from '@/components/HabitCard';
import { HabitForm } from '@/components/HabitForm';
import { HabitDetails } from '@/components/HabitDetails';
import { CategoryFilter } from '@/components/CategoryFilter';
import { Statistics } from '@/components/Statistics';
import { Confetti } from '@/components/Confetti';
import { formatDate } from '@/lib/dateUtils';
import { Plus, Flame } from 'lucide-react';
import type { Habit } from '@/hooks/useHabits';

export default function Home() {
  const {
    habits,
    loading,
    addHabit,
    deleteHabit,
    toggleCompletion,
    getStreak,
    getLongestStreak,
    getCompletionRate,
  } = useHabits();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const categories = Array.from(new Set(habits.map(h => h.category))).sort();
  
  const filteredHabits = selectedCategory
    ? habits.filter(h => h.category === selectedCategory)
    : habits;

  const handleToggleCompletion = (habitId: string) => {
    toggleCompletion(habitId, formatDate(new Date()));
    
    // Show confetti on completion
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2500);
  };

  const handleViewDetails = (habit: Habit) => {
    setSelectedHabit(habit);
    setIsDetailsOpen(true);
  };

  const handleDateClick = (date: string) => {
    if (selectedHabit) {
      toggleCompletion(selectedHabit.id, date);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 rounded-full border-4 border-primary border-t-secondary"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Confetti component */}
      <Confetti trigger={showConfetti} />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 backdrop-blur-md bg-background/80 border-b border-border/50"
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="p-3 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl"
              >
                <Flame className="text-white" size={28} />
              </motion.div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Habit Tracker</h1>
                <p className="text-sm text-muted-foreground">Build consistent habits, one day at a time</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsFormOpen(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-lg transition-shadow"
            >
              <Plus size={20} />
              New Habit
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Statistics */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Statistics
            habits={habits}
            getStreak={getStreak}
            getLongestStreak={getLongestStreak}
            getCompletionRate={getCompletionRate}
          />
        </motion.section>

        {/* Category filter */}
        {categories.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-xl font-bold text-foreground mb-4">Filter by Category</h2>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </motion.section>
        )}

        {/* Habits grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-foreground mb-6">
            {selectedCategory ? `${selectedCategory} Habits` : 'All Habits'} ({filteredHabits.length})
          </h2>

          {filteredHabits.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg mb-4">
                No habits yet. {selectedCategory ? 'Try a different category or create' : 'Create'} a new one!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFormOpen(true)}
                className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-opacity"
              >
                Create Your First Habit
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredHabits.map(habit => {
                  const streak = getStreak(habit);
                  const longestStreak = getLongestStreak(habit);
                  const completionRate = getCompletionRate(habit);
                  const isCompletedToday = habit.completionDates.includes(
                    formatDate(new Date())
                  );

                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      streak={streak}
                      longestStreak={longestStreak}
                      completionRate={completionRate}
                      isCompletedToday={isCompletedToday}
                      onToggle={() => handleToggleCompletion(habit.id)}
                      onDelete={() => deleteHabit(habit.id)}
                      onViewDetails={() => handleViewDetails(habit)}
                    />
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.section>
      </main>

      {/* Modals */}
      <HabitForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={(data) => {
          addHabit(data);
        }}
      />

      <HabitDetails
        habit={selectedHabit}
        isOpen={isDetailsOpen}
        onClose={() => {
          setIsDetailsOpen(false);
          setSelectedHabit(null);
        }}
        streak={selectedHabit ? getStreak(selectedHabit) : 0}
        longestStreak={selectedHabit ? getLongestStreak(selectedHabit) : 0}
        completionRate={selectedHabit ? getCompletionRate(selectedHabit) : 0}
        onDateClick={handleDateClick}
      />
    </div>
  );
}
