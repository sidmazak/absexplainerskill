// Music bed: The Open Goldberg Variations (Kimiko Ishizaka), CC0.
//   bun assets/music/fetch-bed.mjs
// Downloads Aria + Variations 1-8 from archive.org item OpenGoldbergVariations
// and joins them with short crossfades into ONE continuous bed (never two beds).
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
mkdirSync(HERE, { recursive: true });
const BASE = 'https://archive.org/download/OpenGoldbergVariations/';
const PREFIX = 'Kimiko Ishizaka - J.S. Bach- -Open- Goldberg Variations, BWV 988 (Piano) - ';
const TRACKS = [
  '01 Aria',
  '02 Variatio 1 a 1 Clav.',
  '03 Variatio 2 a 1 Clav.',
  '04 Variatio 3 a 1 Clav. Canone all Unisuono',
  '05 Variatio 4 a 1 Clav.',
  '06 Variatio 5 a 1 ovvero 2 Clav.',
  '07 Variatio 6 a 1 Clav. Canone alla Seconda',
  '08 Variatio 7 a 1 ovvero 2 Clav.',
  '09 Variatio 8 a 2 Clav.',
];

const files = [];
for (const t of TRACKS) {
  const name = `${PREFIX}${t}.mp3`;
  const out = join(HERE, name);
  files.push(out);
  if (existsSync(out) && (await Bun.file(out).size) > 100000) { console.log(`have ${t}`); continue; }
  const url = BASE + encodeURIComponent(name).replace(/%20/g, '%20');
  const r = await fetch(url);
  if (!r.ok) throw new Error(`download ${r.status} ${url}`);
  writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  console.log(`downloaded ${t}`);
}

const dest = join(HERE, 'bed.ogg');
const args = ['-y'];
for (const f of files) args.push('-i', f);
let filter = '';
let prev = '[0:a]';
for (let i = 1; i < files.length; i++) {
  const out = i === files.length - 1 ? '[aout]' : `[x${i}]`;
  filter += `${prev}[${i}:a]acrossfade=d=0.6:c1=tri:c2=tri${out};`;
  prev = out;
}
filter = filter.replace(/;$/, '');
args.push('-filter_complex', filter, '-map', '[aout]', '-c:a', 'libvorbis', '-q:a', '5', dest);
const p = spawnSync('ffmpeg', args, { stdio: 'inherit' });
if (p.status !== 0) throw new Error(`ffmpeg exited ${p.status}`);
const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', dest], { encoding: 'utf8' });
console.log(`bed -> ${dest} (${Number(probe.stdout.trim()).toFixed(1)} s)`);
