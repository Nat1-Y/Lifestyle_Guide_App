import assert from 'node:assert/strict';
import test from 'node:test';
import { booksDatabase as books } from '../src/data/booksDatabase.js';
import { MOODS, SLOTS } from '../src/data/options.js';
import { addDays, dayKey } from '../src/utils/dates.js';
import { makeBackup, moveBook, normalize, parseBackup } from '../src/utils/localStorage.js';
import { nextPick } from '../src/utils/recommend.js';
import { makeReminder } from '../src/utils/reminder.js';
import { getStats } from '../src/utils/stats.js';
import { elapsedMs, formatElapsed, pauseTimer, resumeTimer } from '../src/utils/timer.js';

const at = (key, minutes = 10, hour = 21) => {
  const [y, m, d] = key.split('-').map(Number);
  return { minutes, timestamp: new Date(y, m - 1, d, hour).toISOString() };
};
const empty = { readingNow: [], wantToRead: [], completed: [] };

test('days step correctly over month, year and daylight-saving edges', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  let key = '2026-01-01';
  for (let i = 0; i < 365; i += 1) key = addDays(key, 1);
  assert.equal(key, '2027-01-01');
});

test('late-night reading counts for the local day', () => {
  assert.equal(dayKey(new Date(2026, 4, 3, 23, 59)), '2026-05-03');
});

test('streak survives until a full day is missed', () => {
  const sessions = [at('2026-05-01'), at('2026-05-02'), at('2026-05-02'), at('2026-05-03')];
  assert.equal(getStats(sessions, '2026-05-03').current, 3);
  assert.equal(getStats(sessions, '2026-05-04').current, 3);
  assert.equal(getStats(sessions, '2026-05-05').current, 0);
  assert.equal(getStats(sessions, '2026-05-05').longest, 3);
  assert.equal(getStats(sessions, '2026-05-03').total, 40);
  assert.equal(getStats([], '2026-05-03').current, 0);
});

test('every combination of answers gives picks that match and never repeat back to back', () => {
  for (const { value: mood } of MOODS) {
    for (const { value: routineSlot } of SLOTS) {
      for (const timeAvailable of [5, 15, 30]) {
        const prefs = { moods: [mood], routineSlot, timeAvailable };
        let pick = nextPick(books, prefs, empty, '2026-05-01');
        assert.ok(books.find((b) => b.id === pick.id).moods.includes(mood));
        assert.deepEqual(pick, nextPick(books, prefs, empty, '2026-05-01'));
        for (let i = 0; i < 50; i += 1) {
          const next = nextPick(books, prefs, empty, '2026-05-01', [...pick.skipped, pick.id]);
          assert.notEqual(next.id, pick.id);
          pick = next;
        }
      }
    }
  }
});

test('shelved books are not suggested, and running out is handled', () => {
  const prefs = { moods: ['focus'], routineSlot: 'commute', timeAvailable: 15 };
  const ids = books.map((b) => b.id);
  const oneLeft = { ...empty, completed: ids.slice(1) };
  assert.equal(nextPick(books, prefs, oneLeft, 'd').id, ids[0]);
  assert.equal(nextPick(books, prefs, oneLeft, 'd', [ids[0]]).id, ids[0]);
  assert.equal(nextPick(books, prefs, { ...empty, completed: ids }, 'd').id, null);
});

test('data saved by the first version still loads', () => {
  const data = normalize({
    preferences: { timeAvailable: 30, routineSlot: 'commute', mood: 'focus', format: 'takeaways' },
    library: { readingNow: [1], wantToRead: [2], completed: [] },
    sessions: [{ bookId: 1, bookTitle: 'Atomic Habits', minutes: 3, seconds: 170, timestamp: '2026-05-01T10:00:00.000Z' }],
    notes: { 1: { text: 'Start small', updatedAt: '2026-05-01T10:00:00.000Z' } },
  });
  assert.deepEqual(data.preferences.moods, ['focus']);
  assert.equal(data.sessions[0].id, '2026-05-01T10:00:00.000Z');
  assert.equal(data.notes[1].text, 'Start small');
});

test('damaged data does not break loading', () => {
  const data = normalize({ library: 'x', sessions: [null, { minutes: 'a' }, { minutes: 5, timestamp: 'no' }], notes: [], progress: { 1: null }, timer: 4 });
  assert.deepEqual(data.library, empty);
  assert.equal(data.sessions.length, 0);
  assert.equal(data.timer, null);
});

test('backups round-trip and bad files are refused', () => {
  const data = normalize({
    preferences: { moods: ['fiction'], timeAvailable: 20 },
    library: { readingNow: ['c-1'] },
    customBooks: [{ id: 'c-1', title: 'Mine' }],
    sessions: [{ ...at('2026-05-01'), bookId: 'c-1', note: 'hi' }],
    progress: { 'c-1': { page: 5, pages: 100 } },
  });
  assert.deepEqual(parseBackup(makeBackup(data)), data);
  assert.throws(() => parseBackup('nope'), /not a MindRead backup/);
  assert.throws(() => parseBackup('{"app":"other"}'), /not a MindRead backup/);
  assert.throws(() => parseBackup('{"app":"mindread","data":{}}'), /incomplete/);
});

test('a book sits on one shelf at a time', () => {
  const lib = moveBook(moveBook(empty, 3, 'wantToRead'), 3, 'completed');
  assert.deepEqual(lib, { ...empty, completed: [3] });
  assert.deepEqual(moveBook(lib, 3, null), empty);
});

test('timer counts clock time and excludes pauses', () => {
  let t = { startedAt: 1000, accumulatedMs: 0 };
  assert.equal(elapsedMs(t, 61000), 60000);
  t = pauseTimer(t, 61000);
  assert.equal(elapsedMs(t, 999999), 60000);
  t = resumeTimer(t, 100000);
  assert.equal(elapsedMs(t, 105000), 65000);
  assert.equal(formatElapsed(3725000), '1:02:05');
  assert.equal(formatElapsed(65000), '1:05');
});

test('reminder is a daily event at the chosen time', () => {
  const ics = makeReminder('07:30', 15, new Date(2026, 4, 3, 12));
  assert.match(ics, /DTSTART:20260503T073000\r\n/);
  assert.match(ics, /RRULE:FREQ=DAILY/);
});
