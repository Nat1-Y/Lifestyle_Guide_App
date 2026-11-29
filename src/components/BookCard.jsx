import { useState } from 'react';
import { Clock, Plus, Check, BookmarkPlus, Play, Lightbulb } from 'lucide-react';

const BookCard = ({ book, onAddToLibrary, onStartReading, library }) => {
  const [showActions, setShowActions] = useState(false);

  const isInLibrary = (shelf) => {
    return library[shelf]?.includes(book.id);
  };

  const getShelfStatus = () => {
    if (isInLibrary('readingNow')) return 'readingNow';
    if (isInLibrary('wantToRead')) return 'wantToRead';
    if (isInLibrary('completed')) return 'completed';
    return null;
  };

  const shelfStatus = getShelfStatus();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="md:flex">
        {/* Book cover */}
        <div className="md:w-64 h-64 md:h-auto bg-gradient-to-br from-amber/20 to-sage/20 flex-shrink-0">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-8">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h3 className="text-3xl font-serif text-charcoal mb-2">{book.title}</h3>
              <p className="text-gray-600 mb-1">by {book.author}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{book.timeRequired} min read</span>
              </div>
            </div>

            {/* Library status badge */}
            {shelfStatus && (
              <div className="ml-4 px-3 py-1 rounded-full text-xs font-medium bg-amber/10 text-amber border border-amber/20">
                {shelfStatus === 'readingNow' && '📖 Reading'}
                {shelfStatus === 'wantToRead' && '🔖 Want to Read'}
                {shelfStatus === 'completed' && '✓ Completed'}
              </div>
            )}
          </div>

          {/* Why it fits */}
          <div className="bg-amber/5 rounded-lg p-4 mb-4 border-l-4 border-amber">
            <p className="text-sm font-medium text-charcoal">
              <span className="text-amber">Why this book: </span>
              {book.whyItFits}
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-700 mb-6 leading-relaxed">{book.description}</p>

          {/* Key takeaways */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-5 h-5 text-amber" />
              <h4 className="font-serif text-lg text-charcoal">3 Key Takeaways</h4>
            </div>
            <ul className="space-y-2">
              {book.takeaways.map((takeaway, index) => (
                <li key={index} className="flex gap-3 text-sm text-gray-700">
                  <span className="text-amber font-bold flex-shrink-0">{index + 1}.</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onStartReading}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-amber text-white hover:bg-amber/90 transition-colors font-medium"
            >
              <Play className="w-5 h-5" />
              Start Reading Session
            </button>

            {!shelfStatus && (
              <div className="relative">
                <button
                  onClick={() => setShowActions(!showActions)}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-300 hover:border-amber hover:bg-amber/5 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add to Library
                </button>

                {showActions && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2 min-w-[200px] z-10">
                    <button
                      onClick={() => {
                        onAddToLibrary(book.id, 'readingNow');
                        setShowActions(false);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                    >
                      <BookmarkPlus className="w-4 h-4 text-amber" />
                      Reading Now
                    </button>
                    <button
                      onClick={() => {
                        onAddToLibrary(book.id, 'wantToRead');
                        setShowActions(false);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4 text-sage" />
                      Want to Read
                    </button>
                    <button
                      onClick={() => {
                        onAddToLibrary(book.id, 'completed');
                        setShowActions(false);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 text-green-600" />
                      Completed
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
