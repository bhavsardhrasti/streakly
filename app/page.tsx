'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabits } from '@/hooks/useHabits';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useAchievements } from '@/hooks/useAchievements';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useEngagement } from '@/hooks/useEngagement';
import { HabitCard } from '@/components/HabitCard';
import { HabitForm } from '@/components/HabitForm';
import { HabitDetails } from '@/components/HabitDetails';
import { CategoryFilter } from '@/components/CategoryFilter';
import { Statistics } from '@/components/Statistics';
import { Confetti } from '@/components/Confetti';
import { UserProfileComponent } from '@/components/UserProfile';
import { Achievements } from '@/components/Achievements';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';
import { DailyQuote } from '@/components/DailyQuote';
import { Settings } from '@/components/Settings';
import { formatDate } from '@/lib/dateUtils';
import { Plus, Flame, Settings as SettingsIcon, Trophy, BarChart3, Lightbulb } from 'lucide-react';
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

  const { user, loading: userLoading, updateProfile, updateStats } = useUserProfile();
  const { unlockedAchievements, newlyUnlocked, checkAchievements, getUnlockedBadges, getLockBadges } = useAchievements();
  const { getHabitInsights } = useAnalytics();
  const { getDailyQuote } = useEngagement();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'achievements' | 'analytics' | 'insights'>('dashboard');

  // Update achievements and stats when habits change
  useEffect(() => {
    if (habits.length > 0 && !userLoading) {
      checkAchievements(habits, habits.reduce((sum, h) => sum + h.completionDates.length, 0));
      const maxStreak = Math.max(...habits.map(h => getStreak(h)), 0);
      updateStats(habits.reduce((sum, h) => sum + h.completionDates.length, 0), maxStreak);
    }
  }, [habits, userLoading]);

  const categories = Array.from(new Set(habits.map(h => h.category))).sort();
  
  const filteredHabits = selectedCategory
    ? habits.filter(h => h.category === selectedCategory)
    : habits;

  const habitInsights = habits.map(h => getHabitInsights(h));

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

  const handleImportData = (data: any) => {
    // Restore habits
    if (data.habits && Array.isArray(data.habits)) {
      data.habits.forEach((habit: any) => {
        addHabit({
          name: habit.name,
          description: habit.description,
          category: habit.category,
          tags: habit.tags,
          color: habit.color,
        });
      });
    }
  };

  if (loading || userLoading) {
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

  const dailyQuote = getDailyQuote();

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
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="p-2 sm:p-3 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg sm:rounded-xl flex-shrink-0"
              >
                <Flame className="text-white" size={20} />
              </motion.div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 sm:gap-2">
                  <h1 className="text-lg sm:text-3xl font-bold text-foreground truncate">Habit Tracker</h1>
                  {user && <span className="text-lg sm:text-2xl flex-shrink-0">{user.avatar}</span>}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                  {user?.name ? `Welcome, ${user.name}!` : 'Build consistent habits'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFormOpen(true)}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm sm:text-base rounded-lg sm:rounded-xl hover:shadow-lg transition-shadow min-h-[44px] sm:min-h-auto"
              >
                <Plus size={18} className="sm:flex hidden" />
                <span className="hidden sm:inline">New Habit</span>
                <span className="sm:hidden">+</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 sm:p-3 hover:bg-muted rounded-lg sm:rounded-xl transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <SettingsIcon size={20} className="text-foreground" />
              </motion.button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-1 sm:gap-2 overflow-x-auto pb-2 -mx-3 sm:mx-0 px-3 sm:px-0">
            {(['dashboard', 'achievements', 'analytics', 'insights'] as const).map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-1 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                  activeTab === tab
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-muted hover:bg-muted/80 text-foreground'
                }`}
              >
                {tab === 'dashboard' && <><span className="hidden sm:inline">🏠</span> <span className="sm:inline">Dashboard</span></>}
                {tab === 'achievements' && <><Trophy size={16} className="sm:size-[18px]" /> <span className="hidden sm:inline">Achievements</span></>}
                {tab === 'analytics' && <><BarChart3 size={16} className="sm:size-[18px]" /> <span className="hidden sm:inline">Analytics</span></>}
                {tab === 'insights' && <><Lightbulb size={16} className="sm:size-[18px]" /> <span className="hidden sm:inline">Insights</span></>}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-12">
        <AnimatePresence mode="wait">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="space-y-4 sm:space-y-8"
            >
              {/* User Profile */}
              {user && (
                <UserProfileComponent
                  user={user}
                  onUpdate={updateProfile}
                />
              )}

              {/* Daily Quote */}
              <DailyQuote quote={dailyQuote} />

              {/* Statistics */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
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
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4">Filter by Category</h2>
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
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">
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
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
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
            </motion.div>
          )}

          {/* Achievements Tab */}
          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <Achievements
                unlockedBadges={getUnlockedBadges()}
                lockedBadges={getLockBadges()}
                newlyUnlocked={newlyUnlocked}
              />
            </motion.div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <AnalyticsDashboard insights={habitInsights} />
            </motion.div>
          )}

          {/* Insights Tab */}
          {activeTab === 'insights' && (
            <motion.div
              key="insights"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="space-y-4 sm:space-y-6"
            >
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-4">Your Personalized Insights</h2>
                <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
                  Track your progress and discover patterns in your habit formation.
                </p>
              </div>

              {habits.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <p className="text-muted-foreground mb-4">Create your first habit to see insights</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsFormOpen(true)}
                    className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90"
                  >
                    Create Habit
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6"
                >
                  {habits.map((habit, idx) => {
                    const insight = getHabitInsights(habit);
                    return (
                      <motion.div
                        key={habit.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-gradient-to-br from-card to-card/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-border/50"
                      >
                        <h3 className="font-bold text-base sm:text-lg text-foreground mb-3 sm:mb-4">{habit.name}</h3>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Completions:</span>
                            <span className="font-semibold text-foreground">{habit.completionDates.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Streak:</span>
                            <span className="font-semibold text-primary">{insight.streak} days</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Best Day:</span>
                            <span className="font-semibold text-foreground">{insight.bestDay}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Consistency:</span>
                            <span className="font-semibold text-secondary">{insight.completionRate}%</span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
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

      <Settings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        habits={habits}
        onImport={handleImportData}
      />
    </div>
  );
}
