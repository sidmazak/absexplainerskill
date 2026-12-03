const { createCanvas, loadImage } = require('@napi-rs/canvas');
const fs = require('fs');

async function checkAlign(file, label) {
  const img = await loadImage(file);
  const c = createCanvas(img.width, img.height);
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, img.width, img.height).data;

  // Check white band top (should be pure white)
  let whiteTop = 0;
  for (let x = 0; x < img.width; x++) {
    const i = (0 * img.width + x) * 4;
    if (d[i] > 250 && d[i+1] > 250 && d[i+2] > 250) whiteTop++;
  }

  // Check band bottom edge (y=203) - should transition from white to black
  let bandEdgeWhite = 0, bandEdgeBlack = 0;
  for (let x = 0; x < img.width; x++) {
    const i = (203 * img.width + x) * 4;
    if (d[i] > 250 && d[i+1] > 250 && d[i+2] > 250) bandEdgeWhite++;
    if (d[i] < 10 && d[i+1] < 10 && d[i+2] < 10) bandEdgeBlack++;
  }

  // Check emblem center area (1770, 132) - should be colored disc
  let emblemPixels = 0;
  for (let y = 100; y < 164; y++) {
    for (let x = 1700; x < 1840; x++) {
      const i = (y * img.width + x) * 4;
      if (d[i] > 50 || d[i+1] > 50 || d[i+2] > 50) emblemPixels++;
    }
  }

  // Check title center area - should be black text on white
  let titleBlack = 0;
  for (let y = 72; y < 168; y++) {
    for (let x = 700; x < 1220; x++) {
      const i = (y * img.width + x) * 4;
      if (d[i] < 50 && d[i+1] < 50 && d[i+2] < 50) titleBlack++;
    }
  }

  // Check stage bottom (y=1079) - should be image content (not black)
  let stageBottomNonBlack = 0;
  for (let x = 0; x < img.width; x++) {
    const i = (1079 * img.width + x) * 4;
    if (d[i] > 10 || d[i+1] > 10 || d[i+2] > 10) stageBottomNonBlack++;
  }

  // Check still vertical centering - find top of image content in stage
  let firstContentY = -1;
  for (let y = 203; y < 1080; y++) {
    let hasContent = false;
    for (let x = 0; x < img.width; x++) {
      const i = (y * img.width + x) * 4;
      if (d[i] > 10 || d[i+1] > 10 || d[i+2] > 10) { hasContent = true; break; }
    }
    if (hasContent) { firstContentY = y; break; }
  }

  // Check horizontal centering of still at middle of stage
  const midY = 203 + 438;
  let leftEdge = -1, rightEdge = -1;
  for (let x = 0; x < img.width; x++) {
    const i = (midY * img.width + x) * 4;
    if (d[i] > 10 || d[i+1] > 10 || d[i+2] > 10) { leftEdge = x; break; }
  }
  for (let x = img.width - 1; x >= 0; x--) {
    const i = (midY * img.width + x) * 4;
    if (d[i] > 10 || d[i+1] > 10 || d[i+2] > 10) { rightEdge = x; break; }
  }
  const stillCenter = leftEdge >= 0 ? (leftEdge + rightEdge) / 2 : -1;

  console.log('\n' + label + ' (' + img.width + 'x' + img.height + '):');
  console.log('  White band top: ' + whiteTop + '/' + img.width + ' px white');
  console.log('  Band edge y=203: ' + bandEdgeWhite + ' white, ' + bandEdgeBlack + ' black');
  console.log('  Emblem region (1700-1840, 100-164): ' + emblemPixels + ' non-black px');
  console.log('  Title region (700-1220, 72-168): ' + titleBlack + ' black px');
  console.log('  Stage bottom y=1079: ' + stageBottomNonBlack + '/' + img.width + ' non-black');
  console.log('  First content in stage: y=' + firstContentY + ' (expected 203)');
  console.log('  Still edges at mid: left=' + leftEdge + ', right=' + rightEdge + ', center=' + stillCenter.toFixed(1) + ' (expected 960)');
}

const files = ['frames/still_0_000.png', 'frames/still_2_000.png', 'frames/still_64_000.png', 'frames/still_150_000.png', 'frames/still_300_000.png', 'frames/still_550_000.png', 'frames/still_845_000.png', 'frames/still_870_000.png'];
for (const f of files) {
  await checkAlign(f, f);
}