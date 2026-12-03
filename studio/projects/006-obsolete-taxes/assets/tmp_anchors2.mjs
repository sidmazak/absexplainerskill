import { readFileSync } from 'node:fs';
const w = JSON.parse(readFileSync('assets/vo-timings.whisper.json', 'utf8'));
const warr = Array.isArray(w) ? w : w.segments;
for (const s of warr) {
  const t = s.text || '';
  const low = t.toLowerCase();
  if (low.includes('hair-powder tax') || low.includes('hair powder tax') || low.includes('the powder tax') || low.includes('the card tax')) {
    console.log('ANCH', s.start.toFixed(2), s.end.toFixed(2), JSON.stringify(t));
  }
}
// also print the full S12 text region: sentences between S12 start and end
const s12 = warr.filter((s) => (s.text || '').includes('S12') || (s.text || '').includes('ten taxes'));
for (const s of s12) console.log('S12SEG', s.start.toFixed(2), s.end.toFixed(2), JSON.stringify(s.text));
