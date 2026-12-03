import { readFileSync } from 'node:fs';
const picks = {
  '01-beard': [1,5,6,7,8,9,13],
  '02-hat': [1,2,3,8,17,19,27],
  '03-hair-powder': [1,8,9,10,12,19,26],
  '04-window': [1,2,9,18,23,29,34],
  '05-hearth': [2,3,8,14,15,18,20],
  '06-brick': [4,6,15,21,28,39,47],
  '07-wallpaper': [4,9,17,21,27,33,37],
  '08-cards': [5,6,9,14,20,25,33],
  '09-soap': [1,3,7,9,16,22,40],
  '10-salt': [1,3,8,11,18,26,27],
};
for (const [ch, idx] of Object.entries(picks)) {
  const arr = JSON.parse(readFileSync(`assets/candidates/${ch}.json`, 'utf8'));
  console.log(`\n## ${ch}`);
  idx.forEach((i, n) => {
    const it = arr[i - 1];
    if (!it) return console.log(`  ${n + 1}. MISSING #${i}`);
    console.log(`  ${n + 1}. #${i} pageid=${it.pageid} | ${it.license} | ${it.width}x${it.height} | ${it.title}`);
  });
}
