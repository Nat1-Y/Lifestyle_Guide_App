import { useState } from 'react';
import Dialog from './Dialog';

// Used both after the timer and for logging reading done away from the app.
const SessionForm = ({ book, progress, initialMinutes, timed, onSave, onClose }) => {
  const [minutes, setMinutes] = useState(String(initialMinutes));
  const [page, setPage] = useState(progress?.page ? String(progress.page) : '');
  const [note, setNote] = useState('');
  const [finished, setFinished] = useState(false);
  const [yesterday, setYesterday] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    onSave({ minutes: Number(minutes), page: page ? Number(page) : null, note: note.trim(), finished, yesterday });
  };

  return (
    <Dialog title={timed ? 'How did it go?' : 'Log reading'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-muted">{book.title}</p>
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="label">Minutes read</span>
            <input className="field" type="number" inputMode="numeric" min="1" max="1440" step="1" required value={minutes} onChange={(e) => setMinutes(e.target.value)} />
          </label>
          <label>
            <span className="label">Page you're on</span>
            <input className="field" type="number" inputMode="numeric" min="1" max={progress?.pages || 99999} step="1" placeholder="Optional" value={page} onChange={(e) => setPage(e.target.value)} />
          </label>
        </div>
        <label className="block">
          <span className="label">One idea to remember</span>
          <textarea className="field resize-y" rows="3" maxLength="500" placeholder="Optional. It will come back to you on the Today page." value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        {!timed && (
          <label className="flex min-h-[44px] items-center gap-3">
            <input type="checkbox" className="h-5 w-5 accent-accent" checked={yesterday} onChange={(e) => setYesterday(e.target.checked)} />
            I read this yesterday
          </label>
        )}
        <label className="flex min-h-[44px] items-center gap-3">
          <input type="checkbox" className="h-5 w-5 accent-accent" checked={finished} onChange={(e) => setFinished(e.target.checked)} />
          I finished the book
        </label>
        <button type="submit" className="btn btn-main w-full">Save</button>
      </form>
    </Dialog>
  );
};

export default SessionForm;
