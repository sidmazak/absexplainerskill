import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { writeFileSync } from 'node:fs';
import { basename } from 'node:path';
const out = process.argv[2];
const files = process.argv.slice(3);
const TILE = 300, COLS = 4, PAD = 10, LABEL = 26;
const rows = Math.ceil(files.length / COLS);
const c = createCanvas(COLS * (TILE + PAD) + PAD, rows * (TILE + LABEL + PAD) + PAD);
const ctx = c.getContext('2d');
ctx.fillStyle = '#1b1b1b'; ctx.fillRect(0, 0, c.width, c.height);
for (let i = 0; i < files.length; i++) {
  const img = await loadImage(files[i]);
  const x = PAD + (i % COLS) * (TILE + PAD);
  const y = PAD + Math.floor(i / COLS) * (TILE + LABEL + PAD);
  ctx.drawImage(img, x, y, TILE, TILE);
  ctx.fillStyle = '#ffe14d'; ctx.font = 'bold 24px sans-serif';
  ctx.fillText(basename(files[i], '.png'), x + 6, y + TILE + 21);
}
writeFileSync(out, c.toBuffer('image/png'));
console.log(out, c.width, c.height);
