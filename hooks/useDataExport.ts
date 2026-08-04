import type { Habit } from './useHabits';

export interface ExportData {
  version: string;
  exportedAt: string;
  user: any;
  habits: Habit[];
  achievements: string[];
  notes: any[];
  reminders: any[];
}

export const useDataExport = () => {
  const exportAsJSON = (data: ExportData) => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    downloadFile(blob, `habit-tracker-backup-${new Date().toISOString().split('T')[0]}.json`);
  };

  const exportAsCSV = (habits: Habit[]) => {
    let csv = 'Habit Name,Category,Color,Tags,Created Date,Total Completions,Completion Rate\n';

    habits.forEach(habit => {
      const daysSinceCreated = Math.floor(
        (new Date().getTime() - new Date(habit.createdAt).getTime()) /
          (1000 * 60 * 60 * 24)
      ) + 1;
      const completionRate = Math.round(
        (habit.completionDates.length / daysSinceCreated) * 100
      );

      csv += `"${habit.name}","${habit.category}","${habit.color}","${habit.tags.join(', ')}","${habit.createdAt}",${habit.completionDates.length},${completionRate}%\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    downloadFile(blob, `habit-tracker-export-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const importFromJSON = (file: File): Promise<ExportData> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          resolve(data as ExportData);
        } catch (error) {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  const generateBackup = (allData: any) => {
    const backup: ExportData = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      user: allData.user || null,
      habits: allData.habits || [],
      achievements: allData.achievements || [],
      notes: allData.notes || [],
      reminders: allData.reminders || [],
    };
    return backup;
  };

  const restoreBackup = (backup: ExportData) => {
    if (backup.version !== '1.0.0') {
      throw new Error('Incompatible backup version');
    }
    return backup;
  };

  const downloadFile = (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return {
    exportAsJSON,
    exportAsCSV,
    importFromJSON,
    generateBackup,
    restoreBackup,
  };
};
