'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings as SettingsIcon, Download, Upload, X, Copy } from 'lucide-react';
import { useDataExport } from '@/hooks/useDataExport';
import type { Habit } from '@/hooks/useHabits';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  onImport: (data: any) => void;
}

export function Settings({ isOpen, onClose, habits, onImport }: SettingsProps) {
  const [copied, setCopied] = useState(false);
  const { exportAsJSON, exportAsCSV, importFromJSON, generateBackup } = useDataExport();

  const handleExportJSON = () => {
    const backup = generateBackup({
      habits,
      user: localStorage.getItem('habit-tracker-user-profile'),
      achievements: localStorage.getItem('habit-tracker-achievements'),
      notes: localStorage.getItem('habit-tracker-notes'),
      reminders: localStorage.getItem('habit-tracker-reminders'),
    });
    exportAsJSON(backup);
  };

  const handleExportCSV = () => {
    exportAsCSV(habits);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const data = await importFromJSON(file);
      onImport(data);
      alert('Data imported successfully!');
    } catch (error) {
      alert('Failed to import data: ' + error);
    }
  };

  const handleCopyBackup = () => {
    const backup = generateBackup({
      habits,
      user: localStorage.getItem('habit-tracker-user-profile'),
      achievements: localStorage.getItem('habit-tracker-achievements'),
      notes: localStorage.getItem('habit-tracker-notes'),
      reminders: localStorage.getItem('habit-tracker-reminders'),
    });
    navigator.clipboard.writeText(JSON.stringify(backup, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-background rounded-2xl max-w-md w-full mx-4 p-6 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <SettingsIcon size={24} />
                Settings
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="space-y-4">
              {/* Data Management Section */}
              <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                <h3 className="font-bold text-foreground">Data Management</h3>

                {/* Export JSON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleExportJSON}
                  className="w-full flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  <Download size={18} />
                  Export as JSON Backup
                </motion.button>

                {/* Export CSV */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleExportCSV}
                  className="w-full flex items-center gap-2 px-4 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  <Download size={18} />
                  Export as CSV Report
                </motion.button>

                {/* Copy Backup */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopyBackup}
                  className="w-full flex items-center gap-2 px-4 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  <Copy size={18} />
                  {copied ? 'Copied to Clipboard!' : 'Copy Backup to Clipboard'}
                </motion.button>

                {/* Import JSON */}
                <label className="w-full flex items-center gap-2 px-4 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-semibold cursor-pointer transition-colors">
                  <Upload size={18} />
                  Import from JSON
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Info Section */}
              <div className="bg-muted/30 rounded-xl p-4 text-sm text-muted-foreground space-y-2">
                <p>
                  <strong>Total Habits:</strong> {habits.length}
                </p>
                <p>
                  <strong>Total Completions:</strong>{' '}
                  {habits.reduce((sum, h) => sum + h.completionDates.length, 0)}
                </p>
                <p className="text-xs pt-2 border-t border-border">
                  Your data is stored locally in your browser. Make regular backups to ensure you never lose your progress!
                </p>
              </div>

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
