import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destination = resolve(output);
for (const directory of ['game', 'screenshots', 'vendor', '.makefun']) {
  const inside = relative(join(root, directory), destination);
  if (!inside || (!inside.startsWith('..') && !inside.startsWith('/'))) throw new Error('Output must not overwrite entry sources.');
}
mkdirSync(output, { recursive: true });
for (const directory of ['game', 'screenshots']) cpSync(join(root, directory), join(output, directory), { recursive: true });
writeFileSync(join(output, 'dossier.json'), buildDossier(output, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648 }));
console.log('EMBER TIDE: deterministic game + 4 screenshots + canonical dossier written.');
