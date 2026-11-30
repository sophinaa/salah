import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // es2022 allows top-level await in main.jsx (saved preferences load before the first render).
    // Supported by iOS 15+ and Android System WebView/Chrome 89+.
    target: 'es2022',
    // One bundle is fine for an app that is installed or cached offline.
    chunkSizeWarningLimit: 800,
  },
});
