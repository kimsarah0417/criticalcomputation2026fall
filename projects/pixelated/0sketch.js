const testEndingOnly = false;

let page = 0;
let ready = false;
let lastStageImage = null;
let endingStart = 0;
let originalBlocks = [];
let vectoryDrag = null;

const stageBars = [0, 75, 100, 150, 200, 250, 300];

function barHeightForPage(n) {
  return stageBars[constrain(n, 0, 6)];
}

async function setup() {
  const canvas = createCanvas(1000, 800);
  canvas.style("display", "block");
  canvas.style("position", "absolute");
  canvas.style("left", "50%");
  canvas.style("top", "50%");
  canvas.style("transform", "translate(-50%, -50%)");

  frameRate(60);
  originalBlocks = blocks.map((block) => ({ ...block }));
  resetAllLevels();

  await setupSprites();
  await setupDialogue();

  const pixelifyFont = await loadFont("PixelifySans-VariableFont_wght.ttf");
  textFont(pixelifyFont);

  if (testEndingOnly) {
    lastStageImage = null;
    startStageSix();
  }

  ready = true;
}

function startStageSix() {
  page = 6;
  resetEscapeEnding();
  endingStart = millis();

  startDialogue("stage6");

  // Only these two lines belong in the regular dialogue box.
  activeLines = [18, 19]
    .map((id) => dialogueData.find((line) => Number(line.id) === id))
    .filter(Boolean);

  dialogueIndex = 0;
  dialogueActive = activeLines.length > 0;
}

function draw() {
  if (!ready) {
    background(255);
    fill(40);
    textSize(18);
    textAlign(CENTER, CENTER);
    text("Loading PIXELATED...", width / 2, height / 2);
    return;
  }

  if (dialogueActive) {
    if (isEndingBreakLine()) {
      drawEndingBreakLine();
    } else {
      drawDialogueScene(lastStageImage);
    }
    return;
  }

  if (page === 6) {
    drawEnding();
    return;
  }

  background(255);

  switch (page) {
    case 0:
      mainPage();
      return;
    case 1:
      dodge();
      break;
    case 2:
      platformer();
      break;
    case 3:
      slideblock();
      break;
    case 4:
      bounce();
      break;
    case 5:
      brickBreaker();
      break;
  }

  drawLetterbox(barHeightForPage(page));

  if (hasLostCurrentStage()) {
    drawReturnToStartPrompt();
  }
}

function drawLetterbox(h) {
  push();
  noStroke();
  fill(0);
  rect(0, 0, width, h);
  rect(0, height - h, width, h);
  pop();
}

function hasLostCurrentStage() {
  return (page === 1 && scenenum === 2) ||
    (page === 2 && gameOver) ||
    (page === 5 && brickLost);
}

function drawReturnToStartPrompt() {
  const bar = barHeightForPage(page);

  push();
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(20);
  text("Click to return to START", width / 2, height - bar / 2);
  pop();
}

function completeStage(finishedPage) {
  if (dialogueActive || page !== finishedPage) return;

  lastStageImage = get();

  if (finishedPage === 5) {
    startStageSix();
    cursor();
    return;
  }

  page = finishedPage + 1;
  startDialogue("stage" + page);
}

function beginGame() {
  resetAllLevels();
  page = 1;
  lastStageImage = null;
  startDialogue("intro");
}

function resetAllLevels() {
  resetDodge();
  resetPlatformer();
  resetSlidingPuzzle();
  resetBounce();
  resetBrickBreaker();
}

function resetSlidingPuzzle() {
  if (!originalBlocks.length) return;

  blocks = originalBlocks.map((block) => ({ ...block }));
  selected = null;
  slideWon = false;
}

function restartCurrentStage() {
  if (page === 1) resetDodge();
  if (page === 2) resetPlatformer();
  if (page === 5) resetBrickBreaker();
}

function mousePressed() {
  if (!ready) return;

  if (isEndingBreakLine()) {
    if (endingBreakStart === null) {
      endingBreakStart = millis();
    }
    return;
  }

  if (handleDialogueMousePressed()) return;

  if (dialogueActive) {
    nextDialogue();
    return;
  }

  if (hasLostCurrentStage()) {
    beginGame();
    return;
  }

  if (page === 0) {
    startMousePressed();
  } else if (page === 3) {
    slideMousePressed();
  } else if (page === 6) {
    void clickEndingCamera();
  }
}

function mouseDragged() {
  if (!dialogueActive && page === 3) {
    slideMouseDragged();
  }
  return false;
}

function mouseReleased() {
  if (handleDialogueMouseReleased()) return;

  if (!dialogueActive && page === 3) {
    slideMouseReleased();
    if (slideWon) completeStage(3);
  }

  return false;
}

function keyPressed() {
  if (!ready) return false;

  if (dialogueActive) {
    if (keyCode === ENTER && !isEndingBreakLine()) {
      nextDialogue();
    }
    return false;
  }

  if (page === 2 && key === " ") {
    if (gameOver) {
      resetPlatformer();
    } else if (playerY + 100 >= groundY - 1) {
      velocityY = -12;
    }
  }

  const restartKey = key === " " || key === "r" || key === "R";

  if (page === 1 && scenenum === 2 && restartKey) resetDodge();
  if (page === 5 && brickLost && restartKey) resetBrickBreaker();

  return false;
}