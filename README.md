# MindRead 📚

A daily iplifestyle book recommendation and micro-learning habit app designed to help users develop their minds quickly.

## Features

✨ **Smart Onboarding Quiz** 1.app - Personalized book recommendations based on your available time, daily routine, mood, and learning preferences

📖 **Daily Book Recommendations**2.ip - Get a "Today's Pick" tailored to your lifestyle with actionable takeaways

⏱️ **Reading Timer**3.read - Built-in focus timer with ambient sound and session tracking

🔥 **Streak Tracking**4.streak - Track your daily reading streak, total minutes learned, and completed books

📝 **Personal Library** - Organize books into "Reading Now," "Want to Read," and "Completed" shelves

💡 **Action Notes** - Quick 1-sentence takeaway notes for each book to retain what you learn

🎨 **Calm Editorial Design** quick 1 - Clean, distraction-free interface with warm off-white background and thoughtful typography

## Tech Stack

- **Frontend**: React 19 with Vite
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React
- **Data**: Mock database with 20 curated books + localStorage persistence
- **Audio**: Web Audio API for ambient focus sounds

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Onboarding.jsx       # Interactive quiz for personalization
│   ├── Dashboard.jsx         # Main app dashboard with recommendations
│   ├── BookCard.jsx          # Detailed book display with takeaways
│   ├── ReadingTimer.jsx      # Focus timer with ambient sounds
│   └── LibraryView.jsx       # Personal library management
├── data/
│   └── booksDatabase.js      # 20 curated books with metadata
├── utils/
│   └── localStorage.js       # Persistence utilities
├── App.jsx                   # Main app component
├── main.jsx                  # Entry point
└── index.css                 # Tailwind & global styles
```

## Book Database

The app includes 20 carefully curated books across multiple categories:

- **Habits & Productivity**: Atomic Habits, Deep Work, Essentialism
- **Psychology**: Thinking Fast and Slow, Man's Search for Meaning, The Psychology of Money
- **Business**: Range, Shoe Dog, The 4-Hour Workweek, Creativity Inc.
- **Creativity**: The Artist's Way, The War of Art
- **Philosophy**: Meditations, The Daily Stoic, The Power of Now
- **Fiction**: The Midnight Library, The Alchemist
- **Social Skills**: How to Win Friends and Influence People, Influence

Each book includes:
- Time required (5-30+ minutes)
- Mood/goal tags (focus, habits, business, psychology, creativity, fiction)
- Routine slot recommendations (morning coffee, commute, lunch break, before bed)
- 3 actionable key takeaways
- Personalized "why it fits" explanation

## Features in Detail

### Onboarding Quiz
4-step personalization:
1. Daily available reading time
2. Preferred routine slot
3. Current mood/goal
4. Format preference (takeaways vs. full tracking)

### Reading Timer
- Visual circular progress indicator
- Play/pause controls
- Ambient sound toggle using Web Audio API
- Automatic streak tracking
- Minimum 1-minute session to count

### Library Management
- Three shelves: Reading Now, Want to Read, Completed
- Quick add/remove functionality
- Personal 1-sentence takeaway notes per book
- Character limit (280) for concise insights

### Streak System
- Daily streak counter with 🔥 icon
- Total minutes learned
- Longest streak record
- Books completed count

## Design Philosophy

MindRead uses a calm, editorial aesthetic inspired by literary magazines:

- **Colors**: Warm off-white (#FAF8F5), charcoal (#2C2C2C), amber accent (#D4A574), sage green (#A8B5A0)
- **Typography**: Serif headings (Georgia) + sans-serif body (Inter)
- **Layout**: Mobile-first responsive, generous whitespace, distraction-free
- **Interactions**: Subtle hover states, smooth transitions, non-intrusive feedback

## Future Enhancements

Potential features for future versions:

- Backend integration with Supabase for auth and sync
- Social features (share takeaways, friend recommendations)
- Reading goals and challenges
- Book search and filtering
- Integration with Goodreads or Open Library APIs
- Audio book support
- Weekly/monthly reading reports
- Community-curated book lists

## License

MIT

## Author

Built with ❤️ for book lovers and lifelong learners
