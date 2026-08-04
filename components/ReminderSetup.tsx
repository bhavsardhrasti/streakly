'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, X } from 'lucide-react';
import type { HabitReminder } from '@/hooks/useEngagement';

interface ReminderSetupProps {
  habitId: string;
  habitName: string;
  reminder: HabitReminder | undefined;
  onSetReminder: (reminder: Omit<HabitReminder, 'habitId'>) => void;
  onToggleReminder: (enabled: boolean) => void;
  onDeleteReminder: () => void;
}

export function ReminderSetup({
  habitId,
  habitName,
  reminder,
  onSetReminder,
  onToggleReminder,
  onDeleteReminder,
}: ReminderSetupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [frequency, setFrequency] = useState<'daily' | 'weekdays' | 'weekends' | 'custom'>(
    reminder?.frequency || 'daily'
  );
  const [time, setTime] = useState(reminder?.time || '09:00');
  const [customDays, setCustomDays] = useState<number[]>(reminder?.customDays || []);

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleSave = () => {
    onSetReminder({
      frequency,
      time,
      customDays: frequency === 'custom' ? customDays : undefined,
      enabled: true,
    });
    setIsOpen(false);
  };

  const toggleDay = (day: number) => {
    setCustomDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        alert('Notifications already enabled!');
      } else if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          alert('Notifications enabled! You\'ll get reminders at ' + time);
        }
      }
    }
  };

  if (!reminder) {
    return (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg font-semibold transition-colors"
      >
        <Bell size={18} />
        Set Reminder
      </motion.button>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between bg-accent/10 rounded-lg p-3">
        <div className="flex items-center gap-2 text-accent">
          <Bell size={18} />
          <div>
            <p className="text-sm font-semibold">
              {frequency === 'daily' && 'Daily reminder'}
              {frequency === 'weekdays' && 'Weekday reminder'}
              {frequency === 'weekends' && 'Weekend reminder'}
              {frequency === 'custom' && 'Custom reminder'}
              {' at '}
              {time}
            </p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => {
            onToggleReminder(!reminder.enabled);
          }}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
            reminder.enabled
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          }`}
        >
          {reminder.enabled ? 'On' : 'Off'}
        </motion.button>
      </div>

      {reminder.enabled && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={requestNotificationPermission}
          className="w-full px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm font-semibold transition-colors"
        >
          Enable Browser Notifications
        </motion.button>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="w-full px-3 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg text-sm font-semibold transition-colors"
      >
        Edit Reminder
      </motion.button>

      {/* Modal */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-40"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={e => e.stopPropagation()}
            className="bg-background rounded-2xl p-6 max-w-md w-full mx-4 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Set Reminder</h3>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-muted rounded-lg"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="space-y-4">
              {/* Frequency selection */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Frequency</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['daily', 'weekdays', 'weekends', 'custom'] as const).map(freq => (
                    <motion.button
                      key={freq}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setFrequency(freq)}
                      className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        frequency === freq
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {freq.charAt(0).toUpperCase() + freq.slice(1)}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Custom days */}
              {frequency === 'custom' && (
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Select Days</label>
                  <div className="grid grid-cols-7 gap-2">
                    {days.map((day, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => toggleDay(idx)}
                        className={`px-2 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          customDays.includes(idx)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {day}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Time selection */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={e => setTime(e.target.value)}
                  className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-foreground"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90"
                >
                  Save
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    onDeleteReminder();
                    setIsOpen(false);
                  }}
                  className="px-4 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 font-semibold rounded-lg"
                >
                  Delete
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
