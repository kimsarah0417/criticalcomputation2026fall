
let selected = null;
let cellSize = 80;
let offsetX = 500 - cellSize*3;
let offsetY = 165;
let gap = 5;

let startMouseX, startMouseY;
let startX, startY;
let slideWon = false;

let blocks = [
  {x:0, y:0, len:3, dir:"h", color:"white", target:"block"},
  {x:3, y:0, len:2, dir:"v", color:"white", target:"block"},
  {x:5, y:0, len:3, dir:"v", color:"white", target:"block"},
  {x:2, y:1, len:2, dir:"v", color:"white", target:"block"},
  {x:0, y:2, len:2, dir:"h", color:"orange", target:"character"},
  {x:1, y:3, len:2, dir:"v", color:"white", target:"block"},
  {x:2, y:3, len:2, dir:"h", color:"white", target:"block"},
  {x:4, y:3, len:2, dir:"h", color:"white", target:"block"},
  {x:2, y:4, len:2, dir:"v", color:"white", target:"block"},
  {x:4, y:4, len:2, dir:"h", color:"white", target:"block"},
  {x:4, y:5, len:2, dir:"h", color:"white", target:"block"}
];

function slideblock() {

  push();
const exitX = offsetX + 6 * cellSize; // 680, 보드 오른쪽 끝
const exitY = offsetY + 2 * cellSize; // 320, 주황 블록이 있는 줄

fill("black");
rect(exitX, exitY, 120, cellSize);

fill("white");
textAlign(CENTER, CENTER);
textSize(25);
text("ESCAPE", exitX, exitY, 120, cellSize);
  // Draw blocks
  for (let i = 0; i < blocks.length; i++) {
    let b = blocks[i];

    fill(b.color);
    stroke(100);
    strokeWeight(1);

    let bx = offsetX + b.x * cellSize;
    let by = offsetY + b.y * cellSize;
    let bw = (b.dir === "h" ? b.len : 1) * cellSize - gap;
    let bh = (b.dir === "v" ? b.len : 1) * cellSize - gap;

    if (b.target === "character") {
      drawStageSprite("rect", bx, by, bw, bh, () => rect(bx, by, bw, bh, 8));
    } else {
      rect(bx, by, bw, bh, 8);
    }
  }

  pop();
}

// Select a block
function slideMousePressed() {
  if (slideWon) return;

  let col = floor((mouseX - offsetX) / cellSize);
  let row = floor((mouseY - offsetY) / cellSize);

  selected = null;

  if (col < 0 || col >= 6 || row < 0 || row >= 6) {
    return;
  }

  for (let i = 0; i < blocks.length; i++) {
    let b = blocks[i];

    if (b.dir == "h") {
      if (
        row == b.y &&
        col >= b.x &&
        col < b.x + b.len
      ) {
        selected = b;
      }
    } else {
      if (
        col == b.x &&
        row >= b.y &&
        row < b.y + b.len
      ) {
        selected = b;
      }
    }

    if (selected != null) {
      startMouseX = mouseX;
      startMouseY = mouseY;
      startX = selected.x;
      startY = selected.y;
      break;
    }
  }
}

function slideMouseDragged() {
  if (selected == null || slideWon) return;

  if (selected.dir == "h") {
    let movement = round(
      (mouseX - startMouseX) / cellSize
    );

    let newX = constrain(
      startX + movement, 0, 6 - selected.len
    );

    while (selected.x != newX) {
      let step = newX > selected.x ? 1 : -1;

      if (canMove(selected, selected.x + step, selected.y)) {
        selected.x += step;
      } else {
        break;
      }
    }

  } else {
    let movement = round(
      (mouseY - startMouseY) / cellSize
    );

    let newY = constrain(
      startY + movement, 0, 6 - selected.len
    );

    while (selected.y != newY) {
      let step = newY > selected.y ? 1 : -1;

      if (canMove(selected, selected.x, selected.y + step)) {
        selected.y += step;
      } else {
        break;
      }
    }
  }
}


function canMove(b, newX, newY) {
  let w = b.dir == "h" ? b.len : 1;
  let h = b.dir == "v" ? b.len : 1;

  if (
    newX < 0 ||
    newY < 0 ||
    newX + w > 6 ||
    newY + h > 6
  ) {
    return false;
  }


  for (let i = 0; i < blocks.length; i++) {
    let other = blocks[i];

    if (other == b) continue;
  let otherW;
  let otherH;
  
  if (other.dir == "h") {
    otherW = other.len;
  } else {
    otherW = 1;
  }
  
  if (other.dir == "v") {
    otherH = other.len;
  } else {
    otherH = 1;
  }

    if (
      newX < other.x + otherW &&
      newX + w > other.x &&
      newY < other.y + otherH &&
      newY + h > other.y
    ) {
      return false;
    }
  }

  return true;
}

// Release selected block
function slideMouseReleased() {
  if (selected != null) {
    if (
      selected.target == "character" &&
      selected.x + selected.len == 6
    ) {
      slideWon = true;
    }
  }

  selected = null;
}
