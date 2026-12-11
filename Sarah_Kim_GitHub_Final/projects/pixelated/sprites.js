let stageSprites = {};
const STAGE_SPRITES = ['run', 'run2', 'jump', 'rect', 'ball', 'sball'];

async function setupSprites() {
  for (const key of STAGE_SPRITES) {
    try { stageSprites[key] = await loadImage(key + '.png'); }
    catch (error) { stageSprites[key] = null; }
  }
}

function drawStageSprite(key, x, y, w, h, fallback) {
  let spriteKey = key;
  if (key === 'run') {
    const running = (page === 2) || (page === 1 &&
      (keyIsDown(LEFT_ARROW) || keyIsDown(RIGHT_ARROW) ||
       keyIsDown(UP_ARROW) || keyIsDown(DOWN_ARROW)));
    if (running && floor(frameCount / 5) % 2 === 1) spriteKey = 'run2';
  }
  const sprite = stageSprites[spriteKey] || stageSprites[key];
  if (!sprite || !sprite.width || !sprite.height) {
    if (fallback) fallback();
    return;
  }
  let sw, sh;
  if (key === 'run' || key === 'jump') {
    sh = h;
    sw = sprite.width * h / sprite.height;
  } else {
    const scale = Math.min(w / sprite.width, h / sprite.height);
    sw = sprite.width * scale;
    sh = sprite.height * scale;
  }
  push();
  const prior = drawingContext.imageSmoothingEnabled;
  drawingContext.imageSmoothingEnabled = false;
  image(sprite, x + (w - sw) / 2, y + h - sh, sw, sh);
  drawingContext.imageSmoothingEnabled = prior;
  pop();
}
