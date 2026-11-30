import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { PrefsProvider } from './state/prefs.jsx';
import { UIProvider } from './state/ui.jsx';
import App from './App.jsx';
// Fonts are bundled with the app so they work offline (no font CDN).
import '@fontsource/pixelify-sans/500.css';
import '@fontsource/pixelify-sans/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/amiri/400.css';
import '@fontsource/amiri/700.css';
import './styles.css';

import { initStorage } from './state/storage.js';
import { native } from './native.js';

// Load saved preferences (from native storage in the app) before the first render.
await initStorage();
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

native.hideSplash();

// Offline support and "Add to Home Screen" on the web (production builds only, so development
// always shows fresh code). The native app ships its files inside the app, so it needs no service worker.
if (import.meta.env.PROD && !native.isNative && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
