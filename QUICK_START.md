# MindRead - Quick Start Guide 🚀

## What You Just Built

MindRead is a fully functional daily book recommendation and micro-learning habit tracker with:

- ✅ Interactive 4-step onboarding quiz
- ✅ Smart book recommendations based on your lifestyle
- ✅ 20 curated books with actionable takeaways
- ✅ Reading timer with ambient sounds
- ✅ Streak tracking system
- ✅ Personal library with 3 shelves
- ✅ Note-taking for each book
- ✅ Beautiful, calm editorial design
- ✅ Full localStorage persistence
- ✅ Mobile-responsive layout

## Running the App

The development server is already running at:
**http://localhost:5173/**

Open this URL in your browser to see MindRead in action!

## First Time Experience

1. **Complete the Onboarding**: Answer 4 quick questions about your reading preferences
2. **Get Your First Recommendation**: See your personalized "Today's Pick"
3. **Start a Reading Session**: Click "Start Reading Session" to try the focus timer
4. **Add to Library**: Save books to your personal shelves
5. **Build Your Streak**: Complete daily sessions to build your reading streak 🔥

## Project Structure

```
mindread/
├── src/
│   ├── components/
│   │   ├── Onboarding.jsx      # 4-step personalization quiz
│   │   ├── Dashboard.jsx        # Main app with recommendations
│   │   ├── BookCard.jsx         # Book display with takeaways
│   │   ├── ReadingTimer.jsx     # Focus timer with sounds
│   │   └── LibraryView.jsx      # Library management
│   ├── data/
│   │   └── booksDatabase.js     # 20 curated books
│   ├── utils/
│   │   └── localStorage.js      # Data persistence
│   ├── App.jsx                  # Main app logic
│   └── index.css                # Tailwind styles
└── package.json
```

## Key Features to Try

### 1. Onboarding Quiz
- Select time available (5, 15, or 30+ minutes)
- Choose your routine slot (morning, commute, lunch, bedtime)
- Pick your current mood/goal
- Select format preference

### 2. Daily Recommendations
- Get a personalized book recommendation
- See 3 actionable key takeaways
- Understand why it fits your lifestyle
- Click "Not My Vibe" to shuffle to another book

### 3. Reading Timer
- Start a focused reading session
- Watch the circular progress indicator
- Toggle ambient sound for focus
- Track your time automatically
- Complete sessions to build streaks

### 4. Library Management
- Three shelves: Reading Now, Want to Read, Completed
- Add books with one click
- Write 1-sentence takeaway notes
- Remove books anytime

### 5. Streak Tracking
- Daily streak counter (🔥 icon in header)
- Total minutes learned
- Books completed count
- Automatic progress tracking

## Customization Ideas

### Add More Books
Edit `src/data/booksDatabase.js` to add your own books:

```javascript
{
  id: 21,
  title: "Your Book Title",
  author: "Author Name",
  cover: "image-url",
  description: "Brief description",
  timeRequired: 15,
  moods: ["focus", "practical"],
  routineSlots: ["morning-coffee"],
  format: "takeaways",
  takeaways: [
    "Takeaway 1",
    "Takeaway 2",
    "Takeaway 3"
  ],
  whyItFits: "Why this book is perfect for..."
}
```

### Customize Colors
Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  'warm-white': '#FAF8F5',  // Background
  'charcoal': '#2C2C2C',    // Text
  'amber': '#D4A574',       // Primary accent
  'sage': '#A8B5A0',        // Secondary accent
}
```

### Adjust Timer Sounds
Modify the oscillator settings in `src/components/ReadingTimer.jsx`:

```javascript
oscillator.frequency.setValueAtTime(220, audioContext.currentTime); // Change frequency
gainNode.gain.setValueAtTime(0.05, audioContext.currentTime); // Adjust volume
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Browser Storage

MindRead uses localStorage to persist:
- User preferences from onboarding
- Personal library (3 shelves)
- Reading sessions history
- Streak data
- Book notes

**To reset everything**: Open browser DevTools > Application > Local Storage > Clear

## Next Steps

### Immediate Enhancements
1. Add more books to the database
2. Customize the color scheme
3. Adjust timer default durations
4. Add more mood/goal categories

### Future Features
- Backend integration (Supabase/Firebase)
- User authentication
- Cloud sync across devices
- Social features (share takeaways)
- Reading goals and challenges
- Book search and filtering
- Integration with book APIs
- Weekly/monthly reports
- Export reading history

## Troubleshooting

### App won't load
- Check if dev server is running (should see "VITE ready" message)
- Clear browser cache and localStorage
- Try a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Books not appearing
- Check browser console for errors
- Verify `booksDatabase.js` is properly formatted
- Clear localStorage and restart onboarding

### Timer not working
- Check browser console for Web Audio API errors
- Some browsers require user interaction before playing audio
- Try clicking the sound toggle after starting timer

### Styles not applying
- Run `npm install` again to ensure Tailwind is installed
- Check that `index.css` imports are correct
- Restart the dev server

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag the 'dist' folder to Netlify Drop
```

### Deploy to GitHub Pages
```bash
npm run build
# Push 'dist' folder to gh-pages branch
```

## Support & Resources

- Vite Documentation: https://vitejs.dev/
- React Documentation: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- Lucide Icons: https://lucide.dev/

---

**Happy Reading! 📚✨**

Build something amazing with MindRead and develop your mind one book at a time.
