import { useState, useEffect } from 'react';

export interface Quote {
  text: string;
  author: string;
}

export interface HabitNote {
  habitId: string;
  date: string;
  note: string;
  mood?: 'great' | 'good' | 'okay' | 'tired';
}

export interface HabitReminder {
  habitId: string;
  frequency: 'daily' | 'weekdays' | 'weekends' | 'custom';
  customDays?: number[];
  time: string;
  enabled: boolean;
}

const QUOTES: Quote[] = [
  { text: 'Success is the sum of small efforts repeated day in and day out.', author: 'Robert Collier' },
  { text: 'You don\'t have to be great to start, but you have to start to be great.', author: 'Zig Ziglar' },
  { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { text: 'Quality is not an act, it is a habit.', author: 'Aristotle' },
  { text: 'A habit is a behavior that has been repeated so often it requires little or no conscious effort.', author: 'Unknown' },
  { text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', author: 'Aristotle' },
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Don\'t watch the clock; do what it does. Keep going.', author: 'Sam Levenson' },
  { text: 'The future depends on what you do today.', author: 'Mahatma Gandhi' },
  { text: 'One step at a time is good walking.', author: 'Chinese Proverb' },
];

const REMINDERS_KEY = 'habit-tracker-reminders';
const NOTES_KEY = 'habit-tracker-notes';

export const useEngagement = () => {
  const [notes, setNotes] = useState<HabitNote[]>([]);
  const [reminders, setReminders] = useState<HabitReminder[]>([]);

  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem(NOTES_KEY);
      if (storedNotes) {
        setNotes(JSON.parse(storedNotes));
      }

      const storedReminders = localStorage.getItem(REMINDERS_KEY);
      if (storedReminders) {
        setReminders(JSON.parse(storedReminders));
      }
    } catch (error) {
      console.error('Failed to load engagement data:', error);
    }
  }, []);

  // Daily quote
  const getDailyQuote = (): Quote => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
    );
    return QUOTES[dayOfYear % QUOTES.length];
  };

  // Notes management
  const addNote = (habitId: string, date: string, note: string, mood?: 'great' | 'good' | 'okay' | 'tired') => {
    const newNote: HabitNote = { habitId, date, note, mood };
    const updated = [...notes, newNote];
    setNotes(updated);
    localStorage.setItem(NOTES_KEY, JSON.stringify(updated));
  };

  const updateNote = (habitId: string, date: string, note: string, mood?: 'great' | 'good' | 'okay' | 'tired') => {
    const updated = notes.map(n =>
      n.habitId === habitId && n.date === date
        ? { ...n, note, mood }
        : n
    );
    setNotes(updated);
    localStorage.setItem(NOTES_KEY, JSON.stringify(updated));
  };

  const deleteNote = (habitId: string, date: string) => {
    const updated = notes.filter(n => !(n.habitId === habitId && n.date === date));
    setNotes(updated);
    localStorage.setItem(NOTES_KEY, JSON.stringify(updated));
  };

  const getNote = (habitId: string, date: string): HabitNote | undefined => {
    return notes.find(n => n.habitId === habitId && n.date === date);
  };

  const getHabitNotes = (habitId: string): HabitNote[] => {
    return notes.filter(n => n.habitId === habitId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  // Reminders management
  const setReminder = (habitId: string, reminder: Omit<HabitReminder, 'habitId'>) => {
    const updated = reminders.filter(r => r.habitId !== habitId);
    updated.push({ habitId, ...reminder });
    setReminders(updated);
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(updated));
  };

  const getReminder = (habitId: string): HabitReminder | undefined => {
    return reminders.find(r => r.habitId === habitId);
  };

  const toggleReminder = (habitId: string, enabled: boolean) => {
    const updated = reminders.map(r =>
      r.habitId === habitId ? { ...r, enabled } : r
    );
    setReminders(updated);
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(updated));
  };

  const deleteReminder = (habitId: string) => {
    const updated = reminders.filter(r => r.habitId !== habitId);
    setReminders(updated);
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(updated));
  };

  // Milestone celebration messages
  const getMilestoneMessage = (streakDays: number): string | null => {
    if (streakDays === 7) return '🎉 Week Warrior! You\'ve completed 7 consecutive days!';
    if (streakDays === 14) return '💪 Two weeks of consistency! You\'re on fire!';
    if (streakDays === 30) return '🏆 Month Master! 30 days of dedication!';
    if (streakDays === 60) return '👑 Two months! You\'re unstoppable!';
    if (streakDays === 100) return '⭐ Century Champion! 100 days of excellence!';
    if (streakDays % 10 === 0) return `🔥 ${streakDays} days! Keep the momentum going!`;
    return null;
  };

  return {
    notes,
    reminders,
    getDailyQuote,
    addNote,
    updateNote,
    deleteNote,
    getNote,
    getHabitNotes,
    setReminder,
    getReminder,
    toggleReminder,
    deleteReminder,
    getMilestoneMessage,
  };
};
