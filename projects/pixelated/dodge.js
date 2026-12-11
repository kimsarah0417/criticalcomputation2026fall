let startF = null;
let scenenum = 1;
let hero1;
let numBullets = 5;
let bullets = [];

function dodge() {
  if (startF === null) {
    startF = millis();
  }

  let timeLimit = 10000;
  let remaining = timeLimit - (millis() - startF);

  if (scenenum == 1 && remaining <= 0) {
    remaining = 0;
    scenenum = 2;
  }

  fill("white");
  rect(0, height / 8, width, (height * 3) / 4);

  if (scenenum == 1) {
    // Time bar
    noFill();
    stroke(0);
    rect(30, 10 + height / 8, width - 60, 20, 8);

    noStroke();
    fill("black");
    rect(30, 10 + height / 8,
      (width - 60) - (width - 60) * (remaining / timeLimit),
      20, 8);

    scene2();
  }

  if (scenenum == 2) {
    scene3();
  }
}


function scene2() {
  hero1.display();
  hero1.update();
  if (hero1.x + hero1.size >= width) {
    completeStage(1);
    return;
  }

  bullets.forEach((bull) => {
    bull.display();
    bull.update();

    if (
      hero1.x < bull.x + bull.size &&
      hero1.x + hero1.size > bull.x &&
      hero1.y < bull.y + bull.size &&
      hero1.y + hero1.size * 2 > bull.y
    ) {
      endF = frameCount;
      scenenum = 2;
    }
  });

  if (scenenum == 2) {
    bullets.forEach((bull) => {
      bull.x = random(150, width - bull.size);
      bull.y = random(-10, -300);
      bull.size = random(5, 30);
      bull.speed = random(1, 3);
    });
  }
}

function scene3() {
    push();
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(25);
    text("File Successfully Deleted", width / 2, height / 2);
    textSize(13);
    pop();
}

class Bullet {
  constructor() {
    this.x = random(0, width);
    this.y = random(-10, -300);
    this.size = random(15, 25);
    this.speed = random(5, 10);
  }
  display() {
    noStroke();
    fill("red");
    square(this.x, this.y, this.size);
  }
  update() {
    this.y += this.speed;
    if (this.y > (height * 7) / 8 + this.size) {
      this.y = random(-10, -100);
      this.x = random(50, width - this.size);
      this.speed = random(5, 10);
      this.size = random(15, 25);
    }
  }
}

class Hero {
  constructor() {
    this.x = 0;

    this.size = 40;
    this.y = height - height / 8 - this.size * 2;
    this.speed = 5;
  }
  display() {
    drawStageSprite("run", this.x, this.y, this.size, this.size * 2, () => {
      fill("orange");
      rect(this.x, this.y, this.size, this.size * 2);
    });
  }
  update() {
    if (this.x > 0 + this.size / 2) {
      //left
      if (keyIsDown(LEFT_ARROW)) this.x -= this.speed;
    }
    if (this.x < width - this.size / 2) {
      //right
      if (keyIsDown(RIGHT_ARROW)) this.x += this.speed;
    }
    if (this.y > barHeightForPage(1) + this.size / 2) {
      //up
      if (keyIsDown(UP_ARROW)) this.y -= this.speed;
    }
    if (this.y < height - barHeightForPage(1) - this.size * 2) {
      //down
      if (keyIsDown(DOWN_ARROW)) this.y += this.speed;
    }
  }
}

function resetDodge() {
  startF = null;
  scenenum = 1;
  hero1 = new Hero();
  bullets = [];
  for (let i = 0; i < numBullets; i++) bullets.push(new Bullet());
}
