import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Native <dialog> keeps focus inside and closes on Escape.
const Dialog = ({ title, onClose, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-xl border border-line bg-card p-5 text-ink sm:p-6"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 className="pt-2 text-xl">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted hover:text-ink">
          <X className="h-5 w-5" />
        </button>
      </div>
      {children}
    </dialog>
  );
};

export default Dialog;
