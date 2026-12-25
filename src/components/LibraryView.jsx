import { useState } from 'react';
import { Play, Plus } from 'lucide-react';
import { SHELF_LABELS } from '../data/options';
import { formatDay, dayKey } from '../utils/dates';
import { SHELVES } from '../utils/localStorage';
import BookForm from './BookForm';
import Cover from './Cover';
import PageProgress from './PageProgress';

const EMPTY = {
  readingNow: 'No books in progress.',
  wantToRead: 'Nothing saved for later yet.',
  completed: 'Finished books will collect here.',
  discover: 'You have added every suggested book.',
};

const BookDetails = ({ book, data, onProgress, onNote }) => {
  const progress = data.progress[book.id];
  const [page, setPage] = useState(progress?.page ? String(progress.page) : '');
  const [pages, setPages] = useState(progress?.pages ? String(progress.pages) : '');
  const [note, setNote] = useState(data.notes[book.id]?.text || '');
  const [saved, setSaved] = useState(false);
  const history = data.sessions.filter((s) => s.bookId === book.id && s.note).toReversed();

  const submit = (e) => {
    e.preventDefault();
    const ok = onProgress(book.id, { page: Number(page) || 0, pages: Number(pages) || null }) && onNote(book.id, note.trim());
    setSaved(ok);
  };
  const edit = (setter) => (e) => {
    setter(e.target.value);
    setSaved(false);
  };

  return (
    <div className="space-y-4 pt-2">
      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="label">Current page</span>
            <input className="field" type="number" inputMode="numeric" min="0" max={pages || 99999} value={page} onChange={edit(setPage)} />
          </label>
          <label>
            <span className="label">Total pages</span>
            <input className="field" type="number" inputMode="numeric" min="1" max="99999" value={pages} onChange={edit(setPages)} />
          </label>
        </div>
        <label className="block">
          <span className="label">My main takeaway</span>
          <textarea className="field resize-y" rows="3" maxLength="1000" value={note} onChange={edit(setNote)} />
        </label>
        <div className="flex items-center gap-3">
          <button type="submit" className="btn">Save</button>
          <span role="status" className="text-sm text-muted">{saved && 'Saved'}</span>
        </div>
      </form>
      {history.length > 0 && (
        <div>
          <h4 className="label">Notes from sessions</h4>
          <ul className="space-y-2">
            {history.map((s) => (
              <li key={s.id} className="break-words text-sm">
                <span className="text-muted">{formatDay(dayKey(s.timestamp), { month: 'short', day: 'numeric' })}: </span>
                {s.note}
              </li>
            ))}
          </ul>
        </div>
      )}
      {book.takeaways && (
        <div>
          <h4 className="label">Key ideas</h4>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {book.takeaways.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
};

const BookRow = ({ book, shelf, data, onMove, onStart, onRemove, onProgress, onNote }) => {
  const [confirming, setConfirming] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <li className="panel">
      <div className="flex gap-4">
        <Cover book={book} size="sm" />
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-lg leading-snug">{book.title}</h3>
          {book.author && <p className="text-sm text-muted">{book.author}</p>}
          {shelf ? <PageProgress progress={data.progress[book.id]} /> : <p className="mt-2 text-sm">{book.description}</p>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select
          aria-label={`Shelf for ${book.title}`}
          className="field w-auto"
          value={shelf || ''}
          onChange={(e) => onMove(book.id, e.target.value)}
        >
          {!shelf && <option value="" disabled>Add to shelf</option>}
          {SHELVES.map((s) => <option key={s} value={s}>{SHELF_LABELS[s]}</option>)}
        </select>
        {shelf && shelf !== 'completed' && (
          <button type="button" className="btn" onClick={() => onStart(book)}>
            <Play className="h-4 w-4" /> Read
          </button>
        )}
        {shelf && !confirming && (
          <button type="button" className="link text-muted" onClick={() => setConfirming(true)}>Remove</button>
        )}
      </div>
      {confirming && (
        <p className="mt-3 text-sm">
          {book.custom ? 'Delete this book, its page and its takeaway? Reading history stays.' : 'Take this book off your shelves? Notes are kept.'}
          <button type="button" className="link ml-4 text-danger" onClick={() => onRemove(book)}>Remove</button>
          <button type="button" className="link ml-4" onClick={() => setConfirming(false)}>Keep</button>
        </p>
      )}
      {shelf && (
        <details className="mt-2" onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary className="min-h-[44px] cursor-pointer py-2.5 text-sm font-medium text-accent">Pages and notes</summary>
          {/* Mounted on open so the fields always start from the latest saved values */}
          {open && <BookDetails book={book} data={data} onProgress={onProgress} onNote={onNote} />}
        </details>
      )}
    </li>
  );
};

const LibraryView = ({ data, books, onMove, onStart, onRemove, onAdd, onProgress, onNote }) => {
  const [tab, setTab] = useState('readingNow');
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);

  const shelfOf = (id) => SHELVES.find((s) => data.library[s].includes(id));
  const byId = new Map(books.map((b) => [b.id, b]));
  const lists = Object.fromEntries(SHELVES.map((s) => [s, data.library[s].map((id) => byId.get(id)).filter(Boolean).toReversed()]));
  lists.discover = books.filter((b) => !shelfOf(b.id));

  const search = query.trim().toLowerCase();
  const visible = search
    ? books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(search))
    : lists[tab];

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-3xl">Library</h1>
        <button type="button" className="btn btn-main" onClick={() => setAdding(true)}>
          <Plus className="h-5 w-5" /> Add a book
        </button>
      </div>

      <input
        type="search"
        className="field mb-4"
        aria-label="Search all books"
        placeholder="Search by title or author"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {!search && (
        <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[...SHELVES, 'discover'].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={tab === name}
              onClick={() => setTab(name)}
              className={`chip justify-between ${tab === name ? 'chip-on' : ''}`}
            >
              {SHELF_LABELS[name] || 'Discover'}
              <span className="text-sm text-muted">{lists[name].length}</span>
            </button>
          ))}
        </div>
      )}

      {visible.length ? (
        <ul className="space-y-4">
          {visible.map((b) => (
            <BookRow
              key={b.id} book={b} shelf={shelfOf(b.id)} data={data}
              onMove={onMove} onStart={onStart} onRemove={onRemove} onProgress={onProgress} onNote={onNote}
            />
          ))}
        </ul>
      ) : (
        <p className="py-10 text-center text-muted">{search ? 'No books match. You can add it yourself.' : EMPTY[tab]}</p>
      )}

      {adding && (
        <BookForm
          defaultShelf={SHELVES.includes(tab) ? tab : 'readingNow'}
          onClose={() => setAdding(false)}
          onSave={(book) => {
            if (onAdd(book)) {
              setAdding(false);
              setQuery('');
              setTab(book.shelf);
            }
          }}
        />
      )}
    </div>
  );
};

export default LibraryView;
