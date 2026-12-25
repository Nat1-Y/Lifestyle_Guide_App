# MindRead

A small app for reading a little every day: a timer, a streak, your own library, and the ideas you want to keep.

## Use it every day

1. Install [Node.js](https://nodejs.org) once.
2. Double-click `Start MindRead.cmd`. It builds the app and opens http://localhost:5173.
3. In Edge or Chrome, open Settings in MindRead and choose **Install app**. After that it opens from the taskbar or Start menu, without the launcher and without internet.

Run the launcher again only after changing the code.

To use it on a phone, put the `dist` folder on any static host with HTTPS. Data does not sync between devices. Use **Save backup** and **Restore backup** in Settings to move it.

## What it does

- **Today**: progress toward your daily goal, the book you are reading, an idea to remember, and one suggested book that stays the same all day.
- **Timer**: keeps counting through refreshes and closed tabs, chimes at your goal, and has a soft background sound. You can correct the minutes before saving.
- **Library**: add any book, track pages, and keep notes. Twenty suggested books are included.
- **Progress**: streaks, the last 7 days, the last 16 weeks, and full history.
- **Settings**: goal, topics, dark mode, a daily calendar reminder, and backups.

A streak breaks only after a full day without reading. If you forgot to log yesterday, choose **Log past reading**.

## Your data

Everything stays in this browser's local storage, tied to the address you open. Clearing site data deletes it, so save a backup now and then.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # logic tests
npm run lint
npm run build
```

Logic is in `src/utils`, screens in `src/components`, suggested books in `src/data/booksDatabase.js`, and offline support in `public/sw.js`.
