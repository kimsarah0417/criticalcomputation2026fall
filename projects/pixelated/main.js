
function mainPage() {
  push();

  background(30, 35, 45);
  textAlign(CENTER, CENTER);
  noStroke();

  // Title
  textSize(100);
  textStyle(BOLD);

  for (let grad = 0; grad < 5; grad++) {
    fill(grad * 50);
    text("PIXELATED", width / 2, 190 - grad * 10);
  }

  // Start button
  fill("orange");
  rect(width / 2 - 75, 310, 150, 60, 12);

  fill("black");
  textSize(24);
  textStyle(BOLD);
  text("START", width / 2, 340);

  pop();
}

function startMousePressed() {
  if (
    mouseX >= width / 2 - 75 &&
    mouseX <= width / 2 + 75 &&
    mouseY >= 310 &&
    mouseY <= 370
  ) {
    beginGame();
  }
}

let escapeX = 850;

function drawEscapeEnding() {
const scrollX = constrain(escapeX - 850, 0, 600);
clear(); 

push();
translate(-scrollX, 0);

// 기존 게임 화면과 검은 바는 x = 0~1000에만 그리기
// 컴퓨터는 x = 1480 부근에 그리기
// Vectory는 escapeX 위치에 걷기 프레임으로 그리기

pop();
}
