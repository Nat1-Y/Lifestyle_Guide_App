# MindRead - Application Flow & Architecture 🗺️

## Visual Application Flow

image -chart

``` chart
┌─────────────────────────────────────────────────────────────────┐
│                        App.jsx (Main Entry)                      │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Check localStorage for user preferences                │    │
│  └────────────────┬───────────────────────────────────────┘    │
│                   │                                              │
│         ┌─────────┴──────────┐                                  │
│         │                    │                                  │
│    No Prefs            Has Prefs                                │
│         │                    │                                  │
└─────────┼────────────────────┼──────────────────────────────────┘
          │                    │
          ▼                    ▼
  ┌───────────────┐    ┌──────────────┐
  │  ONBOARDING   │    │  DASHBOARD   │
  └───────────────┘    └──────────────┘
```

---
now

## 1. Onboarding Flow 🎯

```
Step 1: Time Available
┌─────────────────────────────────────┐
│  How much time do you have?         │
│                                     │
│  ┌─────┐  ┌─────┐  ┌──────┐       │
│  │ 5   │  │ 15  │  │ 30+  │       │
│  │ min │  │ min │  │ min  │       │
│  └─────┘  └─────┘  └──────┘       │
└─────────────────────────────────────┘
              │
              ▼
Step 2: Routine Slot
┌─────────────────────────────────────┐
│  When do you read?                  │
│                                     │
│  ┌────────┐  ┌────────┐           │
│  │☕ Morn │  │💼 Comm │           │
│  └────────┘  └────────┘           │
│  ┌────────┐  ┌────────┐           │
│  │🥗 Lunc │  │🌙 Bed  │           │
│  └────────┘  └────────┘           │
└─────────────────────────────────────┘
              │
              ▼
Step 3: Mood/Goal
┌─────────────────────────────────────┐
│  What's your vibe today?            │
│                                     │
│  ┌────┐ ┌────┐ ┌────┐             │
│  │🧠  │ │✅  │ │📈  │             │
│  │Focs│ │Habs│ │Bizz│             │
│  └────┘ └────┘ └────┘             │
│  ┌────┐ ┌────┐ ┌────┐             │
│  │✨  │ │🎨  │ │📖  │             │
│  │Psyc│ │Crty│ │Ficn│             │
│  └────┘ └────┘ └────┘             │
└─────────────────────────────────────┘
              │
              ▼
Step 4: Format
┌─────────────────────────────────────┐
│  How do you prefer to learn?        │
│                                     │
│  ┌────────────────────────┐        │
│  │ Quick Key Takeaways    │        │
│  │ Get the essence fast   │        │
│  └────────────────────────┘        │
│  ┌────────────────────────┐        │
│  │ Full Book Tracking     │        │
│  │ Deep reading journey   │        │
│  └────────────────────────┘        │
└─────────────────────────────────────┘
              │
              ▼
        Save to localStorage
              │
              ▼
        Go to Dashboard
```

---

## 2. Dashboard Layout 📊

```
┌─────────────────────────────────────────────────────────────────┐
│  Header                                                          │
│  ┌──────────────┐                           ┌────┐  ┌────────┐ │
│  │ MindRead     │                           │🔥 3│  │Library │ │
│  │ Daily micro- │                           │days│  │        │ │
│  │ learning     │                           └────┘  └────────┘ │
│  └──────────────┘                                               │
├─────────────────────────────────────────────────────────────────┤
│  Stats Bar                                                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐              │
│  │ ⏱️  125    │  │ 🔥  5      │  │ ✓  3       │              │
│  │ minutes    │  │ longest    │  │ completed  │              │
│  └────────────┘  └────────────┘  └────────────┘              │
├─────────────────────────────────────────────────────────────────┤
│  Today's Pick                              [🔀 Not My Vibe]    │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │  ┌──────┐  ATOMIC HABITS                                │  │
│  │  │      │  by James Clear                                │  │
│  │  │ Book │  ⏱️ 5 min read                                 │  │
│  │  │Cover │                                                 │  │
│  │  │      │  💡 Why this book:                             │  │
│  │  └──────┘  Perfect for building sustainable routines...  │  │
│  │                                                           │  │
│  │  Description...                                           │  │
│  │                                                           │  │
│  │  💡 3 Key Takeaways:                                     │  │
│  │  1. Make habits obvious by designing environment         │  │
│  │  2. Stack new habits onto existing ones                  │  │
│  │  3. Focus on 1% improvements daily                       │  │
│  │                                                           │  │
│  │  [▶️ Start Reading Session]  [+ Add to Library ▼]       │  │
│  │                                                           │  │
│  └─────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│  Quick Actions                                                  │
│  ┌────────────────────────┐  ┌────────────────────────┐       │
│  │ 📚 My Library          │  │ 🔀 Explore More        │       │
│  │ 2 reading · 5 want to  │  │ Discover your next     │       │
│  └────────────────────────┘  └────────────────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Reading Timer Flow ⏱️

```
Click "Start Reading Session"
              │
              ▼
┌─────────────────────────────────────┐
│  Reading Session Modal              │
│  ┌─────────────────────────────┐   │
│  │  Atomic Habits              │   │
│  └─────────────────────────────┘   │
│                                     │
│       ┌───────────────┐            │
│       │               │            │
│       │   ┌───────┐   │            │
│       │   │       │   │            │
│       │   │ 05:32 │   │  ← Circular│
│       │   │       │   │    Progress│
│       │   └───────┘   │            │
│       │               │            │
│       └───────────────┘            │
│                                     │
│       Goal: 15 min                 │
│       ═══════════════ 37%          │
│                                     │
│       ┌───┐      ┌───┐            │
│       │ ▶️ │      │🔊 │            │
│       └───┘      └───┘            │
│      Play/Pause  Sound            │
│                                     │
│  [✓ Mark Session Complete]         │
└─────────────────────────────────────┘
              │
              ▼
        Save Session
              │
              ▼
    Update Streak Data
              │
              ▼
    Close Modal → Dashboard
```

---

## 4. Library Management Flow 📚

```
Click "Library" in header
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│  Library View                                [← Back]        │
│                                                              │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │📖 Reading  │ │🔖 Want to  │ │✓ Completed │             │
│  │   Now (2)  │ │   Read (5) │ │      (3)   │             │
│  └────────────┘ └────────────┘ └────────────┘             │
│       ▲                                                      │
│       │ (Active Tab)                                        │
│  ┌────────────────────────────────────────────────────┐    │
│  │                                              [🗑️]  │    │
│  │  ┌───┐  DEEP WORK                                  │    │
│  │  │   │  by Cal Newport                              │    │
│  │  │img│  Rules for focused success...                │    │
│  │  │   │                                               │    │
│  │  └───┘  ┌────────────────────────────────────┐     │    │
│  │         │ ✏️ My Takeaway Note                │     │    │
│  │         │                                     │     │    │
│  │         │ "Schedule deep work blocks and     │     │    │
│  │         │  treat them as sacred..."          │     │    │
│  │         │                           [Edit]   │     │    │
│  │         └────────────────────────────────────┘     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  [Another book card...]                            │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Data Flow Architecture 🔄

```
┌─────────────────────────────────────────────────────────────┐
│                     React Components                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Onboarding│  │Dashboard │  │BookCard  │  │Library   │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │              │              │          │
└───────┼─────────────┼──────────────┼──────────────┼──────────┘
        │             │              │              │
        └─────────────┴──────────────┴──────────────┘
                              │
                    ┌─────────▼──────────┐
                    │  localStorage.js   │
                    │  (Utility Layer)   │
                    └─────────┬──────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  localStorage │    │booksDatabase │    │  Web Audio   │
│  (Browser)    │    │    (.js)     │    │     API      │
└──────────────┘    └──────────────┘    └──────────────┘
      │                     │                     │
      ▼                     ▼                     ▼
  User Data          Book Metadata         Ambient Sound
  Persistence        (20 books)            Generation
```

---

## 6. State Management Flow 🔄

```
App.jsx State:
├── hasCompletedOnboarding (boolean)
├── userPreferences (object)
└── [Loads from localStorage on mount]

Dashboard.jsx State:
├── currentRecommendation (book object)
├── showTimer (boolean)
├── library (object with 3 shelves)
├── streakData (object)
└── activeView ('home' | 'library')

ReadingTimer.jsx State:
├── isRunning (boolean)
├── elapsedSeconds (number)
└── soundEnabled (boolean)

LibraryView.jsx State:
├── activeTab ('readingNow' | 'wantToRead' | 'completed')
├── editingNote (bookId or null)
└── noteText (string)

Onboarding.jsx State:
├── step (1-4)
└── preferences (object with 4 fields)
```

---

## 7. Component Relationships 🔗

```
App.jsx
  │
  ├── Onboarding.jsx
  │     │
  │     └── [4-step form with icons and validation]
  │
  └── Dashboard.jsx
        │
        ├── BookCard.jsx
        │     │
        │     ├── Book details display
        │     ├── Takeaways list
        │     └── Action buttons (dropdown)
        │
        ├── ReadingTimer.jsx
        │     │
        │     ├── Circular progress SVG
        │     ├── Timer controls
        │     └── Web Audio integration
        │
        └── LibraryView.jsx
              │
              ├── Tab navigation (3 shelves)
              ├── Book cards (smaller format)
              └── Note editing interface
```

---

## 8. Event Flow Examples 🎬

### Example 1: Complete Onboarding
```
1. User lands on app
   → App.jsx checks localStorage
   → No preferences found
   → Render <Onboarding />

2. User selects "15 mins"
   → setPreferences({ ...prev, timeAvailable: 15 })
   → setStep(2)

3. User completes all 4 steps
   → Click "Get Started"
   → onComplete(preferences)
   → saveUserPreferences(preferences)
   → setHasCompletedOnboarding(true)
   → App.jsx renders <Dashboard />
```

### Example 2: Shuffle Recommendation
```
1. User clicks "Not My Vibe"
   → handleShuffle()
   → getRecommendation(preferences)
   → Filter books by mood, time, slot, format
   → Return random book (avoid duplicate)
   → setCurrentRecommendation(newBook)
   → UI re-renders with new book
```

### Example 3: Complete Reading Session
```
1. User clicks "Start Reading Session"
   → setShowTimer(true)
   → Render <ReadingTimer /> modal

2. User clicks play button
   → setIsRunning(true)
   → Start interval (setElapsedSeconds + 1 per second)
   → Update circular progress SVG

3. User enables sound
   → setSoundEnabled(true)
   → Create AudioContext
   → Start oscillator (220Hz sine wave)

4. User clicks "Mark Complete" (after 1+ min)
   → saveReadingSession({ bookId, minutes, ... })
   → updateStreakData() logic:
      - Check if today already counted
      - If yesterday: increment streak
      - If gap: reset streak to 1
      - Update totalMinutes, totalSessions
   → onComplete(session)
   → setShowTimer(false)
   → Dashboard refreshes streak display
```

### Example 4: Add Book to Library
```
1. User clicks "Add to Library"
   → setShowActions(true)
   → Display dropdown menu

2. User selects "Reading Now"
   → onAddToLibrary(book.id, 'readingNow')
   → addToLibrary(book.id, 'readingNow')
   → Remove from other shelves
   → Add to readingNow array
   → saveUserLibrary(updatedLibrary)
   → setLibrary(updatedLibrary)
   → BookCard shows "📖 Reading" badge
```

### Example 5: Write Takeaway Note
```
1. User goes to Library
   → setActiveView('library')
   → Render <LibraryView />

2. User clicks "Add Note" on a book
   → setEditingNote(book.id)
   → Load existing note (if any)
   → setNoteText(existingNote)
   → Show textarea

3. User types note (max 280 chars)
   → onChange updates noteText state
   → Character counter shows: "143/280"

4. User clicks "Save"
   → saveNote(book.id, noteText)
   → localStorage: mindread_notes[book.id] = { text, updatedAt }
   → setEditingNote(null)
   → Display saved note with quote styling
```

---

## 9. localStorage Interactions 💾

```
On App Load:
getUserPreferences()
  └─ Check localStorage['mindread_preferences']
     └─ Found: Load Dashboard with preferences
     └─ Not Found: Show Onboarding

On Recommendation:
getRecommendation(preferences)
  └─ Read from booksDatabase.js (in-memory)
     └─ Filter by mood, time, slot, format
     └─ Return matched book

On Library Action:
addToLibrary(bookId, shelf)
  └─ Read localStorage['mindread_library']
     └─ Remove bookId from all shelves
     └─ Add bookId to target shelf
     └─ Save back to localStorage

On Timer Complete:
saveReadingSession(session)
  └─ Read localStorage['mindread_sessions']
     └─ Append new session with timestamp
     └─ Save back to localStorage
  └─ updateStreakData(session)
     └─ Read localStorage['mindread_streak']
        └─ Calculate streak logic
        └─ Update totals
        └─ Save back to localStorage

On Note Save:
saveNote(bookId, note)
  └─ Read localStorage['mindread_notes']
     └─ Update notes[bookId] = { text, updatedAt }
     └─ Save back to localStorage
```

---

## 10. Recommendation Algorithm 🎯

```javascript
function getRecommendation(preferences) {
  let books = [...booksDatabase]; // Start with all 20 books
  
  // Filter by mood
  if (preferences.mood) {
    books = books.filter(book => 
      book.moods.includes(preferences.mood)
    );
  }
  
  // Filter by time available
  if (preferences.timeAvailable) {
    books = books.filter(book => 
      book.timeRequired <= preferences.timeAvailable
    );
  }
  
  // Filter by routine slot
  if (preferences.routineSlot) {
    books = books.filter(book => 
      book.routineSlots.includes(preferences.routineSlot)
    );
  }
  
  // Filter by format preference
  if (preferences.format) {
    books = books.filter(book => 
      book.format === preferences.format
    );
  }
  
  // Return random book from filtered results
  if (books.length > 0) {
    return books[Math.floor(Math.random() * books.length)];
  }
  
  // Fallback: any book if filters too strict
  return booksDatabase[Math.floor(Math.random() * booksDatabase.length)];
}
```

---

## 11. Streak Calculation Logic 🔥

```javascript
function updateStreakData(session) {
  const streak = getStreakData();
  const today = new Date().toDateString(); // e.g., "Thu Nov 29 2024"
  
  // Check if already counted today
  if (streak.lastSessionDate !== today) {
    
    // Get yesterday's date
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    
    if (streak.lastSessionDate === yesterdayStr) {
      // Consecutive day: increment streak
      streak.currentStreak += 1;
    } else if (streak.lastSessionDate) {
      // Gap detected: reset streak
      streak.currentStreak = 1;
    } else {
      // First session ever
      streak.currentStreak = 1;
    }
    
    // Update last session date
    streak.lastSessionDate = today;
  }
  
  // Update totals (even if already counted today)
  streak.totalMinutes += session.minutes;
  streak.totalSessions += 1;
  
  // Update personal best
  if (streak.currentStreak > streak.longestStreak) {
    streak.longestStreak = streak.currentStreak;
  }
  
  // Save back to localStorage
  localStorage.setItem('mindread_streak', JSON.stringify(streak));
  
  return streak;
}
```

---

## 12. Performance Optimizations ⚡

```
Build Optimizations:
├── Code splitting (vendor, icons chunks)
├── Minification with esbuild
├── Tree shaking unused code
├── CSS purging (Tailwind)
└── Gzip compression (81.97KB)

Runtime Optimizations:
├── localStorage caching (no API calls)
├── Component memoization (where needed)
├── Lazy loading images
├── Debounced search (future feature)
└── Virtual scrolling (for large lists)

User Experience:
├── Instant page loads (no server)
├── Offline-first (localStorage)
├── Smooth transitions (CSS)
├── Optimistic UI updates
└── Progressive enhancement
```

---

## Summary: Complete Flow 🎯

```
1. User visits app
   ↓
2. No preferences → Show Onboarding (4 steps)
   ↓
3. Complete quiz → Save to localStorage
   ↓
4. Load Dashboard with personalized recommendation
   ↓
5. User starts reading session → Timer runs → Complete
   ↓
6. Update streak (🔥) and total minutes
   ↓
7. User adds book to Library → Save to localStorage
   ↓
8. User writes takeaway note → Save to localStorage
   ↓
9. User returns next day → Streak continues!
   ↓
10. Shuffle recommendations, build habit, learn daily 📚✨
```

---

**This architecture enables:**
- ✅ Instant performance (no server calls)
- ✅ Offline-first experience
- ✅ Clean component hierarchy
- ✅ Maintainable code structure
- ✅ Scalable feature additions

**All data flows through localStorage utilities, keeping components clean and testable!**
