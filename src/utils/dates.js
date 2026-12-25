// Days are keyed as local-time YYYY-MM-DD strings, so they sort and compare simply.
export const dayKey = (date = new Date()) => {
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// Noon avoids daylight-saving edges when stepping between days.
export const keyToDate = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};

export const addDays = (key, n) => {
  const d = keyToDate(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
};

export const formatDay = (key, options = { weekday: 'long', month: 'long', day: 'numeric' }) =>
  keyToDate(key).toLocaleDateString(undefined, options);
