let gameOver = false;
let velocityY = 0;
let playerY = 200;
let groundY = 520;

const playerX = 100;
const runnerPlayerW = 40;
const runnerPlayerH = 100;
const runnerGravity = 0.6;
const runnerObstacleSpeed = 5;
const runnerObstacleHeight = 40;
const obstacleCount = 10;

let runnerObstacles = [];
let runnerExitX = 1000;

function resetPlatformer() {
  gameOver = false;
  groundY = height - barHeightForPage(2) - 8;
  playerY = groundY - runnerPlayerH;
  velocityY = 0;
  runnerExitX = width;

  runnerObstacles = [];
  let nextX = width;

  for (let i = 0; i < obstacleCount; i++) {
    const obstacleWidth = random(35, 80);
    runnerObstacles.push({ x: nextX, w: obstacleWidth });
    nextX += obstacleWidth + random(280, 540);
  }
}

function platformer() {
  background(255);

  if (gameOver) {
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(37);
    text('GAME OVER', width / 2, height / 2);
    return;
  }

  velocityY += runnerGravity;
  playerY += velocityY;

  if (playerY + runnerPlayerH >= groundY) {
    playerY = groundY - runnerPlayerH;
    velocityY = 0;
  }

  stroke(0);
  line(0, groundY, width, groundY);
  noStroke();

  const sprite = abs(velocityY) > 0.01 ? 'jump' : 'run';
  drawStageSprite(sprite, playerX, playerY, runnerPlayerW, runnerPlayerH, () => {
    fill('orange');
    rect(playerX, playerY, runnerPlayerW, runnerPlayerH);
  });

  const lastObstacle = runnerObstacles[runnerObstacles.length - 1];

  if (lastObstacle && lastObstacle.x + lastObstacle.w >= 0) {
    const obstacleY = groundY - runnerObstacleHeight;

    for (const obstacle of runnerObstacles) {
      obstacle.x -= runnerObstacleSpeed;

      if (obstacle.x + obstacle.w < 0 || obstacle.x > width) continue;

      fill('red');
      rect(obstacle.x, obstacleY, obstacle.w, runnerObstacleHeight);

      const overlapsX =
        playerX < obstacle.x + obstacle.w &&
        playerX + runnerPlayerW > obstacle.x;
      const overlapsY =
        playerY < groundY && playerY + runnerPlayerH > obstacleY;

      if (overlapsX && overlapsY) {
        gameOver = true;
        break;
      }
    }
    return;
  }

  runnerExitX -= 4;
  fill(0);
  rect(runnerExitX, groundY - 120, 65, 120);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(13);
  text('EXIT', runnerExitX + 32, groundY - 60);

  if (runnerExitX <= playerX + runnerPlayerW) {
    completeStage(2);
  }
}