import { hash } from '../utils/recommend';

// Drawn covers: they work offline and cover books you add yourself.
const COLORS = ['#5B4636', '#3F5648', '#6B3F3A', '#38506B', '#5A4A6A', '#6A5526'];

const Cover = ({ book, size = 'md' }) => (
  <div
    aria-hidden="true"
    style={{ backgroundColor: COLORS[hash(book.title) % COLORS.length] }}
    className={`flex aspect-[2/3] shrink-0 flex-col justify-between overflow-hidden rounded-md text-[#FAF8F5] ${
      size === 'sm' ? 'w-16 p-1.5' : 'w-24 p-2.5 sm:w-32 sm:p-3'
    }`}
  >
    <span className={`line-clamp-5 break-words font-serif leading-tight ${size === 'sm' ? 'text-[10px]' : 'text-sm sm:text-base'}`}>
      {book.title}
    </span>
    {size !== 'sm' && <span className="line-clamp-2 text-[10px] opacity-80 sm:text-xs">{book.author}</span>}
  </div>
);

export default Cover;
