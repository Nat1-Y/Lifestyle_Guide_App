import { addDays, dayKey } from './dates.js';

export const minutesByDay = (sessions) => {
  const days = {};
  for (const s of sessions) {
    const key = dayKey(s.timestamp);
    days[key] = (days[key] || 0) + s.minutes;
  }
  return days;
};

export const getStats = (sessions, today) => {
  const days = minutesByDay(sessions);

  // Today not being read yet does not break a streak; missing yesterday does.
  let current = 0;
  let cursor = days[today] ? today : addDays(today, -1);
  while (days[cursor]) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  let longest = 0;
  let run = 0;
  let previous = null;
  for (const key of Object.keys(days).sort()) {
    run = previous && addDays(previous, 1) === key ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = key;
  }

  return {
    days,
    current,
    longest,
    today: days[today] || 0,
    total: sessions.reduce((sum, s) => sum + s.minutes, 0),
    daysRead: Object.keys(days).length,
  };
};
