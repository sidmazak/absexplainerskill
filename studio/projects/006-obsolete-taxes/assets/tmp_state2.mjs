import { readFileSync } from 'node:fs';
const segs = JSON.parse(readFileSync('studio/projects/006-obsolete-taxes/assets/segment-times.json', 'utf8'));
const arr = segs.segments || segs;
for (const s of arr.slice(0, 2)) console.log('SEG', s.id, s.start, s.dur, s.end);
console.log('SEG-LAST', JSON.stringify(arr[arr.length - 1]));
const w = JSON.parse(readFileSync('studio/projects/006-obsolete-taxes/assets/vo-timings.whisper.json', 'utf8'));
const warr = Array.isArray(w) ? w : w.segments;
console.log('WHISPER-LEN', warr.length, 'LASTEND', warr[warr.length - 1].end);
