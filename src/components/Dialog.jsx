import { useEffect, useRef } from 'react';

/**
 * Wrapper around the native <dialog> element: modal focus trapping, Escape to
 * close and focus restoration all come from the browser.
 */
export function Dialog({ open, onClose, className = 'modal', labelledBy, label, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      aria-label={label}
      // Only report a close the user caused; closing because another dialog took over must not reset state.
      onClose={() => open && onClose()}
      onClick={(e) => e.target === ref.current && onClose()} // backdrop click
    >
      {open && children}
    </dialog>
  );
}
