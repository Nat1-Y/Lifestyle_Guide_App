# MindRead - Developer Quick Reference 🚀

## Quick Commands

```bash
# Development
npm run dev              # Start dev server (localhost:5173)
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run oxlint

# Deployment
vercel                  # Deploy to Vercel
netlify deploy --prod   # Deploy to Netlify
gh-pages -d dist        # Deploy to GitHub Pages
```

---

## Project Structure at a Glance

```
src/
├── components/          # React UI components
│   ├── Onboarding.jsx      (8.1KB) - Quiz
│   ├── Dashboard.jsx       (6.7KB) - Main view
│   ├── BookCard.jsx        (5.7KB) - Book details
│   ├── ReadingTimer.jsx    (6.8KB) - Timer modal
│   └── LibraryView.jsx     (9.2KB) - Library
├── data/
│   └── booksDatabase.js    (16KB) - 20 books
├── utils/
│   └── localStorage.js     (4KB) - Persistence
├── App.jsx                 (921B) - Main app
└── index.css              (328B) - Styles
```

---

## Key Files to Edit

### Add More Books
**File:** `src/data/booksDatabase.js`

```javascript
{
  id: 21,
  title: "Your Book",
  author: "Author Name",
  cover: "https://images.unsplash.com/...",
  description: "Brief description",
  timeRequired: 15, // minutes
  moods: ["focus", "practical"],
  routineSlots: ["morning-coffee"],
  format: "takeaways",
  takeaways: ["Point 1", "Point 2", "Point 3"],
  whyItFits: "Why this book..."
}
```

### Change Colors
**File:** `tailwind.config.js`

```javascript
colors: {
  'warm-white': '#FAF8F5',  // Background
  'charcoal': '#2C2C2C',    // Text
  'amber': '#D4A574',       // Primary
  'sage': '#A8B5A0',        // Secondary
}
```

### Adjust Timer Sound
**File:** `src/components/ReadingTimer.jsx` (line ~40)

```javascript
oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
// Change 220 to different frequency (Hz)
// 220 = A3, 440 = A4, 880 = A5
```

---

## localStorage Keys

```javascript
mindread_preferences  // User quiz answers
mindread_library      // Book shelves
mindread_sessions     // Reading history
mindread_streak       // Streak data
mindread_notes        // Book notes
```

**Clear all data:**
```javascript
localStorage.clear();
// Or open DevTools > Application > Local Storage > Clear
```

---

## Common Tasks

### Reset Onboarding
```javascript
// In browser console:
localStorage.removeItem('mindread_preferences');
// Refresh page
```

### Add Book to Multiple Moods
```javascript
moods: ["focus", "habits", "psychology"]
// Book will appear for any of these moods
```

### Change Time Requirement
```javascript
timeRequired: 5   // Shows for 5, 15, 30+ minute slots
timeRequired: 20  // Shows only for 15 and 30+ slots
timeRequired: 35  // Shows only for 30+ slot
```

### Add New Routine Slot
**File:** `src/components/Onboarding.jsx` (Step 2)

```javascript
const routineOptions = [
  // ... existing options
  { 
    value: 'afternoon-break', 
    label: 'Afternoon Break', 
    icon: Coffee // or any Lucide icon
  }
];
```

Then add to books:
```javascript
routineSlots: ["morning-coffee", "afternoon-break"]
```

---

## Component Props

### BookCard
```jsx
<BookCard
  book={bookObject}           // Required
  onAddToLibrary={fn}         // (bookId, shelf) => void
  onStartReading={fn}         // () => void
  library={libraryObject}     // { readingNow: [], ... }
/>
```

### ReadingTimer
```jsx
<ReadingTimer
  book={bookObject}           // Required
  onClose={fn}                // () => void
  onComplete={fn}             // (session) => void
/>
```

### LibraryView
```jsx
<LibraryView
  library={libraryObject}     // Required
  onBack={fn}                 // () => void
  onUpdateLibrary={fn}        // (newLibrary) => void
/>
```

---

## Utility Functions

### Recommendations
```javascript
import { getRecommendation } from './data/booksDatabase';

const book = getRecommendation({
  timeAvailable: 15,
  routineSlot: 'morning-coffee',
  mood: 'focus',
  format: 'takeaways'
});
```

### Library Management
```javascript
import { 
  addToLibrary, 
  removeFromLibrary,
  getUserLibrary 
} from './utils/localStorage';

// Add book to shelf
addToLibrary(bookId, 'readingNow');

// Remove from all shelves
removeFromLibrary(bookId);

// Get current library
const library = getUserLibrary();
// Returns: { readingNow: [], wantToRead: [], completed: [] }
```

### Streak Tracking
```javascript
import { 
  getStreakData, 
  saveReadingSession 
} from './utils/localStorage';

// Save a session
saveReadingSession({
  bookId: 1,
  bookTitle: "Atomic Habits",
  minutes: 15,
  seconds: 900
});

// Get current streak
const streak = getStreakData();
// Returns: { currentStreak, longestStreak, totalMinutes, ... }
```

### Notes
```javascript
import { 
  saveNote, 
  getBookNote 
} from './utils/localStorage';

// Save a note
saveNote(bookId, "My key takeaway...");

// Get a note
const note = getBookNote(bookId);
// Returns: string or empty string
```

---

## Tailwind Classes Reference

### Common Patterns
```css
/* Card */
.bg-white .rounded-lg .shadow-sm .border .border-gray-200

/* Button Primary */
.bg-amber .text-white .px-6 .py-3 .rounded-lg .hover:bg-amber/90

/* Button Secondary */
.border .border-gray-300 .hover:border-amber .hover:bg-amber/5

/* Accent Box */
.bg-amber/5 .border-l-4 .border-amber .p-4 .rounded-lg

/* Modal Overlay */
.fixed .inset-0 .bg-black/50 .backdrop-blur-sm .z-50
```

---

## Debugging Tips

### Component Not Re-rendering?
```javascript
// Add console.log to track state changes
useEffect(() => {
  console.log('State updated:', someState);
}, [someState]);
```

### localStorage Not Saving?
```javascript
// Check if data is being saved
const data = localStorage.getItem('mindread_preferences');
console.log('Stored data:', JSON.parse(data));
```

### Timer Not Working?
```javascript
// Check if interval is being cleared
useEffect(() => {
  return () => {
    if (intervalRef.current) {
      console.log('Cleaning up interval');
      clearInterval(intervalRef.current);
    }
  };
}, []);
```

### Recommendation Not Matching?
```javascript
// Log the filtering process
const filtered = booksDatabase.filter(book => {
  const matchesMood = book.moods.includes(preferences.mood);
  console.log(book.title, 'matches mood?', matchesMood);
  return matchesMood;
});
```

---

## Performance Tips

### Optimize Images
```javascript
// Use WebP format for better compression
cover: "https://images.unsplash.com/photo-...?fm=webp&w=400"
```

### Lazy Load Heavy Components
```javascript
import { lazy, Suspense } from 'react';

const LibraryView = lazy(() => import('./components/LibraryView'));

<Suspense fallback={<div>Loading...</div>}>
  <LibraryView />
</Suspense>
```

### Memoize Expensive Calculations
```javascript
import { useMemo } from 'react';

const filteredBooks = useMemo(() => {
  return booksDatabase.filter(/* ... */);
}, [preferences]);
```

---

## Common Customizations

### Change Font
**File:** `index.html`

```html
<!-- Add Google Font -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
```

**File:** `tailwind.config.js`

```javascript
fontFamily: {
  'serif': ['Playfair Display', 'Georgia', 'serif'],
}
```

### Add Dark Mode
**File:** `tailwind.config.js`

```javascript
export default {
  darkMode: 'class', // Enable dark mode
  // ...
}
```

**File:** `index.css`

```css
@media (prefers-color-scheme: dark) {
  body {
    @apply bg-charcoal text-warm-white;
  }
}
```

### Add Analytics
**File:** `src/main.jsx`

```javascript
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');
ReactGA.send({ 
  hitType: "pageview", 
  page: window.location.pathname 
});
```

---

## Environment Variables

Create `.env.local`:

```bash
VITE_API_URL=https://api.example.com
VITE_APP_NAME=MindRead
VITE_ANALYTICS_ID=G-XXXXXXXXXX
```

Access in code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;
```

---

## Deployment Checklist

```bash
# 1. Build the project
npm run build

# 2. Test production build locally
npm run preview

# 3. Check for errors
# Open localhost:4173 and test all features

# 4. Deploy
vercel
# or
netlify deploy --prod
# or
gh-pages -d dist

# 5. Verify deployment
# Test live URL in multiple browsers
```

---

## Troubleshooting

### "Module not found" Error
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Classes Not Working
```bash
# Restart dev server
# Press Ctrl+C
npm run dev
```

### Build Fails
```bash
# Check for syntax errors
npm run lint

# Clean build cache
rm -rf dist
npm run build
```

### localStorage Not Persisting
```javascript
// Check browser settings
// Ensure "Block third-party cookies" is off
// Try in incognito mode
```

---

## Keyboard Shortcuts

```
Dev Server:
h         Show help
r         Restart server
u         Update dependencies
o         Open in browser
q         Quit

Browser DevTools:
F12       Open DevTools
Ctrl+Shift+I   Inspect element
Ctrl+Shift+C   Select element
Ctrl+Shift+J   Console
```

---

## Useful Browser Console Commands

```javascript
// Get all books
console.table(booksDatabase);

// Get user preferences
console.log(JSON.parse(localStorage.getItem('mindread_preferences')));

// Get library
console.log(JSON.parse(localStorage.getItem('mindread_library')));

// Get streak data
console.log(JSON.parse(localStorage.getItem('mindread_streak')));

// Clear all data
Object.keys(localStorage)
  .filter(key => key.startsWith('mindread_'))
  .forEach(key => localStorage.removeItem(key));

// Force re-render by clearing preferences
localStorage.removeItem('mindread_preferences');
location.reload();
```

---

## VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native snippets** - Quick component creation
- **Tailwind CSS IntelliSense** - Class autocomplete
- **Prettier** - Code formatting
- **ESLint** - Code linting
- **Auto Rename Tag** - Rename paired tags
- **Path Intellisense** - File path autocomplete

---

## Git Workflow

```bash
# Initial commit
git init
git add .
git commit -m "Initial commit: MindRead app"

# Create GitHub repo and push
git remote add origin https://github.com/username/mindread.git
git branch -M main
git push -u origin main

# Feature branches
git checkout -b feature/new-books
# Make changes
git add .
git commit -m "Add 10 new books to database"
git push origin feature/new-books
```

---

## Package Updates

```bash
# Check for outdated packages
npm outdated

# Update specific package
npm update react react-dom

# Update all packages (carefully!)
npm update

# Check for security vulnerabilities
npm audit
npm audit fix
```

---

## Resources

### Official Docs
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind: https://tailwindcss.com
- Lucide Icons: https://lucide.dev

### Community
- Stack Overflow: Tag with `react`, `vite`, `tailwindcss`
- Discord: React, Tailwind CSS servers
- GitHub Issues: For bug reports

### Learning
- React Beta Docs (best resource)
- Tailwind Play (live editor)
- Vite Guide (performance tips)

---

## Quick Reference Card

```
COMMANDS           DESCRIPTION
npm run dev        Start development
npm run build      Build production
npm run preview    Test build locally

FILES TO EDIT      PURPOSE
booksDatabase.js   Add/modify books
tailwind.config.js Change colors/fonts
Onboarding.jsx     Modify quiz steps
Dashboard.jsx      Change main layout

LOCALSTORAGE       STORES
mindread_preferences  Quiz answers
mindread_library      Book shelves
mindread_streak       Daily streaks
mindread_notes        Takeaway notes

PORTS             USAGE
5173              Dev server
4173              Preview server
```

---

**Save this file for quick reference during development!** 📚✨
