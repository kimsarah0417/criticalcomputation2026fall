const endingVoidWidth = 1000;
const endingFallDistance = 95;
const endingWalkSpeed = 0.28;
const endingScrollSmoothing = 145;
const endingSceneFadeDuration = 1400;

let endingWalkX = 500;
let endingScroll = 0;
let endingFacing = 1;

// 20–23: walk captions, 24–25: webcam dialogue, 26–27: credits.
let endingWalkLine = 20;
let endingIconSeen = false;
let endingCenterReached = false;
let endingWebcamStep = 0;

let endingVideo = null;
let endingCameraPending = false;
let endingCameraMessage = "";
let endingFadeStart = null;

let endingBreakStart = null;
let endingBreakLetters = [];

function stopEndingWebcam() {
  if (!endingVideo) return;

  endingVideo.pause();
  endingVideo.srcObject?.getTracks().forEach((track) => track.stop());
  endingVideo.srcObject = null;
  endingVideo = null;
}

function resetEscapeEnding() {
  stopEndingWebcam();

  endingWalkX = width / 2;
  endingScroll = 0;
  endingFacing = 1;
  endingWalkLine = 20;
  endingIconSeen = false;
  endingCenterReached = false;
  endingWebcamStep = 0;

  endingCameraPending = false;
  endingCameraMessage = "";
  endingFadeStart = null;

  endingBreakStart = null;
  endingBreakLetters = [];
}

function endingText(id, fallback = "") {
  const line = dialogueData.find((entry) => Number(entry.id) === id);
  return line?.text?.trim() || fallback;
}

function endingComputerFrame() {
  const computer = dialogueBackgrounds.bgending;
  const aspect = computer ? computer.width / computer.height : 1616 / 1112;
  const w = min(width * 0.86, height * 0.78 * aspect);
  const h = w / aspect;

  return {
    x: width + endingVoidWidth,
    y: (height - h) / 2,
    w,
    h,
  };
}

function endingCameraBox(frame) {
  return {
    x: frame.x + frame.w * 0.48 - endingScroll,
    y: frame.y,
    w: frame.w * 0.08,
    h: frame.h * 0.058,
  };
}

function isEndingWebcamReady() {
  return Boolean(
    endingVideo &&
    endingVideo.readyState >= 2 &&
    endingVideo.videoWidth > 0 &&
    endingVideo.videoHeight > 0
  );
}

function drawEnding() {
  if (endingWebcamStep >= 26) {
    drawEndingCredits();
    return;
  }

  const frame = endingComputerFrame();
  const bar = barHeightForPage(6);
  const floorY = height - bar;
  const landingX = width + endingFallDistance;
  const frameStep = min(deltaTime, 40);
  let direction = 0;

  if (!endingVideo && !endingCameraPending) {
    direction =
      Number(keyIsDown(RIGHT_ARROW)) - Number(keyIsDown(LEFT_ARROW));

    if (direction !== 0) {
      endingFacing = direction;
      endingWalkX = constrain(
        endingWalkX + direction * frameStep * endingWalkSpeed,
        24,
        frame.x + frame.w - 24
      );
    }

    const maxScroll = max(0, frame.x + frame.w + 35 - width);
    const keepVectoryVisible = max(0, endingWalkX - width + 28);
    const targetScroll = constrain(keepVectoryVisible, 0, maxScroll);
    const smoothScroll = lerp(
      endingScroll,
      targetScroll,
      1 - Math.exp(-frameStep / endingScrollSmoothing)
    );

    endingScroll = constrain(
      max(smoothScroll, keepVectoryVisible),
      0,
      maxScroll
    );

    const iconScreenX = frame.x + frame.w * 0.86 - endingScroll;

    if (endingWalkX >= landingX && iconScreenX <= width - 40) {
      endingIconSeen = true;
    }

    if (endingWalkX >= frame.x + frame.w / 2) {
      endingCenterReached = true;
    }
  }

  const videoReady = isEndingWebcamReady();

  if (videoReady && endingFadeStart === null) {
    endingFadeStart = millis();
  }

  const webcamElapsed = endingFadeStart === null
    ? 0
    : millis() - endingFadeStart;

  const sceneOpacity = videoReady
    ? 1 - constrain(webcamElapsed / endingSceneFadeDuration, 0, 1)
    : 1;

  clear();

  if (videoReady) drawEndingWebcam();

  if (sceneOpacity > 0) {
    drawEndingWorld(frame, bar, floorY, sceneOpacity, videoReady);
  }

  const fall = constrain((endingWalkX - width) / endingFallDistance, 0, 1);
  const feetY = lerp(floorY, height - 12, fall * fall);
  if (!videoReady) {
  drawEndingVectory(direction, feetY);
}

  // Each screen can display only one regular caption at a time.
  if (videoReady && endingWebcamStep >= 24) {
    drawEndingCaption(
      endingText(endingWebcamStep),
      width / 2,
      height / 2,
      27
    );
  } else if (endingCameraMessage) {
    drawEndingCaption(endingCameraMessage, width / 2, height - 35, 20);
  } else if (!endingVideo && !endingCameraPending) {
    drawEndingWalkCaption(frame);
  }
}

function isEndingWalkCaptionVisible() {
  if (endingWalkLine <= 21) return endingIconSeen;
  return endingCenterReached;
}

function drawEndingWalkCaption(frame) {
  if (!isEndingWalkCaptionVisible()) return;

  const message = endingText(endingWalkLine);

  if (endingWalkLine <= 21) {
    drawEndingCaption(message, width / 2, height / 2, 25);
    return;
  }

  const computerCenterX = frame.x + frame.w / 2 - endingScroll;

  drawEndingCaption(
    message,
    constrain(computerCenterX, 210, width - 210),
    max(30, frame.y - 28),
    23
  );
}

function drawEndingCredits() {
  background(0);

  const credit = endingText(26, "Thanks for playing.<br>I mean it.");
  const lines = credit
    .replace(/&lt;br\s*\/?&gt;/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  let firstLine = lines[0] || "Thanks for playing.";
  let secondLine = lines.slice(1).join(" ");
  const combined = firstLine.match(/^(.*?)\s*(I mean it[.!]?)$/i);

  if (!secondLine && combined) {
    firstLine = combined[1].trim() || "Thanks for playing.";
    secondLine = combined[2];
  }

  drawEndingCaption(firstLine, width / 2, height / 2 - 18, 32);

  if (endingWebcamStep === 27) {
    drawEndingCaption(secondLine || "I mean it.", width / 2, height / 2 + 28, 24);
  }
}

function drawEndingWebcam() {
  const videoScale = max(
    width / endingVideo.videoWidth,
    height / endingVideo.videoHeight
  );
  const videoW = endingVideo.videoWidth * videoScale;
  const videoH = endingVideo.videoHeight * videoScale;
  const context = drawingContext;

  context.save();
  context.globalAlpha = 1;
  context.translate(width, 0);
  context.scale(-1, 1);

  context.drawImage(
    endingVideo,
    (width - videoW) / 2,
    (height - videoH) / 2,
    videoW,
    videoH
  );

  context.restore();
}

function drawEndingWorld(frame, bar, floorY, opacity, videoReady) {
  push();
  drawingContext.globalAlpha = opacity;
  noStroke();

  if (videoReady) {
    fill("#fbfbfb");
    rect(0, 0, width, height);
  }

  translate(-endingScroll, 0);

  fill(0);
  rect(0, 0, width, bar);
  rect(0, floorY, width, height - floorY);

  const computer = dialogueBackgrounds.bgending;
  if (computer) image(computer, frame.x, frame.y, frame.w, frame.h);

  pop();
}

function drawEndingVectory(direction, feetY) {
  const step = direction !== 0 && floor(millis() / 110) % 2 === 1
    ? "run2"
    : "run";

  push();
  drawingContext.globalAlpha = 1;
  translate(endingWalkX - endingScroll, feetY - 64);
  scale(endingFacing, 1);

  drawStageSprite(step, -20, 0, 40, 64, () => {
    noStroke();
    fill("orange");
    rect(-20, 0, 40, 64);
  });

  pop();
}

function drawEndingCaption(message, x, y, size) {
  if (!message) return;

  push();
  drawingContext.globalAlpha = 1;
  textAlign(CENTER, CENTER);
  textSize(size);
  stroke(0);
  strokeWeight(4);
  fill(255);
  text(message, x, y);
  pop();
}

async function clickEndingCamera() {
  if (dialogueActive || endingCameraPending) return;

  if (endingWebcamStep === 27) {
    resetEscapeEnding();
    page = 0;
    mainPage();
    return;
  }

  if (endingWebcamStep === 26) {
    endingWebcamStep = 27;
    return;
  }

  if (endingVideo) {
    if (!isEndingWebcamReady()) return;

    if (endingWebcamStep === 0) {
      endingWebcamStep = 24;
    } else if (endingWebcamStep === 24) {
      endingWebcamStep = 25;
    } else if (endingWebcamStep === 25) {
      stopEndingWebcam();
      endingWebcamStep = 26;
    }

    return;
  }

  if (!isEndingWalkCaptionVisible()) return;

  if (endingWalkLine < 23) {
    endingWalkLine++;
    return;
  }

  if (!dialogueBackgrounds.bgending) return;
  if (!mouseInsideBox(endingCameraBox(endingComputerFrame()))) return;

  endingCameraPending = true;
  let stream;

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false,
    });

    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;

    await video.play();

    endingVideo = video;
    endingFadeStart = null;
    endingCameraMessage = "";
  } catch (error) {
    stream?.getTracks().forEach((track) => track.stop());
    endingCameraMessage = "Camera unavailable. Click the camera to try again.";
    console.warn("Ending camera unavailable:", error);
  } finally {
    endingCameraPending = false;
  }
}

function isEndingBreakLine() {
  const line = activeLines[dialogueIndex];
  return page === 6 && dialogueActive && Number(line?.id) === 19;
}

function drawEndingBreakLine() {
  const line = activeLines[dialogueIndex];
  const speaker = line.speaker ?? "";
  const showCharacter = speaker === "???" ||
    speaker.toLowerCase() === "vectory";

  drawDialogueBackground(line, lastStageImage);
  drawLetterbox(barHeightForPage(6));

  if (showCharacter) {
    push();
    noStroke();
    fill(0, 0, 0, 145);
    rect(0, 0, width, height);
    drawDialogueCharacter();
    pop();
  }

  if (endingBreakStart === null) {
    drawDialogueTextBox(line, showCharacter);
    return;
  }

  drawDialogueTextBox({ ...line, text: "" }, showCharacter);

  const elapsed = millis() - endingBreakStart;
  const startX = 30;
  const startY = 660;

  push();
  textSize(24);
  textAlign(LEFT, TOP);
  noStroke();
  fill(240);

  if (endingBreakLetters.length === 0) {
    endingBreakLetters = line.text.split("").map((letter, index) => ({
      letter,
      x: startX + textWidth(line.text.slice(0, index)),
      delay: random(0, 240),
      drift: random(-14, 14),
      angle: random(-0.55, 0.55),
      acceleration: random(380, 660),
    }));
  }

  let lettersStillVisible = false;

  for (const piece of endingBreakLetters) {
    if (piece.letter === " ") continue;

    const seconds = max(0, (elapsed - piece.delay) / 1000);
    const y = startY + piece.acceleration * seconds ** 2;
    if (y > height + 40) continue;

    lettersStillVisible = true;
    const progress = min(seconds / 0.65, 1);

    push();
    translate(piece.x + piece.drift * progress, y);
    rotate(piece.angle * progress);
    text(piece.letter, 0, 0);
    pop();
  }

  pop();

  if (!lettersStillVisible) {
    endingBreakStart = null;
    endingBreakLetters = [];
    nextDialogue(true);
  }
}