'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Save, X } from 'lucide-react';
import type { UserProfile } from '@/hooks/useUserProfile';

interface UserProfileProps {
  user: UserProfile | null;
  onUpdate: (updates: Partial<UserProfile>) => void;
}

export function UserProfileComponent({ user, onUpdate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');
  const [editedBio, setEditedBio] = useState(user?.bio || '');

  const handleSave = () => {
    onUpdate({
      name: editedName,
      bio: editedBio,
    });
    setIsEditing(false);
  };

  if (!user) return null;

  const avatars = ['🎯', '🚀', '💪', '🧠', '✨', '🔥'];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-border/50 backdrop-blur-sm"
    >
      <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 justify-between mb-3 sm:mb-4">
        <div className="flex items-start gap-3 sm:gap-4 w-full">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="text-3xl sm:text-5xl cursor-pointer hover:bg-muted rounded-full w-14 sm:w-20 h-14 sm:h-20 flex items-center justify-center flex-shrink-0"
            onClick={() => {
              const newAvatar = avatars[Math.floor(Math.random() * avatars.length)];
              onUpdate({ avatar: newAvatar });
            }}
          >
            {user.avatar}
          </motion.div>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editedName}
                  onChange={e => setEditedName(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm sm:text-lg font-bold"
                  placeholder="Your name"
                />
                <textarea
                  value={editedBio}
                  onChange={e => setEditedBio(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-xs sm:text-sm"
                  placeholder="Your bio"
                  rows={2}
                />
              </div>
            ) : (
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-foreground truncate">{user.name}</h2>
                <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2">{user.bio}</p>
              </div>
            )}
          </div>
        </div>

        {isEditing ? (
          <div className="flex gap-2 flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="p-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <Save size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(false)}
              className="p-2 bg-muted text-foreground rounded-lg hover:opacity-90 min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <X size={18} />
            </motion.button>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsEditing(true)}
            className="p-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-colors flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Edit2 size={18} />
          </motion.button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div className="bg-background/50 rounded-lg p-3 sm:p-4">
          <p className="text-xs text-muted-foreground uppercase">Joined</p>
          <p className="text-base sm:text-lg font-semibold text-foreground">
            {new Date(user.joinedAt).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>
        <div className="bg-background/50 rounded-lg p-3 sm:p-4">
          <p className="text-xs text-muted-foreground uppercase">Daily Goal</p>
          <p className="text-base sm:text-lg font-semibold text-primary">{user.dailyGoal} habits</p>
        </div>
      </div>
    </motion.div>
  );
}
