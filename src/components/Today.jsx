import { useMemo, useState } from 'react';
import { BookOpen, Flame, Pencil, Play, RefreshCw } from 'lucide-react';
import { booksDatabase } from '../data/booksDatabase';
import { addDays, formatDay } from '../utils/dates';
import { collectIdeas, hash } from '../utils/recommend';
import Cover from './Cover';
import PageProgress from './PageProgress';

const streakMessage = (stats, goal) => {
  if (stats.today >= goal) return 'Goal reached. Well done.';
  if (stats.today > 0) return `${goal - stats.today} min to go today.`;
  if (stats.current > 0) return `Read today to keep your ${stats.current}-day streak.`;
  return 'A few minutes is enough to start.';
};

const DayProgress = ({ stats, goal, today }) => {
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  return (
    <section className="panel" aria-label="Today's progress">
      <div className="flex items-end justify-between gap-4">
        <p>
          <span className="text-4xl font-semibold">{stats.today}</span>
          <span className="text-muted"> / {goal} min</span>
        </p>
        <p className="flex items-center gap-1.5 font-medium">
          <Flame className="h-5 w-5 text-chart" aria-hidden="true" />
          {stats.current} {stats.current === 1 ? 'day' : 'days'}
        </p>
      </div>
      <div className="my-3 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div className="h-full rounded-full bg-chart transition-all" style={{ width: `${Math.min(100, (stats.today / goal) * 100)}%` }} />
      </div>
      <p className="text-sm text-muted">{streakMessage(stats, goal)}</p>
      <ol className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-muted">
        {week.map((key) => {
          const minutes = stats.days[key] || 0;
          return (
            <li key={key}>
              <span aria-hidden="true">{formatDay(key, { weekday: 'narrow' })}</span>
              <span
                aria-hidden="true"
                className={`mx-auto mt-1 block h-6 w-6 rounded-full border-2 ${
                  minutes >= goal ? 'border-chart bg-chart' : minutes ? 'border-chart bg-chart/30' : 'border-line'
                }`}
              />
              <span className="sr-only">{formatDay(key)}: {minutes} minutes</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

const CurrentBook = ({ book, progress, timerActive, onStart, onLog }) => (
  <section className="panel" aria-label="Continue reading">
    <div className="flex gap-4 sm:gap-6">
      <Cover book={book} />
      <div className="min-w-0 flex-1">
        <h2 className="text-2xl">{book.title}</h2>
        {book.author && <p className="mt-1 text-muted">{book.author}</p>}
        <PageProgress progress={progress} />
      </div>
    </div>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <button type="button" className="btn btn-main" onClick={() => onStart(book)}>
        <Play className="h-5 w-5" /> {timerActive ? 'Open timer' : 'Start reading'}
      </button>
      <button type="button" className="btn" onClick={() => onLog(book)}>
        <Pencil className="h-4 w-4" /> Log past reading
      </button>
    </div>
  </section>
);

const Idea = ({ data, books, today }) => {
  const ideas = useMemo(() => collectIdeas(data, books), [data, books]);
  const [offset, setOffset] = useState(0);
  if (!ideas.length) return null;
  const idea = ideas[(hash(today) + offset) % ideas.length];
  return (
    <section className="panel" aria-label="An idea to remember">
      <h2 className="text-lg">Remember this</h2>
      <p className="mt-2 break-words font-serif text-xl leading-relaxed">{idea.text}</p>
      <div className="mt-2 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">{idea.mine ? `Your note, ${idea.source}` : idea.source}</p>
        {ideas.length > 1 && (
          <button type="button" className="link shrink-0" onClick={() => setOffset(offset + 1)}>
            <RefreshCw className="h-4 w-4" /> Another
          </button>
        )}
      </div>
    </section>
  );
};

const Pick = ({ book, onShelf, onMove, onSkip, onStart }) => (
  <section className="panel" aria-label="Today's pick">
    <h2 className="mb-4 text-lg">Today's pick</h2>
    <div className="flex gap-4 sm:gap-6">
      <Cover book={book} />
      <div className="min-w-0 flex-1">
        <h3 className="text-2xl">{book.title}</h3>
        <p className="mt-1 text-muted">{book.author}</p>
        <p className="mt-3 hidden sm:block">{book.description}</p>
      </div>
    </div>
    <p className="mt-4 sm:hidden">{book.description}</p>
    <details className="mt-3">
      <summary className="min-h-[44px] cursor-pointer py-2.5 text-sm font-medium text-accent">Key ideas</summary>
      <ul className="list-disc space-y-2 pl-5">
        {book.takeaways.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </details>
    {onShelf ? (
      <p className="mt-3 text-muted">Saved to your library.</p>
    ) : (
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <button type="button" className="btn" onClick={() => onStart(book)}><Play className="h-4 w-4" /> Read now</button>
        <button type="button" className="btn" onClick={() => onMove(book.id, 'wantToRead')}>Save for later</button>
        <button type="button" className="btn" onClick={onSkip}>Not my vibe</button>
      </div>
    )}
  </section>
);

const Today = ({ data, books, stats, today, timerActive, onStart, onLog, onMove, onSkip, onOpenLibrary }) => {
  const find = (id) => books.find((b) => b.id === id);
  const goal = data.preferences.timeAvailable;

  // Most recently read first.
  const lastRead = {};
  for (const s of data.sessions) {
    lastRead[s.bookId] = Math.max(lastRead[s.bookId] || 0, Date.parse(s.timestamp));
  }
  const reading = data.library.readingNow
    .map(find)
    .filter(Boolean)
    .sort((a, b) => (lastRead[b.id] || 0) - (lastRead[a.id] || 0));
  const [current, ...others] = reading;
  const next = data.library.wantToRead.map(find).find(Boolean);
  const pick = data.dailyPick?.date === today
    ? booksDatabase.find((b) => b.id === data.dailyPick.id)
    : null;

  return (
    <div className="space-y-5">
      <h1 className="text-3xl">{formatDay(today)}</h1>
      <DayProgress stats={stats} goal={goal} today={today} />

      {current ? (
        <CurrentBook book={current} progress={data.progress[current.id]} timerActive={timerActive} onStart={onStart} onLog={onLog} />
      ) : (
        <section className="panel">
          <h2 className="text-xl">What are you reading?</h2>
          <p className="mb-4 mt-1 text-muted">
            {next ? `Next on your list: ${next.title}.` : 'Add the book you have now, or start with the pick below.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {next && (
              <button type="button" className="btn btn-main" onClick={() => onStart(next)}>
                <Play className="h-5 w-5" /> Start it
              </button>
            )}
            <button type="button" className={`btn ${next ? '' : 'btn-main'}`} onClick={onOpenLibrary}>
              <BookOpen className="h-5 w-5" /> Add a book
            </button>
          </div>
        </section>
      )}

      {others.length > 0 && !timerActive && (
        <section aria-label="Also reading">
          <h2 className="mb-1 text-lg">Also reading</h2>
          <ul className="divide-y divide-line">
            {others.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-4 py-1">
                <span className="min-w-0 truncate">{b.title}</span>
                <button type="button" className="link shrink-0" onClick={() => onStart(b)} aria-label={`Start reading ${b.title}`}>
                  <Play className="h-4 w-4" /> Start
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Idea data={data} books={books} today={today} />

      {pick && (
        <Pick
          key={pick.id}
          book={pick}
          onShelf={Object.values(data.library).some((ids) => ids.includes(pick.id))}
          onMove={onMove}
          onSkip={onSkip}
          onStart={onStart}
        />
      )}
    </div>
  );
};

export default Today;
