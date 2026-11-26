/**
 * App-wide UI state: which dialog is open, and a polite live region for
 * screen-reader announcements.
 */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [dialog, setDialog] = useState(null); // 'nav' | 'settings' | 'picker' | null
  const [message, setMessage] = useState('');
  const timer = useRef();

  const announce = useCallback((msg) => {
    setMessage('');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(msg), 50);
  }, []);

  const value = useMemo(
    () => ({
      dialog,
      openDialog: setDialog,
      closeDialog: () => setDialog(null),
      announce,
    }),
    [dialog, announce]
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {message}
      </div>
    </UIContext.Provider>
  );
}

export const useUI = () => useContext(UIContext);
