// Checks WCAG 2.2 AA contrast for every theme, reading the colours straight from
// src/styles.css. Text needs 4.5:1; borders and figure shapes (non-text) need 3:1.
// Run: npm run contrast   (exits with an error if any pair fails)
import fs from 'node:fs';

const css = fs.readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const THEMES = ['mint', 'midnight', 'sand', 'dusk'];

function tokens(theme) {
  const m = css.match(new RegExp(`\\[data-theme='${theme}'\\] \\{([\\s\\S]*?)\\n\\}`));
  if (!m) throw new Error(`Theme block not found: ${theme}`);
  return Object.fromEntries([...m[1].matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((x) => [x[1], x[2]]));
}

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [foreground, background, minimum, what it is]
const PAIRS = [
  ['text', 'bg', 4.5, 'body text'],
  ['text', 'surface', 4.5, 'text on cards'],
  ['text', 'surface-2', 4.5, 'text on soft panels'],
  ['muted', 'bg', 4.5, 'secondary text'],
  ['muted', 'surface', 4.5, 'secondary text on cards'],
  ['muted', 'surface-2', 4.5, 'secondary text on soft panels'],
  ['accent-ink', 'accent', 4.5, 'button label'],
  ['accent-text', 'bg', 4.5, 'links and accent text'],
  ['accent-text', 'surface', 4.5, 'links on cards'],
  ['accent-text', 'surface-2', 4.5, 'links on soft panels'],
  ['badge-text', 'badge-bg', 4.5, 'review badge'],
  ['wrong', 'surface', 4.5, 'wrong-answer text'],
  ['stage-ink', 'stage', 4.5, 'home scene text'],
  ['stage-muted', 'stage', 4.5, 'home scene secondary text'],
  ['stage-ink', 'stage-panel', 4.5, 'home scene text on panel'],
  ['stage-muted', 'stage-panel', 4.5, 'scene thumbnails labels'],
  ['stage-accent-ink', 'stage-accent', 4.5, 'home scene button label'],
  ['border', 'bg', 3, 'pixel borders (non-text)'],
  ['border', 'surface', 3, 'pixel borders on cards (non-text)'],
  ['accent', 'bg', 3, 'selected state (non-text)'],
  ['sp-cloth', 'surface-2', 3, 'figure on step panel (non-text)'],
  ['stage-sp-cloth', 'stage-panel', 3, 'figure on home scene (non-text)'],
];

let failures = 0;
for (const theme of THEMES) {
  const t = tokens(theme);
  console.log(`\n${theme.toUpperCase()}`);
  for (const [fg, bg, min, what] of PAIRS) {
    if (!t[fg] || !t[bg]) { console.log(`  MISSING ${fg} / ${bg}`); failures++; continue; }
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) failures++;
    console.log(`  ${ok ? 'pass' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1  (needs ${min})  ${what.padEnd(34)} ${fg} on ${bg}`);
  }
}
console.log(failures ? `\n${failures} contrast problem(s).` : '\nAll themes meet WCAG AA for these pairs.');
process.exit(failures ? 1 : 0);
