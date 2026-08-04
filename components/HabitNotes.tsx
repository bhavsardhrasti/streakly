'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { formatDate } from '@/lib/dateUtils';
import type { HabitNote } from '@/hooks/useEngagement';

interface HabitNotesProps {
  habitId: string;
  habitName: string;
  date: string;
  note: HabitNote | undefined;
  onAddNote: (habitId: string, date: string, note: string, mood?: 'great' | 'good' | 'okay' | 'tired') => void;
  onDeleteNote: (habitId: string, date: string) => void;
}

export function HabitNotes({
  habitId,
  habitName,
  date,
  note,
  onAddNote,
  onDeleteNote,
}: HabitNotesProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [noteText, setNoteText] = useState(note?.note || '');
  const [mood, setMood] = useState<'great' | 'good' | 'okay' | 'tired'>(note?.mood || 'good');

  const moods = [
    { value: 'great' as const, emoji: '🌟', label: 'Great' },
    { value: 'good' as const, emoji: '😊', label: 'Good' },
    { value: 'okay' as const, emoji: '😐', label: 'Okay' },
    { value: 'tired' as const, emoji: '😴', label: 'Tired' },
  ];

  const handleSave = () => {
    if (noteText.trim()) {
      onAddNote(habitId, date, noteText, mood);
      setIsAdding(false);
    }
  };

  const handleDelete = () => {
    onDeleteNote(habitId, date);
    setNoteText('');
    setIsAdding(false);
  };

  if (!isAdding && !note) {
    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsAdding(true)}
        className="flex items-center gap-2 px-3 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg text-sm transition-colors"
      >
        <Plus size={16} />
        Add Note
      </motion.button>
    );
  }

  return (
    <AnimatePresence>
      {isAdding || note ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="space-y-2 bg-muted/50 rounded-lg p-4 border border-border/50"
        >
          {/* Mood selector */}
          <div className="flex gap-2">
            {moods.map(m => (
              <motion.button
                key={m.value}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMood(m.value)}
                className={`text-2xl p-2 rounded-lg transition-colors ${
                  mood === m.value ? 'bg-primary/20' : 'hover:bg-muted'
                }`}
                title={m.label}
              >
                {m.emoji}
              </motion.button>
            ))}
          </div>

          {/* Note input */}
          <textarea
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            placeholder="Add your thoughts about this completion..."
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            rows={3}
          />

          {/* Buttons */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="flex-1 px-3 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90"
            >
              Save
            </motion.button>
            {note && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDelete}
                className="px-3 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg font-semibold"
              >
                Delete
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsAdding(false);
                setNoteText(note?.note || '');
              }}
              className="px-3 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg"
            >
              <X size={16} />
            </motion.button>
          </div>
        </motion.div>
      ) : null}

      {note && !isAdding && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-muted/30 rounded-lg p-3 border-l-2 border-primary"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex gap-2 mb-1">
                <span className="text-lg">
                  {moods.find(m => m.value === note.mood)?.emoji || '😊'}
                </span>
              </div>
              <p className="text-sm text-foreground">{note.note}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setIsAdding(true)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✏️
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
