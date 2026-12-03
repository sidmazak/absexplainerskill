import { createCanvas, loadImage } from '@napi-rs/canvas';
import { readFileSync, writeFileSync } from 'node:fs';
const manifest = JSON.parse(readFileSync('assets/stills/manifest.json', 'utf8'));
const tileW = 240, imgH = 170, labelH = 34, cols = 7;
const rows = Math.ceil(manifest.length / cols);
const c = createCanvas(cols * tileW, rows * (imgH + labelH));
const ctx = c.getContext('2d');
ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
for (let i = 0; i < manifest.length; i++) {
  const it = manifest[i];
  const x = (i % cols) * tileW, y = Math.floor(i / cols) * (imgH + labelH);
  ctx.fillStyle = '#000'; ctx.fillRect(x + 4, y + 4, tileW - 8, imgH - 8);
  try {
    const img = await loadImage(it.local);
    const s = Math.min((tileW - 12) / img.width, (imgH - 12) / img.height);
    ctx.drawImage(img, x + (tileW - img.width * s) / 2, y + (imgH - img.height * s) / 2, img.width * s, img.height * s);
  } catch (e) { console.log('fail', it.local); }
  ctx.fillStyle = '#000'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`${it.chapter.slice(0, 2)}.${it.index} ${it.width}x${it.height}`, x + 6, y + imgH + 14);
  ctx.font = '10px sans-serif';
  ctx.fillText(it.title.replace(/^File:/, '').slice(0, 38), x + 6, y + imgH + 28);
}
writeFileSync('assets/stills-sheet.png', await c.encode('png'));
console.log('wrote assets/stills-sheet.png', c.width, c.height);
