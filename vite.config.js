import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

// `npm run dev:phone` serves over https (with a self-signed certificate), because
// phones only allow location and the compass on secure pages.
const https = process.env.PWU_HTTPS === '1';

export default defineConfig({
  plugins: [react(), https && basicSsl()].filter(Boolean),
  build: {
    // es2022 allows top-level await in main.jsx (saved preferences load before the first render).
    // Supported by iOS 15+ and Android System WebView/Chrome 89+.
    target: 'es2022',
    // One bundle is fine for an app that is installed or cached offline.
    chunkSizeWarningLimit: 800,
  },
});
