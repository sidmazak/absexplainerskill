import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const SEG_DIR = 'D:/YOUTUBE/xyz explainer/studio/projects/006-obsolete-taxes/assets/vo_segments';
const OUT_FILE = 'D:/YOUTUBE/xyz explainer/studio/projects/006-obsolete-taxes/assets/segment-times.json';
const SEGS_FILE = 'D:/YOUTUBE/xyz explainer/studio/projects/006-obsolete-taxes/assets/narration-segments.json';
const SPEED = 1.51;

const segs = JSON.parse(readFileSync(SEGS_FILE, 'utf8'));

function getDuration(path) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1', path
  ], { encoding: 'utf8' });
  return parseFloat(out.trim());
}

const segments = [];
let currentTime = 0;

for (let i = 0; i < segs.length; i++) {
  const segFile = `${SEG_DIR}/seg_${String(i).padStart(3, '0')}.wav`;
  const nativeDur = getDuration(segFile);
  const spedDur = nativeDur / SPEED;
  
  segments.push({
    id: `S${String(i + 1).padStart(2, '0')}`,
    label: segs[i],
    start: Math.round(currentTime * 1000) / 1000,
    dur: Math.round(spedDur * 1000) / 1000,
    end: Math.round((currentTime + spedDur) * 1000) / 1000,
  });
  
  currentTime += spedDur;
}

writeFileSync(OUT_FILE, JSON.stringify(segments, null, 2));
console.log('segment-times.json written');
console.log('VO_END:', segments[segments.length - 1].end);
console.log('DUR (with 2.5s tail):', Math.round((segments[segments.length - 1].end + 2.5) * 1000) / 1000);
console.log('FRAMES:', Math.round((segments[segments.length - 1].end + 2.5) * 30));