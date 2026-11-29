const STORAGE_KEYS = {
  USER_PREFERENCES: 'mindread_preferences',
  USER_LIBRARY: 'mindread_library',
  READING_SESSIONS: 'mindread_sessions',
  STREAK_DATA: 'mindread_streak',
  NOTES: 'mindread_notes'
};

// User preferences from onboarding
export const saveUserPreferences = (preferences) => {
  localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
};

export const getUserPreferences = () => {
  const data = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
  return data ? JSON.parse(data) : null;
};

// User library (reading now, want to read, completed)
export const saveUserLibrary = (library) => {
  localStorage.setItem(STORAGE_KEYS.USER_LIBRARY, JSON.stringify(library));
};

export const getUserLibrary = () => {
  const data = localStorage.getItem(STORAGE_KEYS.USER_LIBRARY);
  return data ? JSON.parse(data) : {
    readingNow: [],
    wantToRead: [],
    completed: []
  };
};

export const addToLibrary = (bookId, shelf) => {
  const library = getUserLibrary();
  
  // Remove from all shelves first
  library.readingNow = library.readingNow.filter(id => id !== bookId);
  library.wantToRead = library.wantToRead.filter(id => id !== bookId);
  library.completed = library.completed.filter(id => id !== bookId);
  
  // Add to specified shelf
  if (!library[shelf].includes(bookId)) {
    library[shelf].push(bookId);
  }
  
  saveUserLibrary(library);
  return library;
};

export const removeFromLibrary = (bookId) => {
  const library = getUserLibrary();
  library.readingNow = library.readingNow.filter(id => id !== bookId);
  library.wantToRead = library.wantToRead.filter(id => id !== bookId);
  library.completed = library.completed.filter(id => id !== bookId);
  saveUserLibrary(library);
  return library;
};

// Reading sessions
export const saveReadingSession = (session) => {
  const sessions = getReadingSessions();
  sessions.push({
    ...session,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem(STORAGE_KEYS.READING_SESSIONS, JSON.stringify(sessions));
  updateStreakData(session);
};

export const getReadingSessions = () => {
  const data = localStorage.getItem(STORAGE_KEYS.READING_SESSIONS);
  return data ? JSON.parse(data) : [];
};

// Streak tracking
export const updateStreakData = (session) => {
  const streak = getStreakData();
  const today = new Date().toDateString();
  
  if (!streak.lastSessionDate || streak.lastSessionDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (streak.lastSessionDate === yesterday.toDateString()) {
      // Continue streak
      streak.currentStreak += 1;
    } else if (streak.lastSessionDate) {
      // Streak broken
      streak.currentStreak = 1;
    } else {
      // First session
      streak.currentStreak = 1;
    }
    
    streak.lastSessionDate = today;
  }
  
  streak.totalMinutes += session.minutes;
  streak.totalSessions += 1;
  
  if (streak.currentStreak > streak.longestStreak) {
    streak.longestStreak = streak.currentStreak;
  }
  
  localStorage.setItem(STORAGE_KEYS.STREAK_DATA, JSON.stringify(streak));
  return streak;
};

export const getStreakData = () => {
  const data = localStorage.getItem(STORAGE_KEYS.STREAK_DATA);
  return data ? JSON.parse(data) : {
    currentStreak: 0,
    longestStreak: 0,
    totalMinutes: 0,
    totalSessions: 0,
    lastSessionDate: null
  };
};

// Book notes
export const saveNote = (bookId, note) => {
  const notes = getNotes();
  notes[bookId] = {
    text: note,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
};

export const getNotes = () => {
  const data = localStorage.getItem(STORAGE_KEYS.NOTES);
  return data ? JSON.parse(data) : {};
};

export const getBookNote = (bookId) => {
  const notes = getNotes();
  return notes[bookId]?.text || '';
};

// Clear all data (for testing/reset)
export const clearAllData = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};
