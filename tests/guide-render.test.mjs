import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router';

// Isolate device services and saved preferences while rendering the real guide UI.
test('prayer overview and steps render for every madhhab', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, plugins: [{
    name: 'guide-render-fixtures', enforce: 'pre',
    load(id) {
      if (id.endsWith('/src/state/prefs.jsx')) return `
        export const THEMES = [];
        export const usePrefs = () => ({ prefs: { madhhab: globalThis.__guideSchool,
          progress: {}, bookmarks: [], recitationStatus: {}, surahChoice: 'ikhlas',
          showTransliteration: true, showTranslation: true },
          isBookmarked: () => false, saveProgress: () => {}, toggleBookmark: () => {} });`;
      if (id.endsWith('/src/hooks.js')) return `
        export const useTitle = () => {};
        export const useStepKeys = () => {};
        export const useSwipe = () => {};
        export const useTapOnChange = () => {};
        export const useMarkSeen = () => {};
        export const useReducedMotion = () => true;`;
    },
  }] });
  try {
    const { GuidePrayer, GuideStep } = await server.ssrLoadModule('/src/pages/Guide.jsx');
    const { UIProvider } = await server.ssrLoadModule('/src/state/ui.jsx');
    for (const school of ['hanafi', 'maliki', 'shafii', 'hanbali']) {
      globalThis.__guideSchool = school;
      for (const prayer of ['practice', 'fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) {
        for (const [path, url, Component] of [
          ['/guide/:prayerId', `/guide/${prayer}`, GuidePrayer],
          ['/guide/:prayerId/:step', `/guide/${prayer}/14`, GuideStep],
        ]) {
          const html = renderToString(h(MemoryRouter, { initialEntries: [url] },
            h(UIProvider, null, h(Routes, null, h(Route, { path, element: h(Component) })))));
          assert.match(html, /<h1/, `${school} ${url} renders a heading`);
          assert.match(html, /<svg/, `${school} ${url} renders illustrations`);
        }
      }
    }
  } finally {
    delete globalThis.__guideSchool;
    await server.close();
  }
});
