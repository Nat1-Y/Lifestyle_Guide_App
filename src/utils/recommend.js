// Small deterministic hash: the same day always gives the same order.
export const hash = (text) => {
  let h = 2166136261;
  for (const ch of String(text)) {
    h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  }
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
};

const score = (book, prefs) =>
  (book.moods.some((m) => prefs.moods.includes(m)) ? 4 : 0) +
  (book.timeRequired <= prefs.timeAvailable ? 2 : 0) +
  (book.routineSlots.includes(prefs.routineSlot) ? 1 : 0);

// Best match first. Books already on a shelf are never suggested.
export const rankBooks = (books, prefs, library, seed) => {
  const shelved = new Set(Object.values(library).flat());
  return books
    .filter((b) => !shelved.has(b.id))
    .map((book) => ({ book, score: score(book, prefs), tie: hash(`${seed}:${book.id}`) }))
    .sort((a, b) => b.score - a.score || a.tie - b.tie)
    .map((x) => x.book);
};

// Next pick for the day, going back to the start once everything was skipped.
export const nextPick = (books, prefs, library, seed, skipped = []) => {
  const ranked = rankBooks(books, prefs, library, seed);
  const fresh = ranked.find((b) => !skipped.includes(b.id));
  if (fresh) return { date: seed, id: fresh.id, skipped };
  const last = skipped[skipped.length - 1];
  const again = ranked.find((b) => b.id !== last) || ranked[0];
  return { date: seed, id: again ? again.id : null, skipped: [] };
};

// Ideas worth seeing again: your own notes, then takeaways from books on your shelves.
export const collectIdeas = (data, books) => {
  const byId = new Map(books.map((b) => [String(b.id), b]));
  const ideas = [];
  for (const [id, note] of Object.entries(data.notes)) {
    if (note.text) ideas.push({ text: note.text, source: byId.get(id)?.title || 'Your note', mine: true });
  }
  for (const s of data.sessions) {
    if (s.note) ideas.push({ text: s.note, source: s.bookTitle, mine: true });
  }
  const shelved = [...data.library.readingNow, ...data.library.completed]
    .map((id) => byId.get(String(id)))
    .filter((b) => b?.takeaways);
  const pool = shelved.length || ideas.length ? shelved : books.filter((b) => b.takeaways);
  for (const b of pool) {
    for (const text of b.takeaways) ideas.push({ text, source: b.title, mine: false });
  }
  return ideas;
};
