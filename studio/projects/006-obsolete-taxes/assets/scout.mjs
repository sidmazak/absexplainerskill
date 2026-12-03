// Candidate scout: search Wikimedia Commons per chapter, download small thumbs,
// and assemble one labelled contact sheet per chapter for curation.
//   bun assets/scout.mjs
// Output: assets/candidates/<chapter>.json + assets/candidates/<chapter>-sheet.png
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'candidates');
mkdirSync(OUT, { recursive: true });
const UA = 'OpuscarStudio/1.0 (research; contact ops@example.invalid)';
const API = 'https://commons.wikimedia.org/w/api.php';

const CHAPTERS = [
  ['01-beard', ['Peter the Great portrait painting', 'beard token Russia', 'Russian boyar beard portrait', 'Peter the Great cutting beards', 'barber shaving 18th century engraving', 'Russian peasant beard portrait', 'Peter the Great statue', 'Old Believer beard']],
  ['02-hat', ['18th century tricorne hat', 'top hat 19th century', 'hatter workshop engraving', 'milliner shop 18th century', 'hat tax stamp', 'Georgian gentleman hat portrait', 'hat box 19th century', 'hat shop sign']],
  ['03-hair-powder', ['powdered wig portrait 18th century', 'hair powder certificate', 'wig powdering engraving', 'barber wig 18th century', 'guinea coin George III', 'powdered wig back view', 'servant powdering wig', 'macaroni wig caricature']],
  ['04-window', ['bricked up window', 'Georgian house windows', 'window tax', 'large country house facade windows', 'cottage small windows', 'sash window close up', 'window tax return', 'Georgian terrace facade']],
  ['05-hearth', ['inglenook fireplace', 'hearth tax', 'chimney stack cottage', 'bricked up fireplace', '17th century interior fireplace', 'hearth tax return', 'chimney sweep engraving', 'English cottage chimney']],
  ['06-brick', ['brick tax', 'Georgian brick terrace', 'mathematical tiles', 'brickworks 19th century', 'brick mould', 'large brick', 'weatherboarding house', 'brick wall close up']],
  ['07-wallpaper', ['18th century wallpaper', 'wallpaper sample block print', 'Georgian room wallpaper', 'flock wallpaper', 'wallpaper printing block', 'stencilled wall', 'plain plaster wall', 'Chinese wallpaper 18th century']],
  ['08-cards', ['ace of spades duty', 'Old Frizzle playing card', '18th century playing cards', 'playing card tax stamp', 'card maker engraving', 'card table 18th century', 'duty wrapper playing cards', 'hand stamped ace spades']],
  ['09-soap', ['soap factory 19th century', 'soap advertisement 19th century', 'vintage soap bar', 'laundry 19th century engraving', 'washstand 18th century', 'soap tax', 'soap boiler', 'Victorian bathroom']],
  ['10-salt', ['Dandi March', 'Gandhi salt march', 'salt pans Gujarat', 'salt crystals', 'salt depot India', 'Inland Customs Line', 'Gandhi 1930', 'Dandi beach']],
];

const OK_LIC = /(public domain|cc0|cc[- ]by(?![- ]nc)|pd)/i;

async function search(q) {
  const u = new URL(API);
  u.search = new URLSearchParams({
    action: 'query', format: 'json', origin: '*',
    generator: 'search', gsrsearch: q, gsrlimit: '8', gsrnamespace: '6',
    prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime|sha1', iiurlwidth: '360',
  }).toString();
  const res = await fetch(u, { headers: { 'user-agent': UA } });
  if (!res.ok) throw new Error(`commons ${res.status}`);
  const j = await res.json();
  const pick = (m, k) => (m?.[k]?.value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return Object.values(j.query?.pages || {}).map((p) => {
    const ii = p.imageinfo?.[0];
    if (!ii) return null;
    const license = pick(ii.extmetadata, 'LicenseShortName');
    return {
      pageid: p.pageid, title: p.title, license,
      artist: pick(ii.extmetadata, 'Artist'),
      credit: pick(ii.extmetadata, 'Credit'),
      pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`,
      full: ii.url, thumb: ii.thumburl, width: ii.width, height: ii.height, mime: ii.mime,
      ok: /image\/(jpeg|png)/.test(ii.mime) && ii.width >= 600 && OK_LIC.test(license),
    };
  }).filter(Boolean);
}

const tileW = 260, tileH = 210, labelH = 54, cols = 5;
const THUMBS = join(OUT, 'thumbs');
mkdirSync(THUMBS, { recursive: true });

async function localThumb(it) {
  const p = join(THUMBS, `${it.pageid}.jpg`);
  try {
    const { existsSync } = await import('node:fs');
    if (!existsSync(p)) {
      const res = await fetch(it.thumb, { headers: { 'user-agent': UA } });
      if (!res.ok) return null;
      writeFileSync(p, Buffer.from(await res.arrayBuffer()));
    }
    return p;
  } catch { return null; }
}

for (const [chapter, queries] of CHAPTERS) {
  const seen = new Set();
  const items = [];
  for (const q of queries) {
    let hits = [];
    for (let attempt = 0; attempt < 2; attempt++) {
      try { hits = await search(q); break; } catch (e) { await new Promise((r) => setTimeout(r, 600)); }
    }
    for (const h of hits) {
      if (seen.has(h.pageid) || !h.ok) continue;
      seen.add(h.pageid);
      items.push({ ...h, query: q });
    }
  }
  const rows = Math.ceil(items.length / cols);
  const canvas = createCanvas(cols * tileW, rows * (tileH + labelH));
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < items.length; i++) {
    const it = items[i], cx = (i % cols) * tileW, cy = Math.floor(i / cols) * (tileH + labelH);
    ctx.fillStyle = '#111'; ctx.fillRect(cx + 4, cy + 4, tileW - 8, tileH - 8);
    try {
      const local = await localThumb(it);
      if (local) {
        const img = await loadImage(local);
        const s = Math.min((tileW - 16) / img.width, (tileH - 16) / img.height);
        const w = img.width * s, h = img.height * s;
        ctx.drawImage(img, cx + (tileW - w) / 2, cy + (tileH - h) / 2, w, h);
      }
    } catch { /* leave black */ }
    ctx.fillStyle = '#000'; ctx.font = 'bold 13px sans-serif';
    ctx.fillText(`#${i + 1} ${it.license}`, cx + 8, cy + tileH + 16);
    ctx.font = '12px sans-serif';
    const short = it.title.replace(/^File:/, '').slice(0, 42);
    ctx.fillText(short, cx + 8, cy + tileH + 33);
    ctx.fillStyle = '#555'; ctx.font = '11px sans-serif';
    ctx.fillText(it.query.slice(0, 40), cx + 8, cy + tileH + 48);
  }
  writeFileSync(join(OUT, `${chapter}.png`), await canvas.encode('png'));
  writeFileSync(join(OUT, `${chapter}.json`), JSON.stringify(items, null, 2));
  console.log(`${chapter}: ${items.length} candidates -> ${chapter}.png`);
}
