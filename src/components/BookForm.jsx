import { useState } from 'react';
import { SHELVES } from '../utils/localStorage';
import { SHELF_LABELS } from '../data/options';
import Dialog from './Dialog';

const BookForm = ({ defaultShelf, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [pages, setPages] = useState('');
  const [shelf, setShelf] = useState(defaultShelf);

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), author: author.trim(), pages: pages ? Number(pages) : null, shelf });
  };

  return (
    <Dialog title="Add a book" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="label">Title</span>
          <input className="field" required maxLength="200" value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="block">
          <span className="label">Author</span>
          <input className="field" maxLength="200" placeholder="Optional" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label>
            <span className="label">Pages</span>
            <input className="field" type="number" inputMode="numeric" min="1" max="99999" placeholder="Optional" value={pages} onChange={(e) => setPages(e.target.value)} />
          </label>
          <label>
            <span className="label">Shelf</span>
            <select className="field" value={shelf} onChange={(e) => setShelf(e.target.value)}>
              {SHELVES.map((s) => <option key={s} value={s}>{SHELF_LABELS[s]}</option>)}
            </select>
          </label>
        </div>
        <button type="submit" className="btn btn-main w-full">Add book</button>
      </form>
    </Dialog>
  );
};

export default BookForm;
