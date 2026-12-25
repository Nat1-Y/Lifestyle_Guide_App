import { useState } from 'react';
import { Bell, Download, Smartphone, Upload } from 'lucide-react';
import { dayKey, formatDay } from '../utils/dates';
import { downloadFile } from '../utils/download';
import { makeBackup, parseBackup } from '../utils/localStorage';
import { makeReminder } from '../utils/reminder';
import { GoalField, MoodField, SlotField } from './PreferenceFields';

const SettingsView = ({ data, onPreferences, onBackedUp, onRestore, onReset, installPrompt, onInstall }) => {
  const prefs = data.preferences;
  const [restoring, setRestoring] = useState(null);
  const [message, setMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const set = (field) => (value) => onPreferences({ [field]: value });

  const backUp = () => {
    downloadFile(`mindread-backup-${dayKey()}.json`, makeBackup(data), 'application/json');
    onBackedUp();
  };

  const chooseFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setMessage('');
    setRestoring(null);
    try {
      setRestoring(parseBackup(await file.text()));
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Settings</h1>

      <section className="panel space-y-6">
        <GoalField value={prefs.timeAvailable} onChange={set('timeAvailable')} />
        <SlotField value={prefs.routineSlot} onChange={set('routineSlot')} />
        <MoodField value={prefs.moods} onChange={set('moods')} />
        <label className="block">
          <span className="label">Appearance</span>
          <select className="field" value={prefs.theme} onChange={(e) => set('theme')(e.target.value)}>
            <option value="auto">Match my device</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </section>

      <section className="panel">
        <h2 className="text-lg">Daily reminder</h2>
        <p className="mb-3 mt-1 text-sm text-muted">
          Adds a repeating alert to your calendar app, so it works even when MindRead is closed.
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <label>
            <span className="label">Time</span>
            <input type="time" className="field w-auto" value={prefs.reminderTime} onChange={(e) => e.target.value && set('reminderTime')(e.target.value)} />
          </label>
          <button type="button" className="btn" onClick={() => downloadFile('mindread-reminder.ics', makeReminder(prefs.reminderTime, prefs.timeAvailable), 'text/calendar')}>
            <Bell className="h-4 w-4" /> Add to calendar
          </button>
        </div>
      </section>

      {installPrompt && (
        <section className="panel">
          <h2 className="text-lg">Install</h2>
          <p className="mb-3 mt-1 text-sm text-muted">Open MindRead from your home screen or taskbar, even offline.</p>
          <button type="button" className="btn" onClick={onInstall}><Smartphone className="h-4 w-4" /> Install app</button>
        </section>
      )}

      <section className="panel">
        <h2 className="text-lg">Your data</h2>
        <p className="mb-3 mt-1 text-sm text-muted">
          Everything is stored only in this browser. Save a backup now and then, or to move to another device.{' '}
          {data.lastBackup ? `Last backup: ${formatDay(dayKey(data.lastBackup))}.` : 'No backup yet.'}
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={backUp}><Download className="h-4 w-4" /> Save backup</button>
          <label className="btn cursor-pointer focus-within:border-accent">
            <Upload className="h-4 w-4" /> Restore backup
            <input type="file" accept=".json,application/json" className="sr-only" onChange={chooseFile} />
          </label>
        </div>
        <p role="status" className="mt-2 text-sm">{message}</p>
        {restoring && (
          <div className="mt-2 rounded-lg border border-line p-4">
            <p>
              This backup has {restoring.sessions.length} sessions and {Object.values(restoring.library).flat().length} books.
              It will replace what is here now ({data.sessions.length} sessions).
            </p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                className="btn btn-main"
                onClick={() => {
                  if (onRestore(restoring)) setMessage('Backup restored.');
                  setRestoring(null);
                }}
              >
                Replace my data
              </button>
              <button type="button" className="btn" onClick={() => setRestoring(null)}>Cancel</button>
            </div>
          </div>
        )}
        <div className="mt-2 border-t border-line pt-2">
          {confirmReset ? (
            <p className="text-sm">
              Delete all books, notes and history from this browser? This cannot be undone.
              <button type="button" className="link ml-4 text-danger" onClick={onReset}>Delete everything</button>
              <button type="button" className="link ml-4" onClick={() => setConfirmReset(false)}>Keep</button>
            </p>
          ) : (
            <button type="button" className="link text-danger" onClick={() => setConfirmReset(true)}>Delete all data</button>
          )}
        </div>
      </section>
    </div>
  );
};

export default SettingsView;
