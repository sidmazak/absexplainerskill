// Download the curated stills at 2200 px and write the asset manifest + CSV rows.
//   bun assets/fetch-selected.mjs
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const STILLS = join(HERE, 'stills');
const UA = 'OpuscarStudio/1.0 (research; contact ops@example.invalid)';
const API = 'https://commons.wikimedia.org/w/api.php';

const SELECT = {
  '01-beard': [9513484, 18763274, 70955145, 55076158, 36528476, 15263013, 75813121],
  '02-hat': [17504767, 18729193, 1589 /* replaced below */, 59490556, 90178994, 65326145, 10191271],
  '03-hair-powder': [3108840, 90025630, 90144284, 36529001, 54942121, 2006 /* replaced */, 922993],
  '04-window': [52101371, 4564 /* replaced */, 2383 /* replaced */, 1824 /* replaced */, 36352622, 1536 /* replaced */, 2268 /* replaced */],
  '05-hearth': [3461100, 8256 /* replaced */, 5152 /* replaced */, 1562 /* replaced */, 3710 /* replaced */, 2448 /* replaced */, 5253 /* replaced */],
  '06-brick': [6000 /* replaced */, 2592 /* replaced */, 3078 /* replaced */, 2184 /* replaced */, 1280 /* replaced */, 6002 /* replaced */, 4752 /* replaced */],
  '07-wallpaper': [58716552, 64429191, 33424520, 35351057, 14708053, 106563287, 82197010],
  '08-cards': [56037380, 121871076, 51657574, 160451239, 36566242, 58666895, 90040747],
  '09-soap': [11168412, 36039665, 154085473, 29742287, 60161776, 3892 /* replaced */, 195012018],
  '10-salt': [138627, 4785688, 3268 /* replaced */, 2901661, 87831706, 10582352, 10348203],
};

// The placeholder numbers above are pixel dimensions accidentally left in the
// draft; the authoritative ids are resolved by title from the candidate JSON.
const BY_TITLE = {
  '02-hat': ['Spanish suit 1785', 'Lady in tricorne hat by unknown', 'Tricorne MET 260003', 'Top hat MET DT7973', 'Le Bonnet-Rouge', 'Hat and box (AM 2015.38.16-1)', 'Hat shop, Rue Sainte-Croix'],
  '03-hair-powder': ['Portrait of Ambrosio', 'A Guinea-Pig', 'Perspective View and Section', "barber's shop; the central figure", 'George III quarter-guinea', 'George III guinea MET DP-1424-017', 'What-is-This-my-Son-Tom'],
  '04-window': ['Bricked-up window by the Rochdale', 'Bytom Museum bricked-up', 'Bricked-up window and ash tree', 'Bow windows of Georgian House', 'Vision of the Repeal', '6220 Clark Cottage', 'arched, multipane sash window'],
  '05-hearth': ['WycollerHall', 'Blackwell, the Arts and Crafts', 'Chimney stack, Beach Road', 'Old fireplace and bread oven', 'Copped Hall fireplace', 'Donegal Castle, 17th century fireplace', 'sick woman by a fireplace'],
  '06-brick': ['Municipal office building at 35', 'Chorley-Georgian terrace', 'Mathematical Tiles on 44 Old Steine', 'Crowell Brick Mould Complex', 'Charnwood Brick', 'Stained wooden clapboard', 'Brick wall close-up view'],
  '09-soap': ['French Laundry', "Advert for 'Sunlight' laundry soap Wellcome L0030372", 'Pears Soap Baby', 'Cold Cream Soap Hilko, soap bar, pic3', 'Washstand (athénienne or lavabo) MET DP106594', 'You need only one soap, Ivory', 'Part of Christopher Thomas Court'],
  '10-salt': ['Marche sel', 'Gandhi at Dandi 5 April 1930', 'Gandhi during the Salt March', 'Salt worker in Rann of Kutch', 'Salt transport by a camel train', 'Inland Customs Line', 'Le Petit Parisien'],
};

function pick(x, k) { return (x.extmetadata?.[k]?.value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }

async function info(pageid) {
  const u = new URL(API);
  u.search = new URLSearchParams({
    action: 'query', format: 'json', origin: '*', pageids: String(pageid),
    prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '2200',
  }).toString();
  const r = await fetch(u, { headers: { 'user-agent': UA } });
  if (!r.ok) throw new Error(`commons ${r.status} ${pageid}`);
  const j = await r.json();
  const p = Object.values(j.query?.pages || {})[0];
  const ii = p?.imageinfo?.[0];
  if (!ii) throw new Error(`no imageinfo for ${pageid}`);
  return {
    pageid, title: p.title,
    license: pick(ii, 'LicenseShortName') || 'VERIFY',
    licenseUrl: pick(ii, 'LicenseUrl'),
    artist: pick(ii, 'Artist') || 'Unknown',
    credit: pick(ii, 'Credit'),
    pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`,
    url: ii.thumburl || ii.url, mime: ii.mime,
    width: ii.thumbwidth || ii.width, height: ii.thumbheight || ii.height,
  };
}

const manifest = [];
const rows = [];
let n = 0;
for (const [chapter, ids] of Object.entries(SELECT)) {
  mkdirSync(join(STILLS, chapter), { recursive: true });
  const cands = JSON.parse(readFileSync(join(HERE, 'candidates', `${chapter}.json`), 'utf8'));
  let resolved = ids;
  if (BY_TITLE[chapter]) {
    resolved = BY_TITLE[chapter].map((needle) => {
      const hit = cands.find((c) => c.title.toLowerCase().includes(needle.toLowerCase()));
      if (!hit) throw new Error(`no candidate matching "${needle}" in ${chapter}`);
      return hit.pageid;
    });
  }
  for (let i = 0; i < resolved.length; i++) {
    const meta = await info(resolved[i]);
    const ext = meta.mime.includes('png') ? '.png' : '.jpg';
    const rel = `assets/stills/${chapter}/${String(i + 1).padStart(2, '0')}${ext}`;
    const abs = join(HERE, '..', rel);
    if (!existsSync(abs)) {
      const r = await fetch(meta.url, { headers: { 'user-agent': UA } });
      if (!r.ok) throw new Error(`download ${r.status} ${meta.url}`);
      writeFileSync(abs, Buffer.from(await r.arrayBuffer()));
    }
    const rec = { chapter, index: i + 1, ...meta, local: rel };
    manifest.push(rec);
    n++;
    rows.push([n, `stills/${chapter}/${String(i + 1).padStart(2, '0')}${ext}`, meta.pageUrl, meta.license, meta.artist,
      'Cropped/grade-matched in edit; no other modification', `Wikimedia Commons pageid ${meta.pageid}`].join(','));
    console.log(`${rel}  ${meta.license}  ${meta.title.slice(0, 70)}`);
  }
}
writeFileSync(join(STILLS, 'manifest.json'), JSON.stringify(manifest, null, 2));

const header = 'id,asset,source_url,license,author,modifications,notes\n';
const existing = join(HERE, 'assets-credits.csv');
const known = existsSync(existing) ? readFileSync(existing, 'utf8') : '';
const lines = known && known.startsWith('id,') ? known.trim().split(/\r?\n/).slice(1) : [];
writeFileSync(existing, header + [...lines, ...rows].join('\n') + '\n');
console.log(`\n${n} stills -> assets/stills; manifest + ${n} CSV rows written`);
