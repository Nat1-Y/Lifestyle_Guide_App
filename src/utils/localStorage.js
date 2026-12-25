const KEYS = {
  preferences: 'mindread_preferences',
  library: 'mindread_library',
  sessions: 'mindread_sessions',
  notes: 'mindread_notes',
  customBooks: 'mindread_custom_books',
  progress: 'mindread_progress',
  dailyPick: 'mindread_daily_pick',
  timer: 'mindread_timer',
  lastBackup: 'mindread_last_backup',
};

export const SHELVES = ['readingNow', 'wantToRead', 'completed'];
const LEGACY_STREAK_KEY = 'mindread_streak'; // streaks are now worked out from sessions

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const asList = (v) => (Array.isArray(v) ? v : []);
const asObject = (v) => (isObject(v) ? v : {});
const asText = (v) => (typeof v === 'string' ? v : '');
const positive = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : null);

const normalizePreferences = (p) => {
  if (!isObject(p)) return null;
  // Earlier versions stored a single `mood`.
  const moods = Array.isArray(p.moods) ? p.moods : [p.mood];
  return {
    timeAvailable: positive(p.timeAvailable) || 15,
    routineSlot: asText(p.routineSlot) || 'before-bed',
    moods: moods.filter((m) => typeof m === 'string'),
    theme: ['light', 'dark'].includes(p.theme) ? p.theme : 'auto',
    reminderTime: /^\d\d:\d\d$/.test(p.reminderTime) ? p.reminderTime : '20:30',
  };
};

// Every read and every import goes through here, so the UI can trust the shapes.
export const normalize = (raw) => {
  const library = asObject(raw.library);
  const seen = new Set();
  const shelves = {};
  for (const shelf of SHELVES) {
    shelves[shelf] = asList(library[shelf]).filter((id) => {
      if (!['string', 'number'].includes(typeof id) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }

  const notes = {};
  for (const [id, n] of Object.entries(asObject(raw.notes))) {
    if (asText(n?.text)) notes[id] = { text: n.text, updatedAt: asText(n.updatedAt) };
  }

  const progress = {};
  for (const [id, p] of Object.entries(asObject(raw.progress))) {
    if (isObject(p)) progress[id] = { page: positive(p.page) || 0, pages: positive(p.pages) };
  }

  const timer = asObject(raw.timer);
  const pick = asObject(raw.dailyPick);

  return {
    preferences: normalizePreferences(raw.preferences),
    library: shelves,
    sessions: asList(raw.sessions)
      .filter((s) => isObject(s) && positive(s.minutes) && !Number.isNaN(Date.parse(s.timestamp)))
      .map((s) => ({
        id: asText(s.id) || s.timestamp,
        bookId: s.bookId,
        bookTitle: asText(s.bookTitle) || 'Reading',
        minutes: Number(s.minutes),
        timestamp: s.timestamp,
        note: asText(s.note),
      })),
    notes,
    customBooks: asList(raw.customBooks)
      .filter((b) => isObject(b) && asText(b.id) && asText(b.title))
      .map((b) => ({ id: b.id, title: b.title, author: asText(b.author), custom: true })),
    progress,
    dailyPick: asText(pick.date) ? { date: pick.date, id: pick.id ?? null, skipped: asList(pick.skipped) } : null,
    timer: timer.bookId != null
      ? {
          bookId: timer.bookId,
          startedAt: positive(timer.startedAt),
          accumulatedMs: positive(timer.accumulatedMs) || 0,
          goalMinutes: positive(timer.goalMinutes) || 15,
        }
      : null,
    lastBackup: asText(raw.lastBackup) || null,
  };
};

const readKey = (key) => {
  const text = localStorage.getItem(key);
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch {
    // Keep the unreadable text so a later save cannot destroy it.
    try {
      localStorage.setItem(`${key}_unreadable`, text);
    } catch { /* storage full: nothing more to do */ }
    return null;
  }
};

export const loadAll = () =>
  normalize(Object.fromEntries(Object.entries(KEYS).map(([name, key]) => [name, readKey(key)])));

// Throws when the browser refuses the write; the caller tells the user.
export const savePatch = (patch) => {
  for (const [name, value] of Object.entries(patch)) {
    if (!KEYS[name]) throw new Error(`Unknown data: ${name}`);
    if (value === null) localStorage.removeItem(KEYS[name]);
    else localStorage.setItem(KEYS[name], JSON.stringify(value));
  }
};

export const clearAll = () => {
  for (const key of [...Object.values(KEYS), LEGACY_STREAK_KEY]) localStorage.removeItem(key);
};

export const moveBook = (library, bookId, shelf) => {
  const next = {};
  for (const name of SHELVES) next[name] = library[name].filter((id) => id !== bookId);
  if (shelf) next[shelf].push(bookId);
  return next;
};

export const makeBackup = (data) =>
  JSON.stringify({ app: 'mindread', version: 1, exportedAt: new Date().toISOString(), data }, null, 2);

export const parseBackup = (text) => {
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    throw new Error('That file is not a MindRead backup.');
  }
  if (file?.app !== 'mindread' || !isObject(file.data)) {
    throw new Error('That file is not a MindRead backup.');
  }
  const data = normalize(file.data);
  if (!data.preferences) throw new Error('That backup is incomplete, so nothing was changed.');
  return { ...data, timer: null };
};
