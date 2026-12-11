
function setup() {
  createCanvas(500, 900);
}

function draw() {
  background("#49a9c1");

// head
  push();
  angleMode(RADIANS);
  translate(40, -15);
  scale(0.7);
  drawHead();
  pop();

// legs
  push();
  angleMode(DEGREES);
  translate(0, 380);
  scale(5/6);
  drawLegs();
  
  translate(0, -320);
  drawFlower(180, 680);
  drawFlower(380, 730);
  drawFlower(360, 600);
  
  drawFlower(310, 610);
  drawFlower(260, 600);
  
  drawFlower(210, 590);
  drawFlower(285, 800);
  pop();

// torso
  push();
  translate(0, 300);
  drawTorso();
  pop();
}
