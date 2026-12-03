// One-off: replace a still with another candidate from the same chapter.
//   bun assets/replace-still.mjs 09-soap 7 "Queen of the laundry"
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const [chapter, idxRaw, needle] = process.argv.slice(2);
const idx = Number(idxRaw);
const UA = 'OpuscarStudio/1.0 (research; contact ops@example.invalid)';
const API = 'https://commons.wikimedia.org/w/api.php';

const cands = JSON.parse(readFileSync(join(HERE, 'candidates', `${chapter}.json`), 'utf8'));
const hit = cands.find((c) => c.title.toLowerCase().includes(needle.toLowerCase()));
if (!hit) throw new Error(`no candidate matching "${needle}" in ${chapter}`);
const manifest = JSON.parse(readFileSync(join(HERE, 'stills', 'manifest.json'), 'utf8'));
const rec = manifest.find((m) => m.chapter === chapter && m.index === idx);
if (!rec) throw new Error(`no manifest row ${chapter}/${idx}`);

const u = new URL(API);
u.search = new URLSearchParams({
  action: 'query', format: 'json', origin: '*', pageids: String(hit.pageid),
  prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '2200',
}).toString();
const r = await fetch(u, { headers: { 'user-agent': UA } });
const j = await r.json();
const p = Object.values(j.query.pages)[0];
const ii = p.imageinfo[0];
const pick = (k) => (ii.extmetadata?.[k]?.value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const meta = {
  pageid: hit.pageid, title: p.title,
  license: pick('LicenseShortName') || 'VERIFY',
  licenseUrl: pick('LicenseUrl'), artist: pick('Artist') || 'Unknown', credit: pick('Credit'),
  pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`,
  url: ii.thumburl || ii.url, mime: ii.mime, width: ii.thumbwidth || ii.width, height: ii.thumbheight || ii.height,
};
const ext = meta.mime.includes('png') ? '.png' : '.jpg';
const rel = `assets/stills/${chapter}/${String(idx).padStart(2, '0')}${ext}`;
const img = await fetch(meta.url, { headers: { 'user-agent': UA } });
if (!img.ok) throw new Error(`download ${img.status}`);
writeFileSync(join(HERE, '..', rel), Buffer.from(await img.arrayBuffer()));
Object.assign(rec, meta, { local: rel });
writeFileSync(join(HERE, 'stills', 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`replaced ${chapter}/${idx} -> ${rel}\n  ${meta.license} | ${meta.title}`);
