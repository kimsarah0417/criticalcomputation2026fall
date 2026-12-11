let type = ""
let steps = "1"
let move = ""

let fColor
let eColor
let ebColor
let ebWeight = 0

let eSize = 30
let eSizeW = 30
let eBrow = 0

let mWidth = 40
let mBezier = 0
  
function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  textAlign(CENTER);

  fColor = createColorPicker("#fbca41");
  fColor.position(10, 10)
  
  eColor = createColorPicker("#000000");
  eColor.position(10, 40)
  
  ebColor = createColorPicker("#000000");
  ebColor.position(10, 70);
}

function draw() {
  background("#84a98c")

  // page 1
  if (steps == "1") {
    textSize(22);
    textAlign(CENTER, CENTER);
    fill(0);
    text(type, width / 2, height / 2);
  }

  // page 2
  if (steps == "2") {
    editFace(200, 200, 1);
    fColor.show();
    eColor.show();
    ebColor.show();
    } else {
    fColor.hide();
    eColor.hide();
    ebColor.hide();
    }

  // page 3
  if (steps == "3") {
    background("#84a98c");

    textSize(25);
    textAlign(LEFT, CENTER);

    let tw = textWidth(type);

    let s = 0.14
    let fWidth = 200 * s

    fill(255);
    noStroke();
    rectMode(CORNER);
    rect(10, height/2 -20, width - 16, 40, 12);
    triangle(365, 220, 345, 220, 358, 235);
    
    fill(0);
    text(type, 15, height / 2);
    
    editFace(
      tw + 40,
      height / 2,
      s
    );
  }
}


function editFace(x, y, s) {
  push();

  translate(x, y);
  scale(s);

  // face
  fill(fColor.color());
  stroke(30);
  strokeWeight(2.5);
  ellipse(0, 0, 200, 215);

  // left eyebrow
  push();
  strokeWeight(3 + ebWeight);
  stroke(ebColor.color());
  translate(-40, -45);
  rotate(-eBrow);
  line(-15, 0 , 15, 0);
  pop();

  // right eyebrow
  push();
  strokeWeight(3 + ebWeight);
  stroke(ebColor.color());
  translate(40, -45);
  rotate(eBrow);
  line(-15, 0, 15, 0);
  pop();

  // eyes highlight
  if (eSize > 30){
  noStroke();
  fill(eColor.color())
  ellipse(-40, -15, eSizeW, eSize);
  ellipse(40, -15, eSizeW, eSize);
  fill(255);
  ellipse(-40, -25, eSizeW*0.25, eSize*0.25);
  ellipse(40, -25, eSizeW*0.25, eSize*0.25);
  } else {
  fill(eColor.color())
  ellipse(-40, -15, eSizeW, eSize);
  ellipse(40, -15, eSizeW, eSize);}

  // mouth
  noFill();
  stroke(30);

  bezier(
    -mWidth / 2, 40,
    -mWidth / 4, 40 + mBezier,
    mWidth / 4, 40 + mBezier,
    mWidth / 2, 40
  );

  pop();
}


// typing
function keyTyped() {
  if (steps == "1" && key != "Enter") {
    type += key
  }
}


// move page
function keyPressed() {
  if (steps == "1" && key == "Enter") {
    steps = "2"
  }

  else if (steps == "2" && key == "Enter") {
    steps = "3"
  }
}


// eyebrow, eyes, mouth select
function mousePressed() {
  if (steps == "2") {

    if (mouseY > 135 && mouseY < 170) {
      move = "brow"
    }

    if (mouseY > 170 && mouseY < 210) {
      move = "eye"
    }

    if (mouseY > 220 && mouseY < 270) {
      move = "mouth"
    }
  }
}


// edit eyebrow eyes mouth
function mouseDragged() {

  if (move == "brow") {
    eBrow = map(mouseY, 0, 400, -30, 30);
    ebWeight = map(mouseX, 0, 400, 4, -2);
  }
  if (move == "eye") {
    eSize = map(mouseY, 0, 400, 30, 1);
    eSizeW = map(mouseX, 0, 400, 30, 1);

  }

  if (move == "mouth") {
    mBezier = map(mouseY, 0, 400, -25, 25);
    mWidth = map(mouseX, 0, 400, 20, 80);
  }
}


// stop edit face
function mouseReleased() {
  move = ""
}