const ballSpeed = 8;
const ballSize = 30;
const ballGravity = 0.8;
const bounceVelocity = -12;
const platformH = 5;

const bouncePlatforms = [
  { x: 190, w: 150, rise: 65 },
  { x: 385, w: 130, rise: 140 },
  { x: 200, w: 150, rise: 220 },
{ x: 400, w: 50, rise: 270 },

  { x: 775, w: 110, rise: 200 },
{ x: 505, w: 80, rise: 280 },
  { x: 625, w: 80, rise: 280 }

];

let ballX = 100;
let ballY = 300;
let ballVelocityY = 0;

function resetBounce() {
  ballX = 100;
  ballY = 300;
  ballVelocityY = 0;
}

function bounce() {
  const floorY = height - barHeightForPage(4) - 9;
  const radius = ballSize / 2;

  const exitW = 55;
  const exitH = 55;
  const exitX = width - 95;
  const exitY = floorY - 280;

  if (keyIsDown(LEFT_ARROW)) ballX -= ballSpeed;
  if (keyIsDown(RIGHT_ARROW)) ballX += ballSpeed;
  ballX = constrain(ballX, radius, width - radius);

  const previousBottom = ballY + radius;
  ballVelocityY += ballGravity;
  ballY += ballVelocityY;

  for (const platform of bouncePlatforms) {
    const platformY = floorY - platform.rise;
    const overlapsPlatform =
      ballX + radius > platform.x &&
      ballX - radius < platform.x + platform.w;

    if (
      ballVelocityY > 0 &&
      previousBottom <= platformY &&
      ballY + radius >= platformY &&
      overlapsPlatform
    ) {
      ballY = platformY - radius;
      ballVelocityY = bounceVelocity;
      break;
    }
  }

  if (ballY + radius >= floorY) {
    ballY = floorY - radius;
    ballVelocityY = bounceVelocity;
  }

  push();
  background(255);

  stroke(0);
  line(0, floorY, width, floorY);

  noStroke();
  fill(0);
  for (const platform of bouncePlatforms) {
    rect(platform.x, floorY - platform.rise, platform.w, platformH);
  }

  fill(0);
  rect(exitX, exitY, exitW, exitH);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(10);
  text('EXIT',
    exitX + exitW / 2,
    exitY + exitH / 2
  );

  drawStageSprite(
    'ball',
    ballX - radius,
    ballY - radius,
    ballSize,
    ballSize,
    () => {
      fill('orange');
      circle(ballX, ballY, ballSize);
    }
  );

  pop();
  const nearestX = constrain(ballX, exitX, exitX + exitW);
  const nearestY = constrain(ballY, exitY, exitY + exitH);
  const touchesExit = dist(ballX, ballY, nearestX, nearestY) <= radius;

  if (touchesExit) {
    completeStage(4);
  }
}