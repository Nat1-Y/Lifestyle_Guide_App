import { useState } from 'react';
import { addDays, dayKey, formatDay, keyToDate } from '../utils/dates';

const WEEKS = 16;
const short = (key) => formatDay(key, { weekday: 'short', month: 'short', day: 'numeric' });

const Stat = ({ value, label }) => (
  <div className="panel !p-4">
    <dd className="text-2xl font-semibold">{value}</dd>
    <dt className="text-sm text-muted">{label}</dt>
  </div>
);

const WeekChart = ({ days, goal, today }) => {
  const keys = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const max = Math.max(goal, ...keys.map((k) => days[k] || 0));
  const total = keys.reduce((sum, k) => sum + (days[k] || 0), 0);
  return (
    <section className="panel">
      <h2 className="text-lg">Last 7 days</h2>
      <p className="mb-8 text-sm text-muted">{total} minutes in total. The line marks your {goal}-minute goal.</p>
      <ul className="relative flex h-36 items-end gap-2 border-b border-line">
        <li aria-hidden="true" className="absolute inset-x-0 border-t border-dashed border-muted" style={{ bottom: `${(goal / max) * 100}%` }} />
        {keys.map((k) => {
          const minutes = days[k] || 0;
          return (
            <li key={k} title={`${short(k)}: ${minutes} min`} className="relative flex h-full flex-1 items-end justify-center">
              <span className="sr-only">{formatDay(k)}: {minutes} minutes</span>
              {minutes > 0 && (
                <span aria-hidden="true" className="relative w-full max-w-[24px] rounded-t bg-chart" style={{ height: `${(minutes / max) * 100}%` }}>
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-card px-0.5 text-xs text-ink">{minutes}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="mt-1 flex gap-2 text-center text-xs text-muted">
        {keys.map((k) => <span key={k} className="flex-1">{formatDay(k, { weekday: 'short' })}</span>)}
      </div>
    </section>
  );
};

const cellClass = (minutes, goal) => {
  if (!minutes) return 'bg-line/60';
  if (minutes < goal / 2) return 'bg-chart/30';
  if (minutes < goal) return 'bg-chart/60';
  return 'bg-chart';
};

const Heatmap = ({ days, goal, today }) => {
  const start = addDays(today, -keyToDate(today).getDay() - (WEEKS - 1) * 7);
  const keys = [];
  for (let k = start; k <= today; k = addDays(k, 1)) keys.push(k);
  const read = keys.filter((k) => days[k]).length;
  return (
    <section className="panel">
      <h2 className="text-lg">Last {WEEKS} weeks</h2>
      <p className="mb-4 text-sm text-muted">You read on {read} of {keys.length} days.</p>
      <div
        role="img"
        aria-label={`Calendar of the last ${WEEKS} weeks: reading on ${read} of ${keys.length} days`}
        className="grid max-w-md grid-flow-col grid-rows-7 gap-[3px]"
      >
        {keys.map((k) => (
          <span key={k} title={`${short(k)}: ${days[k] || 0} min`} className={`aspect-square rounded-[3px] ${cellClass(days[k], goal)}`} />
        ))}
      </div>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        {[[0, 'None'], [goal * 0.25, 'Under half'], [goal * 0.75, 'Over half'], [goal, 'Goal met']].map(([m, label]) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded-[3px] ${cellClass(m, goal)}`} /> {label}
          </span>
        ))}
      </p>
    </section>
  );
};

const History = ({ sessions, onDelete }) => {
  const [limit, setLimit] = useState(20);
  const [confirming, setConfirming] = useState(null);
  const sorted = sessions.toSorted((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
  return (
    <section className="panel">
      <h2 className="mb-2 text-lg">History</h2>
      {!sorted.length && <p className="text-muted">Your reading sessions will appear here.</p>}
      <ul className="divide-y divide-line">
        {sorted.slice(0, limit).map((s) => (
          <li key={s.id} className="py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{s.bookTitle}</p>
                <p className="text-sm text-muted">{short(dayKey(s.timestamp))}, {s.minutes} min</p>
              </div>
              {confirming === s.id ? (
                <span className="flex shrink-0 gap-4">
                  <button type="button" className="link text-danger" onClick={() => onDelete(s.id)}>Delete</button>
                  <button type="button" className="link" onClick={() => setConfirming(null)}>Keep</button>
                </span>
              ) : (
                <button type="button" className="link shrink-0 text-muted" aria-label={`Delete ${s.bookTitle} session, ${short(dayKey(s.timestamp))}`} onClick={() => setConfirming(s.id)}>
                  Delete
                </button>
              )}
            </div>
            {s.note && <p className="mt-1 break-words text-sm">{s.note}</p>}
          </li>
        ))}
      </ul>
      {sorted.length > limit && (
        <button type="button" className="btn mt-3 w-full" onClick={() => setLimit(limit + 50)}>Show more</button>
      )}
    </section>
  );
};

const ProgressView = ({ data, stats, today, onDelete }) => {
  const goal = data.preferences.timeAvailable;
  const hours = Math.floor(stats.total / 60);
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Progress</h1>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat value={stats.current} label="Day streak" />
        <Stat value={stats.longest} label="Longest streak" />
        <Stat value={hours ? `${hours}h ${stats.total % 60}m` : `${stats.total}m`} label="Total reading" />
        <Stat value={data.library.completed.length} label="Books finished" />
      </dl>
      <WeekChart days={stats.days} goal={goal} today={today} />
      <Heatmap days={stats.days} goal={goal} today={today} />
      <History sessions={data.sessions} onDelete={onDelete} />
    </div>
  );
};

export default ProgressView;
