// Draws the pixel-art app icon and splash screens (Mint theme) as PNGs into assets/,
// for `npx capacitor-assets generate`, and refreshes the web app icons in public/icons.
// Usage: npm run icons   (then: npx capacitor-assets generate)
// The icon is the 16x16 pixel star from src/components/Icon.jsx. Uses sharp, which
// @capacitor/assets already installs.
import fs from 'node:fs';
import sharp from 'sharp';

const STAR = [
  '................',
  '.......##.......',
  '......####......',
  '...##########...',
  '...##########...',
  '...####--####...',
  '..####-##-####..',
  '.####-#oo#-####.',
  '.####-#oo#-####.',
  '..####-##-####..',
  '...####--####...',
  '...##########...',
  '...##########...',
  '......####......',
  '.......##.......',
  '................',
];
const MINT = { bg: '#E6F4EC', star: '#17694A', dot: '#F2B84B' };
const NIGHT = { bg: '#0F1626', star: '#7FD4A8', dot: '#F2B84B' };

function svg(size, cell, colours, transparent = false) {
  const off = (size - cell * 16) / 2;
  let rects = '';
  STAR.forEach((row, y) => [...row].forEach((c, x) => {
    const fill = c === '#' ? colours.star : c === 'o' ? colours.dot : null; // '-' and '.' stay background
    if (fill) rects += `<rect x="${off + x * cell}" y="${off + y * cell}" width="${cell}" height="${cell}" fill="${fill}"/>`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${transparent ? '' : `<rect width="${size}" height="${size}" fill="${colours.bg}"/>`}${rects}</svg>`;
}

async function png(file, markup) {
  await sharp(Buffer.from(markup)).png().toFile(file);
}
fs.mkdirSync('assets', { recursive: true });
await png('assets/icon-only.png', svg(1024, 40, MINT));                 // iOS and legacy Android
await png('assets/icon-foreground.png', svg(1024, 30, MINT, true)); // Android adaptive (safe zone)
await png('assets/icon-background.png', `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="${MINT.bg}"/></svg>`);
await png('assets/splash.png', svg(2732, 40, MINT));
await png('assets/splash-dark.png', svg(2732, 40, NIGHT));
// Web app icons (PWA)
await png('public/icons/icon-512.png', svg(512, 24, MINT));
await png('public/icons/icon-192.png', svg(192, 9, MINT));
await png('public/icons/apple-touch-icon.png', svg(180, 9, MINT));
await png('public/icons/maskable-512.png', svg(512, 18, MINT));
fs.writeFileSync('public/icons/icon.svg', svg(512, 24, MINT));
fs.writeFileSync('public/favicon.svg', svg(32, 2, MINT));
console.log('Icons written to assets/ and public/icons/');
