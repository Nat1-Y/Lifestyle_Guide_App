import { useCallback, useEffect, useMemo, useState } from 'react';
import { booksDatabase } from '../data/booksDatabase';
import { dayKey } from '../utils/dates';
import { clearAll, loadAll, savePatch } from '../utils/localStorage';

export const useAppData = () => {
  const [data, setData] = useState(loadAll);
  const [saveFailed, setSaveFailed] = useState(false);

  // `change` receives the latest stored data and returns only the parts to replace.
  // Reading storage first means two open tabs cannot overwrite each other.
  const update = useCallback((change) => {
    const latest = loadAll();
    const patch = change(latest);
    if (!patch) return true;
    try {
      savePatch(patch);
      setSaveFailed(false);
      setData({ ...latest, ...patch });
      return true;
    } catch {
      setSaveFailed(true);
      return false;
    }
  }, []);

  const reset = useCallback(() => {
    clearAll();
    setData(loadAll());
  }, []);

  useEffect(() => {
    const reload = () => setData(loadAll());
    window.addEventListener('storage', reload);
    return () => window.removeEventListener('storage', reload);
  }, []);

  const books = useMemo(() => [...data.customBooks, ...booksDatabase], [data.customBooks]);

  return { data, books, update, reset, saveFailed };
};

// Rolls over at midnight, including when the app was left open.
export const useToday = () => {
  const [today, setToday] = useState(() => dayKey());
  useEffect(() => {
    const check = () => setToday(dayKey());
    const id = setInterval(check, 30000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  return today;
};

export const useNow = (running) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return undefined;
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [running]);
  return now;
};
