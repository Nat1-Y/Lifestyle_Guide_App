import { useState, useEffect } from 'react';
import { Shuffle, Clock, Flame, BookOpen, Plus, Check } from 'lucide-react';
import { getRecommendation, booksDatabase } from '../data/booksDatabase';
import { getUserLibrary, addToLibrary, getStreakData } from '../utils/localStorage';
import BookCard from './BookCard';
import ReadingTimer from './ReadingTimer';
import LibraryView from './LibraryView';

const Dashboard = ({ preferences }) => {
  const [currentRecommendation, setCurrentRecommendation] = useState(null);
  const [showTimer, setShowTimer] = useState(false);
  const [library, setLibrary] = useState(getUserLibrary());
  const [streakData, setStreakData] = useState(getStreakData());
  const [activeView, setActiveView] = useState('home');

  useEffect(() => {
    // Get initial recommendation
    if (preferences) {
      const book = getRecommendation(preferences);
      setCurrentRecommendation(book);
    }
  }, [preferences]);

  const handleShuffle = () => {
    const book = getRecommendation(preferences);
    // Make sure we don't get the same book twice in a row
    if (book.id === currentRecommendation?.id && booksDatabase.length > 1) {
      handleShuffle();
    } else {
      setCurrentRecommendation(book);
    }
  };

  const handleAddToLibrary = (bookId, shelf) => {
    const updatedLibrary = addToLibrary(bookId, shelf);
    setLibrary(updatedLibrary);
  };

  const handleTimerComplete = (session) => {
    setStreakData(getStreakData());
    setShowTimer(false);
  };

  if (activeView === 'library') {
    return (
      <LibraryView
        library={library}
        onBack={() => setActiveView('home')}
        onUpdateLibrary={setLibrary}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-serif text-charcoal">MindRead</h1>
            <p className="text-sm text-gray-600">Daily micro-learning habit</p>
          </div>
          
          {/* Streak indicator */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="flex items-center gap-2 text-amber">
                <Flame className="w-5 h-5" />
                <span className="font-bold text-lg">{streakData.currentStreak}</span>
              </div>
              <p className="text-xs text-gray-600">day streak</p>
            </div>
            
            <button
              onClick={() => setActiveView('library')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:border-amber transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              <span className="hidden md:inline">Library</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <Clock className="w-6 h-6 mx-auto mb-2 text-sage" />
            <div className="text-2xl font-bold text-charcoal">{streakData.totalMinutes}</div>
            <div className="text-xs text-gray-600">minutes learned</div>
          </div>
          
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <Flame className="w-6 h-6 mx-auto mb-2 text-amber" />
            <div className="text-2xl font-bold text-charcoal">{streakData.longestStreak}</div>
            <div className="text-xs text-gray-600">longest streak</div>
          </div>
          
          <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
            <Check className="w-6 h-6 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-charcoal">{library.completed.length}</div>
            <div className="text-xs text-gray-600">books completed</div>
          </div>
        </div>

        {/* Today's Pick */}
        {currentRecommendation && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-3xl font-serif text-charcoal mb-1">Today's Pick</h2>
                <p className="text-gray-600">Curated just for you</p>
              </div>
              
              <button
                onClick={handleShuffle}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:border-amber hover:bg-amber/5 transition-all"
              >
                <Shuffle className="w-5 h-5" />
                <span>Not My Vibe</span>
              </button>
            </div>

            <BookCard
              book={currentRecommendation}
              onAddToLibrary={handleAddToLibrary}
              onStartReading={() => setShowTimer(true)}
              library={library}
            />
          </div>
        )}

        {/* Reading Timer Modal */}
        {showTimer && currentRecommendation && (
          <ReadingTimer
            book={currentRecommendation}
            onClose={() => setShowTimer(false)}
            onComplete={handleTimerComplete}
          />
        )}

        {/* Quick actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => setActiveView('library')}
            className="p-6 rounded-lg border-2 border-dashed border-gray-300 hover:border-amber hover:bg-amber/5 transition-all text-left"
          >
            <BookOpen className="w-8 h-8 mb-3 text-amber" />
            <div className="text-xl font-serif mb-1">My Library</div>
            <div className="text-sm text-gray-600">
              {library.readingNow.length} reading now · {library.wantToRead.length} want to read
            </div>
          </button>

          <button
            onClick={handleShuffle}
            className="p-6 rounded-lg border-2 border-dashed border-gray-300 hover:border-sage hover:bg-sage/5 transition-all text-left"
          >
            <Shuffle className="w-8 h-8 mb-3 text-sage" />
            <div className="text-xl font-serif mb-1">Explore More</div>
            <div className="text-sm text-gray-600">
              Discover your next favorite book
            </div>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
