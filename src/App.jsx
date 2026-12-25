import { useEffect, useMemo, useState } from 'react';
import { BarChart3, BookOpen, Settings, Sun } from 'lucide-react';
import LibraryView from './components/LibraryView';
import Onboarding from './components/Onboarding';
import ProgressView from './components/ProgressView';
import ReadingTimer from './components/ReadingTimer';
import SessionForm from './components/SessionForm';
import SettingsView from './components/SettingsView';
import Today from './components/Today';
import { booksDatabase } from './data/booksDatabase';
import { useAppData, useToday } from './hooks/useAppData';
import { primeAudio } from './utils/audio';
import { addDays, keyToDate } from './utils/dates';
import { moveBook, newId } from './utils/localStorage';
import { nextPick } from './utils/recommend';
import { getStats } from './utils/stats';
import { elapsedMs, pauseTimer, resumeTimer } from './utils/timer';

const VIEWS = [
  { id: 'today', label: 'Today', icon: Sun },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const useTheme = (theme) => {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme !== 'light' && media.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1B1917' : '#FAF8F5');
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
};

const useInstallPrompt = () => {
  const [prompt, setPrompt] = useState(null);
  useEffect(() => {
    const save = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    const clear = () => setPrompt(null);
    window.addEventListener('beforeinstallprompt', save);
    window.addEventListener('appinstalled', clear);
    return () => {
      window.removeEventListener('beforeinstallprompt', save);
      window.removeEventListener('appinstalled', clear);
    };
  }, []);
  return [prompt, () => { prompt.prompt(); setPrompt(null); }];
};

const App = () => {
  const { data, books, update, reset, saveFailed } = useAppData();
  const today = useToday();
  const [view, setView] = useState('today');
  const [timerOpen, setTimerOpen] = useState(false);
  const [form, setForm] = useState(null); // { book, minutes, timed }
  const [installPrompt, install] = useInstallPrompt();
  const { preferences, timer, dailyPick } = data;
  const stats = useMemo(() => getStats(data.sessions, today), [data.sessions, today]);
  useTheme(preferences?.theme);

  // Fix one pick per day, so it stays the same however often the app is opened.
  useEffect(() => {
    if (!preferences || dailyPick?.date === today) return;
    update((d) => ({ dailyPick: nextPick(booksDatabase, d.preferences, d.library, today) }));
  }, [preferences, dailyPick, today, update]);

  if (!preferences) {
    return (
      <Onboarding
        onComplete={(p) => {
          update(() => ({ preferences: p }));
          navigator.storage?.persist?.().catch(() => {});
        }}
      />
    );
  }

  const go = (next) => {
    setView(next);
    window.scrollTo(0, 0);
  };

  const move = (bookId, shelf) => update((d) => ({ library: moveBook(d.library, bookId, shelf) }));

  const skipPick = () =>
    update((d) => ({
      dailyPick: nextPick(booksDatabase, d.preferences, d.library, today, [...(d.dailyPick?.skipped || []), d.dailyPick?.id]),
    }));

  const startReading = (book) => {
    primeAudio();
    update((d) => {
      if (d.timer) return null; // one session at a time: just show it
      const left = d.preferences.timeAvailable - stats.today;
      return {
        timer: {
          bookId: book.id,
          startedAt: Date.now(),
          accumulatedMs: 0,
          goalMinutes: left > 0 ? left : d.preferences.timeAvailable,
        },
        library: d.library.readingNow.includes(book.id) ? d.library : moveBook(d.library, book.id, 'readingNow'),
      };
    });
    setTimerOpen(true);
  };

  const timerBook = timer && (books.find((b) => b.id === timer.bookId) || { id: timer.bookId, title: 'Reading' });

  const finishTimer = () => {
    const paused = pauseTimer(timer);
    update(() => ({ timer: paused }));
    setTimerOpen(false);
    setForm({ book: timerBook, minutes: Math.max(1, Math.round(elapsedMs(paused) / 60000)), timed: true });
  };

  const saveSession = ({ minutes, page, note, finished, yesterday }) => {
    const { book, timed } = form;
    const when = yesterday ? keyToDate(addDays(today, -1)) : new Date();
    const ok = update((d) => {
      const session = { id: newId(), bookId: book.id, bookTitle: book.title, minutes, timestamp: when.toISOString(), note };
      const patch = { sessions: [...d.sessions, session] };
      if (page) patch.progress = { ...d.progress, [book.id]: { pages: d.progress[book.id]?.pages || null, page } };
      if (finished) patch.library = moveBook(d.library, book.id, 'completed');
      if (timed) patch.timer = null;
      return patch;
    });
    if (ok) setForm(null);
  };

  const addBook = ({ title, author, pages, shelf }) => {
    const id = `c-${newId()}`;
    return update((d) => ({
      customBooks: [...d.customBooks, { id, title, author, custom: true }],
      library: moveBook(d.library, id, shelf),
      ...(pages ? { progress: { ...d.progress, [id]: { page: 0, pages } } } : {}),
    }));
  };

  const without = (object, key) => Object.fromEntries(Object.entries(object).filter(([k]) => k !== String(key)));

  const removeBook = (book) =>
    update((d) => ({
      library: moveBook(d.library, book.id, null),
      ...(d.timer?.bookId === book.id ? { timer: null } : {}),
      ...(book.custom
        ? {
            customBooks: d.customBooks.filter((b) => b.id !== book.id),
            notes: without(d.notes, book.id),
            progress: without(d.progress, book.id),
          }
        : {}),
    }));

  const saveNote = (bookId, text) =>
    update((d) => ({
      notes: text ? { ...d.notes, [bookId]: { text, updatedAt: new Date().toISOString() } } : without(d.notes, bookId),
    }));

  return (
    <div className="min-h-dvh pb-40 sm:pb-24">
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] sm:sticky sm:bottom-auto sm:top-0 sm:border-b sm:border-t-0">
        {timer && !form && (
          <ReadingTimer
            timer={timer}
            book={timerBook}
            open={timerOpen}
            onOpen={() => { primeAudio(); setTimerOpen(true); }}
            onMinimise={() => setTimerOpen(false)}
            onToggle={() => update((d) => d.timer && { timer: d.timer.startedAt ? pauseTimer(d.timer) : resumeTimer(d.timer) })}
            onFinish={finishTimer}
            onDiscard={() => { update(() => ({ timer: null })); setTimerOpen(false); }}
          />
        )}
        <div className="mx-auto flex max-w-2xl items-center px-2 sm:px-4">
          <span className="mr-auto hidden font-serif text-xl sm:block">MindRead</span>
          {VIEWS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={view === id ? 'page' : undefined}
              onClick={() => go(id)}
              className={`flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 px-3 text-xs sm:flex-none sm:flex-row sm:gap-2 sm:text-sm ${
                view === id ? 'font-semibold text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
        {saveFailed && (
          <p role="alert" className="mb-5 rounded-lg border border-danger p-4 text-danger">
            Your last change could not be saved. This browser may be out of storage or in private mode.
          </p>
        )}
        {view === 'today' && (
          <Today
            data={data} books={books} stats={stats} today={today} timerActive={Boolean(timer)}
            onStart={startReading}
            onLog={(book) => setForm({ book, minutes: preferences.timeAvailable, timed: false })}
            onMove={move} onSkip={skipPick} onOpenLibrary={() => go('library')}
          />
        )}
        {view === 'library' && (
          <LibraryView
            data={data} books={books} onMove={move} onStart={startReading} onRemove={removeBook} onAdd={addBook} onNote={saveNote}
            onProgress={(id, p) => update((d) => ({ progress: { ...d.progress, [id]: p } }))}
          />
        )}
        {view === 'progress' && (
          <ProgressView
            data={data} stats={stats} today={today}
            onDelete={(id) => update((d) => ({ sessions: d.sessions.filter((s) => s.id !== id) }))}
          />
        )}
        {view === 'settings' && (
          <SettingsView
            data={data}
            onPreferences={(p) => update((d) => ({ preferences: { ...d.preferences, ...p } }))}
            onBackedUp={() => update(() => ({ lastBackup: new Date().toISOString() }))}
            onRestore={(backup) => update(() => backup)}
            onReset={() => { reset(); go('today'); }}
            installPrompt={installPrompt} onInstall={install}
          />
        )}
      </main>

      {form && (
        <SessionForm
          book={form.book} progress={data.progress[form.book.id]} initialMinutes={form.minutes} timed={form.timed}
          onSave={saveSession} onClose={() => setForm(null)}
        />
      )}
    </div>
  );
};

export default App;
