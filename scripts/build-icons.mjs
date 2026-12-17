// Builds public/assets/icons/sprite.svg from the Bootstrap Icons the site uses.
// A small sprite keeps pages light compared with loading the full icon font.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'node_modules', 'bootstrap-icons', 'icons');
const target = join(root, 'public', 'assets', 'icons', 'sprite.svg');

export const ICONS = [
  'arrow-left',
  'arrow-repeat',
  'arrow-right',
  'arrow-up-right',
  'balloon-heart',
  'book',
  'calendar-heart',
  'calendar3',
  'chat-heart',
  'chat-dots',
  'check2-circle',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'clipboard2-pulse',
  'clock',
  'droplet',
  'envelope',
  'exclamation-triangle',
  'flower1',
  'geo-alt',
  'graph-up-arrow',
  'heart-pulse',
  'house-heart',
  'image',
  'info-circle',
  'journal-text',
  'lightbulb',
  'list',
  'moon-stars',
  'patch-check',
  'people',
  'person-hearts',
  'question-circle',
  'search',
  'send-fill',
  'shield-check',
  'shield-plus',
  'sign-turn-right',
  'stars',
  'telephone',
  'translate',
  'whatsapp',
  'x-lg',
];

const symbols = ICONS.map((name) => {
  const svg = readFileSync(join(source, `${name}.svg`), 'utf8');
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 16 16';
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
  return `<symbol id="${name}" viewBox="${viewBox}">${inner}</symbol>`;
});

mkdirSync(dirname(target), { recursive: true });
writeFileSync(
  target,
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols.join('')}</svg>\n`,
);
console.log(`Icon sprite: ${ICONS.length} icons -> ${target}`);
