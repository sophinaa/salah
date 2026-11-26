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
