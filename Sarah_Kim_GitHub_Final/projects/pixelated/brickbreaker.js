let brickPaddleX = 250;
let brickPaddleY = 414;
let brickPaddleW = 100;
let brickBallX = 300;
let brickBallY = 375;
let brickVX = 3.2;
let brickVY = -4.4;
let bricks = [];
let brickLives = 30;
let brickLost = false;

function resetBrickBreaker() {
  brickPaddleX = 250;
  brickPaddleY = height - barHeightForPage(5) - 25;
  brickBallX = width / 2;
  brickBallY = brickPaddleY - 35;
  brickVX = 3.2;
  brickVY = -4.4;
  brickLives = 30;
  brickLost = false;
  bricks = [];
  for (let row = 0; row < barHeightForPage(5)/80; row++) {
    for (let col = 0; col < width/20; col++) {
      bricks.push({
        x:  col * 20,
        y:  250 + row * 20,
        w: 20,
        h: 20,
        alive: true,
      });
    }
  }
}
function brickBreaker() {
  background(255);
  const top = barHeightForPage(5);
  const bottom = height - top;
  push();
  noStroke();
  fill(30);
  textAlign(LEFT, TOP);
  textSize(12);
  text("LIVES: " + brickLives, 14, bottom - 19);
  for (const b of bricks) {
    if (!b.alive) continue;
    fill(0);
    rect(b.x, b.y, b.w, b.h);
  }
  fill(55);
  rect(brickPaddleX, brickPaddleY, brickPaddleW, 15);
  drawStageSprite("sball", brickBallX - 9, brickBallY - 9, 18, 18, () => {
    fill("orange");
    circle(brickBallX, brickBallY, 18);
  });
  pop();

  if (brickLost) {
    cursor();
    push();
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(25);
    text("File Successfully Deleted", width / 2, height / 2);
    textSize(13);
    pop();
    return;
  }
  noCursor();
  brickPaddleX = mouseX
  // if (keyIsDown(LEFT_ARROW)) brickPaddleX -= 10;
  // if (keyIsDown(RIGHT_ARROW)) brickPaddleX += 10;
  brickPaddleX = constrain(brickPaddleX, 0, width - brickPaddleW);
  brickBallX += brickVX;
  brickBallY += brickVY;
  const radius = 9;
  if (brickBallX <= radius || brickBallX >= width - radius) brickVX *= -1;
  if (brickBallY <= top + radius + 5) brickVY = abs(brickVY);

  if (
    brickVY > 0 &&
    brickBallY + radius >= brickPaddleY &&
    brickBallY - radius <= brickPaddleY + 12 &&
    brickBallX >= brickPaddleX - radius &&
    brickBallX <= brickPaddleX + brickPaddleW + radius
  ) {
    brickBallY = brickPaddleY - radius;
    brickVY = -abs(brickVY);
    const hit =
      (brickBallX - (brickPaddleX + brickPaddleW / 2)) / (brickPaddleW / 2);
    brickVX = constrain(hit * 5, -5, 5);
    if (abs(brickVX) < 1.5) brickVX = brickVX < 0 ? -1.5 : 1.5;
  }

  for (const b of bricks) {
    if (!b.alive) continue;
    if (
      brickBallX + radius > b.x &&
      brickBallX - radius < b.x + b.w &&
      brickBallY + radius > b.y &&
      brickBallY - radius < b.y + b.h
    ) {
      b.alive = false;
      brickVY *= -1;
      break;
    }
  }
  if (bricks.every((b) => !b.alive)) {
    completeStage(5);
    return;
  }
  if (brickBallY > bottom + radius) {
    brickLives--;
    if (brickLives <= 0) brickLost = true;
    else {
      brickBallX = brickPaddleX + brickPaddleW / 2;
      brickBallY = brickPaddleY - 35;
      brickVX = 3.2;
      brickVY = -4.4;
    }
  }
}
