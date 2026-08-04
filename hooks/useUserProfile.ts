import { useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
  joinedAt: string;
  theme: 'light' | 'dark';
  dailyGoal: number;
  totalCompletions: number;
  currentStreak: number;
}

const USER_PROFILE_KEY = 'habit-tracker-user-profile';

export const useUserProfile = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(USER_PROFILE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        const newUser = getDefaultUser();
        setUser(newUser);
        localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(newUser));
      }
    } catch (error) {
      console.error('Failed to load user profile:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(updated));
  };

  const updateStats = (totalCompletions: number, currentStreak: number) => {
    if (!user) return;
    const updated = { ...user, totalCompletions, currentStreak };
    setUser(updated);
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(updated));
  };

  return {
    user,
    loading,
    updateProfile,
    updateStats,
  };
};

function getDefaultUser(): UserProfile {
  const avatars = ['🎯', '🚀', '💪', '🧠', '✨', '🔥'];
  const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

  return {
    id: Date.now().toString(),
    name: 'Habit Builder',
    avatar: randomAvatar,
    bio: 'Building better habits, one day at a time',
    joinedAt: new Date().toISOString(),
    theme: 'dark',
    dailyGoal: 5,
    totalCompletions: 0,
    currentStreak: 0,
  };
}
