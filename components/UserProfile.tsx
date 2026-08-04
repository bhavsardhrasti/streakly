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
      className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-border/50 backdrop-blur-sm"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="text-5xl cursor-pointer hover:bg-muted rounded-full w-20 h-20 flex items-center justify-center"
            onClick={() => {
              const newAvatar = avatars[Math.floor(Math.random() * avatars.length)];
              onUpdate({ avatar: newAvatar });
            }}
          >
            {user.avatar}
          </motion.div>

          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editedName}
                  onChange={e => setEditedName(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-lg font-bold"
                  placeholder="Your name"
                />
                <textarea
                  value={editedBio}
                  onChange={e => setEditedBio(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm"
                  placeholder="Your bio"
                  rows={2}
                />
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
                <p className="text-muted-foreground text-sm">{user.bio}</p>
              </div>
            )}
          </div>
        </div>

        {isEditing ? (
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="p-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
            >
              <Save size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(false)}
              className="p-2 bg-muted text-foreground rounded-lg hover:opacity-90"
            >
              <X size={20} />
            </motion.button>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsEditing(true)}
            className="p-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition-colors"
          >
            <Edit2 size={20} />
          </motion.button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-background/50 rounded-lg p-4">
          <p className="text-xs text-muted-foreground uppercase">Joined</p>
          <p className="text-lg font-semibold text-foreground">
            {new Date(user.joinedAt).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric',
            })}
          </p>
        </div>
        <div className="bg-background/50 rounded-lg p-4">
          <p className="text-xs text-muted-foreground uppercase">Daily Goal</p>
          <p className="text-lg font-semibold text-primary">{user.dailyGoal} habits</p>
        </div>
      </div>
    </motion.div>
  );
}
