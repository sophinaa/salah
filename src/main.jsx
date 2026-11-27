import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { PrefsProvider } from './state/prefs.jsx';
import { UIProvider } from './state/ui.jsx';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PrefsProvider>
        <UIProvider>
          <App />
        </UIProvider>
      </PrefsProvider>
    </BrowserRouter>
  </StrictMode>
);

// Offline support and "Add to Home Screen" (production builds only, so development always shows fresh code).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
