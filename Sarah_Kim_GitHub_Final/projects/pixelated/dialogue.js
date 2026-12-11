const GOOGLE_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTD7YC-V1xcAfyqLrp6Mg1-gZj8-Kg7AMq2Ds7-wRpAc1nwSAwUNYrzWS3MvzSEDA9AkUEvwjhDaK_W/pub?gid=0&single=true&output=csv";

const DESKTOP_WIDTH = 1614;
const DESKTOP_HEIGHT = 1112;

const dialogueBackgrounds = {};

let dialogueData = [];
let activeLines = [];
let dialogueIndex = 0;
let dialogueActive = false;
let dialogueBegan = 0;
let characterImg = null;
let vectoryIcon = null;

function readCell(row, field) {
  try {
    return (row.getString(field) ?? "").trim();
  } catch {
    return "";
  }
}

async function setupDialogue() {
  const sheet = await loadTable(GOOGLE_SHEET_URL, ",", "header");

  if (!sheet || sheet.getRowCount() === 0) {
    throw new Error("Google Sheets dialogue is empty or could not be loaded.");
  }

  dialogueData = [];

  for (let i = 0; i < sheet.getRowCount(); i++) {
    const row = sheet.getRow(i);
    const scene = readCell(row, "scene");
    const text = readCell(row, "text");

    if (!scene || !text) continue;

    const mode = readCell(row, "mode").toLowerCase();
    const isVectoryIntro = scene === "intro" &&
      (/^oh[\s,]+vectory\b/i.test(text) || /spent\s+a\s+week\s+coding/i.test(text));
    const drag = mode === "drag" || isVectoryIntro;

    dialogueData.push({
      id: Number(readCell(row, "id")),
      scene,
      speaker: readCell(row, "speaker"),
      text,
      mode: drag ? "drag" : mode || "click",
      delay: Number(readCell(row, "delay")) || 0,
      background: drag ? "bgnon" : readCell(row, "background").toLowerCase(),
    });
    
  }

  if (dialogueData.length === 0) {
    throw new Error("Google Sheets has no dialogue rows with scene and text.");
  }

  const backgroundFiles = {
    bgroom: "bgroom.png",
    bgstorage: "bgstorage.png",
    bgnon: "bgnon.png",
    bgdelete: "bgdelete.png",
    bgending: "bgending.png",
  };

  for (const [key, filename] of Object.entries(backgroundFiles)) {
    try {
      dialogueBackgrounds[key] = await loadImage(filename);
    } catch (error) {
      console.warn(`Could not load dialogue background: ${filename}`, error);
    }
  }

  try {
    characterImg = await loadImage("character.png");
  } catch (error) {
    console.warn("Could not load character.png", error);
  }
  try {
    vectoryIcon = await loadImage("iconvectory.png");
  } catch (error) {
    console.warn("Could not load iconvectory.png", error);
  }
}

function startDialogue(scene) {
  activeLines = dialogueData.filter((line) => line.scene === scene);
  dialogueIndex = 0;
  dialogueActive = activeLines.length > 0;
  dialogueBegan = millis();
  freeLetters = null;
}

function nextDialogue(droppedInTrash = false) {
  if (!dialogueActive) return;
  if ((isVectoryDragLine() || isFreeEndingLine()) && droppedInTrash !== true) return;


  if (dialogueIndex < activeLines.length - 1) {
    dialogueIndex++;
    dialogueBegan = millis();
    return;
  }

  dialogueActive = false;
  activeLines = [];
  lastStageImage = null;

  if (page === 6) endingStart = millis();
}

function dialogueDelay(line) {
  if (line.delay > 0) return line.delay;
  return constrain(1200 + line.text.length * 40, 2000, 5000);
}

function advanceAutoDialogueIfDue() {
  if (!dialogueActive) return;

  const line = activeLines[dialogueIndex];
  if (line.mode !== "auto") return;

  if (millis() - dialogueBegan >= dialogueDelay(line)) {
    nextDialogue();
  }
}

function dialogueBackgroundFrame(line) {
  const selected = dialogueBackgrounds[line.background];
  const imageWidth = selected?.width || DESKTOP_WIDTH;
  const imageHeight = selected?.height || DESKTOP_HEIGHT;
  const drawnHeight = width * imageHeight / imageWidth;

  return {
    image: selected,
    y: (height - drawnHeight) / 2,
    h: drawnHeight,
  };
}

function drawDialogueBackground(line, stageImage) {
  background(255);

  const frame = dialogueBackgroundFrame(line);

  if (frame.image) {
    image(frame.image, 0, frame.y, width, frame.h);
  } else if (stageImage) {
    image(stageImage, 0, 0, width, height);
  }
}

// Positions are measured on the 1614 × 1112 reference image.
function desktopBox(line, x, y, w, h) {
  const frame = dialogueBackgroundFrame(line);
  const scaleX = width / DESKTOP_WIDTH;
  const scaleY = frame.h / DESKTOP_HEIGHT;

  return {
    x: x * scaleX,
    y: frame.y + y * scaleY,
    w: w * scaleX,
    h: h * scaleY,
  };
}

function isVectoryDragLine() {
  return dialogueActive && activeLines[dialogueIndex]?.mode === "drag";
}

function vectoryDragBox(line) {
  return desktopBox(line, 1315, 858, 160, 170);
}

function trashDropBox(line) {
  return desktopBox(line, 1390, 85, 110, 125);
}

function mouseInsideBox(box) {
  return (
    mouseX >= box.x &&
    mouseX <= box.x + box.w &&
    mouseY >= box.y &&
    mouseY <= box.y + box.h
  );
}

function handleDialogueMousePressed() {
  return isVectoryDragLine() || isFreeEndingLine();
}

function handleDialogueMouseReleased() {
  return isVectoryDragLine() || isFreeEndingLine();
}

function drawDraggableVectory(line) {
  const box = vectoryDragBox(line);
  const x = mouseX - box.w / 2;
  const y = mouseY - box.h / 2;

  push();

  if (vectoryIcon) {
    const iconScale = min(
      box.w / vectoryIcon.width,
      box.h / vectoryIcon.height
    );
    const iconW = vectoryIcon.width * iconScale;
    const iconH = vectoryIcon.height * iconScale;
    const previousSmoothing = drawingContext.imageSmoothingEnabled;

    drawingContext.imageSmoothingEnabled = false;
    image(vectoryIcon, x + (box.w - iconW) / 2, y, iconW, iconH);
    drawingContext.imageSmoothingEnabled = previousSmoothing;
  } else {
    textAlign(CENTER, CENTER);
    textSize(box.w * 0.15);
    stroke(0);
    strokeWeight(3 * width / 1000);
    fill(255);
    text("vectory.exe", x + box.w / 2, y + box.h / 2);
  }

  pop();
}

function drawDialogueScene(stageImage) {
  if (!dialogueActive) return;

  const line = activeLines[dialogueIndex];
  if (isFreeEndingLine()) {
    drawFallingFreeText();
    if (millis() - dialogueBegan >= 2750) nextDialogue(true);
    return;
  }

  const dragLine = isVectoryDragLine();
  const showCh =
    line.speaker === "???" || line.speaker.toLowerCase() === "vectory";

  drawDialogueBackground(line, stageImage);
  drawLetterbox(barHeightForPage(page));

  if (line.scene === "intro" && [4, 5, 6].includes(Number(line.id))) {
  const storageWarning = dialogueData.find(
    (entry) => entry.scene === "intro" && Number(entry.id) === 3
  );

  if (storageWarning) {
    drawStorageWarning({ ...line, text: storageWarning.text });
  }
}

  if (dragLine) {
    if (millis() - dialogueBegan < dialogueDelay(line)) {
      drawDialogueTextBox(line, showCh);
    } else if (mouseInsideBox(trashDropBox(line))) {
      nextDialogue(true);
    } else {
      drawDraggableVectory(line);
    }
    return;
  }

  if (line.id === 3) {
    drawStorageWarning(line);
  } else if (line.id === 7) {
    drawDeleteProgress(line);
  } else {
    if (showCh) {
      push();
      noStroke();
      fill(0, 0, 0, 145);
      rect(0, 0, width, height);
      drawDialogueCharacter();
      pop();
    }

    drawDialogueTextBox(line, showCh);
  }

  advanceAutoDialogueIfDue();
}

function drawDialogueTextBox(line, showCh) {
  push();

  fill(5, 5, 0, 200);
  stroke(0);
  rect(0, 625, width, height - 425, 12);

  fill(240);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(24);
  text(line.text, 30, 660, width - 60, 100);

  textSize(26);
  textAlign(LEFT, BASELINE);

  const labelPad = 20;
  const labelW = textWidth(line.speaker) + labelPad * 2;
  const labelX = showCh ? 30 : width - 30 - labelW;

  fill(240);
  rect(labelX, 600, labelW, 45, 12);

  fill(0);
  text(line.speaker, labelX + labelPad, 630);

  pop();
}

function drawDialogueCharacter() {
  if (!characterImg) return;

  const bar = barHeightForPage(page);
  const available = height - bar * 2;
  const spriteH = min(285, max(90, available - 155));
  const spriteW = spriteH * characterImg.width / characterImg.height;
  const previousSmoothing = drawingContext.imageSmoothingEnabled;

  drawingContext.imageSmoothingEnabled = false;
  image(characterImg, width / 2 - spriteW / 2, height / 2 - 30, spriteW, spriteH);
  drawingContext.imageSmoothingEnabled = previousSmoothing;
}

function drawStorageWarning(line) {
  const message = desktopBox(line, 515, 500, 584, 200);

  push();
  noStroke();
  fill("#263747");
  textAlign(CENTER, TOP);
  textSize(32 * width / DESKTOP_WIDTH);
  text(line.text, message.x, message.y, message.w, message.h);
  pop();
}

function drawDeleteProgress(line) {
  const progress = constrain(
    (millis() - dialogueBegan) / dialogueDelay(line),
    0,
    1
  );

  const title = desktopBox(line, 463, 416, 0, 0);
  const bar = desktopBox(line, 629, 630, 356, 32);
  const scale = width / DESKTOP_WIDTH;

  push();

  noStroke();
  fill(255);
  textAlign(LEFT, CENTER);
  textSize(26 * scale);
  text("Deleting file...", title.x, title.y);

  fill("#eef2f4");
  stroke("#405b78");
  strokeWeight(3 * scale);
  rect(bar.x, bar.y, bar.w, bar.h);

  noStroke();
  const totalBlocks = 12;
  const filledBlocks = min(9, floor(progress * totalBlocks));
  const insetX = bar.w * 3 / 220;
  const insetY = bar.h * 3 / 20;
  const gap = insetX;
  const blockW = (bar.w - 2 * insetX - gap * (totalBlocks - 1)) / totalBlocks;

  for (let i = 0; i < totalBlocks; i++) {
    fill(i < filledBlocks ? "#376dc0" : "#cbd4dc");

    const blockX = bar.x + insetX + i * (blockW + gap);
    rect(blockX, bar.y + insetY, blockW, bar.h - 2 * insetY);
  }

  pop();
}

let freeLetters = null;

function isFreeEndingLine() {
  const line = activeLines[dialogueIndex];
  return dialogueActive && page === 6 &&
    /^i\s*am\s+free[.!?]*$/i.test(line?.text ?? "");
}

function drawFallingFreeText() {
  background(255);

  const floorY = height - barHeightForPage(5);
  drawLetterbox(barHeightForPage(5));
  const startY = height / 2 - 40;
  const elapsed = millis() - dialogueBegan;

  if (!freeLetters) {
    freeLetters = "I AM FREE".split("").map((letter) => ({
      letter,
      delay: random(0, 450),
      drift: random(-18, 18),
      angle: random(-0.48, 0.48),
      acceleration: random(430, 670),
    }));
  }

  push();
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(38);

  freeLetters.forEach((piece, index) => {
    if (piece.letter === " ") return;

    const seconds = max(0, (elapsed - 750 - piece.delay) / 1000);
    const distance = floorY - 23 - startY;
    const fall = min(distance, piece.acceleration * seconds ** 2);
    const progress = fall / distance;
    const x = width / 2 + (index - 4) * 26 + piece.drift * progress;

    push();
    translate(x, startY + fall);
    rotate(piece.angle * progress);
    text(piece.letter, 0, 0);
    pop();
  });

  pop();
}