import { useState } from 'react';
import { ArrowLeft, BookOpen, Bookmark, CheckCircle, Edit3, Save, Trash2 } from 'lucide-react';
import { booksDatabase } from '../data/booksDatabase';
import { removeFromLibrary, saveNote, getBookNote } from '../utils/localStorage';

const LibraryView = ({ library, onBack, onUpdateLibrary }) => {
  const [activeTab, setActiveTab] = useState('readingNow');
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState('');

  const tabs = [
    { id: 'readingNow', label: 'Reading Now', icon: BookOpen, count: library.readingNow.length },
    { id: 'wantToRead', label: 'Want to Read', icon: Bookmark, count: library.wantToRead.length },
    { id: 'completed', label: 'Completed', icon: CheckCircle, count: library.completed.length }
  ];

  const getBooksForShelf = (shelf) => {
    return library[shelf].map(id => booksDatabase.find(book => book.id === id)).filter(Boolean);
  };

  const handleRemoveBook = (bookId) => {
    const updatedLibrary = removeFromLibrary(bookId);
    onUpdateLibrary(updatedLibrary);
  };

  const handleEditNote = (bookId) => {
    const existingNote = getBookNote(bookId);
    setNoteText(existingNote);
    setEditingNote(bookId);
  };

  const handleSaveNote = (bookId) => {
    saveNote(bookId, noteText);
    setEditingNote(null);
    setNoteText('');
  };

  const currentBooks = getBooksForShelf(activeTab);

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-charcoal transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          
          <h1 className="text-3xl font-serif text-charcoal mb-2">My Library</h1>
          <p className="text-gray-600">Your personal collection and reading notes</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-amber text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-amber'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Books grid */}
        {currentBooks.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-serif text-charcoal mb-2">No books yet</h3>
            <p className="text-gray-600 mb-6">
              {activeTab === 'readingNow' && "Start adding books you're currently reading"}
              {activeTab === 'wantToRead' && "Save books you want to read later"}
              {activeTab === 'completed' && "Mark books as completed to track your progress"}
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 rounded-lg bg-amber text-white hover:bg-amber/90 transition-colors"
            >
              Discover Books
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {currentBooks.map(book => {
              const bookNote = getBookNote(book.id);
              const isEditing = editingNote === book.id;

              return (
                <div
                  key={book.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="md:flex">
                    {/* Book cover thumbnail */}
                    <div className="md:w-32 h-48 md:h-auto bg-gradient-to-br from-amber/20 to-sage/20 flex-shrink-0">
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="text-xl font-serif text-charcoal mb-1">{book.title}</h3>
                          <p className="text-sm text-gray-600">by {book.author}</p>
                        </div>
                        
                        <button
                          onClick={() => handleRemoveBook(book.id)}
                          className="ml-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove from library"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-sm text-gray-700 mb-4 line-clamp-2">{book.description}</p>

                      {/* Note section */}
                      <div className="bg-amber/5 rounded-lg p-4 border border-amber/20">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 text-sm font-medium text-charcoal">
                            <Edit3 className="w-4 h-4 text-amber" />
                            My Takeaway Note
                          </div>
                          
                          {!isEditing && (
                            <button
                              onClick={() => handleEditNote(book.id)}
                              className="text-xs text-amber hover:text-amber/80 transition-colors"
                            >
                              {bookNote ? 'Edit' : 'Add Note'}
                            </button>
                          )}
                        </div>

                        {isEditing ? (
                          <div>
                            <textarea
                              value={noteText}
                              onChange={(e) => setNoteText(e.target.value)}
                              placeholder="What's your one-sentence takeaway from this book?"
                              className="w-full p-3 border border-amber/30 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber/50 bg-white"
                              rows="3"
                              maxLength="280"
                            />
                            <div className="flex justify-between items-center mt-2">
                              <span className="text-xs text-gray-500">
                                {noteText.length}/280 characters
                              </span>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => {
                                    setEditingNote(null);
                                    setNoteText('');
                                  }}
                                  className="px-3 py-1 text-xs text-gray-600 hover:text-charcoal transition-colors"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => handleSaveNote(book.id)}
                                  className="flex items-center gap-1 px-3 py-1 bg-amber text-white rounded text-xs hover:bg-amber/90 transition-colors"
                                >
                                  <Save className="w-3 h-3" />
                                  Save
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : bookNote ? (
                          <p className="text-sm text-gray-700 italic">"{bookNote}"</p>
                        ) : (
                          <p className="text-sm text-gray-500 italic">
                            No notes yet. Add your key takeaway!
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default LibraryView;
