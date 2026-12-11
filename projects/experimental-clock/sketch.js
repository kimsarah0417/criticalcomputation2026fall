let secs = [];
let mins = [];
let hrs = [];

let showH = true;
let showM = true;
let showS = true;

let blind = false;


function setup() {
  createCanvas(600, 600);

  for (let i = 0; i < 60; i++) {
    secs[i] = {
      x: random(width),
      y: random(height),
      prevX: 0,
      prevY: 0,
      xSpeed: random(-10, 10),
      ySpeed: random(-10, 10),
      size: 8
    };

    secs[i].prevX = secs[i].x;
    secs[i].prevY = secs[i].y;
  }

    for (let i = 0; i < 60; i++) {
      mins[i] = {
        x: random(width),
        y: random(height),
        xSpeed: random(-2, 2),
        ySpeed: random(-2, 2),
        size: 16
    };
    }

  for (let i = 0; i < 12; i++) {
    hrs[i] = {
      x: random(width),
      y: random(height),
      xSpeed: random(-0.5, 0.5),
      ySpeed: random(-0.5, 0.5),
      size: 30
  };
  }

    if (hour() < 12) {
      background(255);
    } else {
      background(0);
    }
}


function draw() {
  let h = hour();
    
    if (h > 12) {
      h = h - 12;
    }
    
    if (h == 0) {
      h = 12;
  }
  let m = minute();
  let s = second();

  if (h == 0) {
    h = 12;
  }

  noStroke();

  // trace bg
  if (hour() < 12) {
    fill(255, 2);
  } else {
    fill(0, 2);
  }

  rect(0, 0, width, height);


  // trace prev cordinate
  for (let i = 0; i < secs.length; i++) {
    secs[i].prevX = secs[i].x;
    secs[i].prevY = secs[i].y;
  }


  // move obj
  moveObjects(secs);
  moveObjects(mins);
  moveObjects(hrs);


  // h
  if (showH == true) {
    objectColor("#BF675B");
    drawObjects(hrs, h);
  }


  // m
  if (showM == true) {
    objectColor("#D7AE63");
    drawObjects(mins, m);
  }


  // s
  if (showS == true) {
    objectColor("#7089A8");

    for (let i = 0; i < s; i++) {
      let sec = secs[i];

      circle(
        (sec.prevX + sec.x) / 2,
        (sec.prevY + sec.y) / 2,
        sec.size
      );

      circle(sec.x, sec.y, sec.size);
    }
  }
}


function moveObjects(objects) {
  for (let i = 0; i < objects.length; i++) {
    let obj = objects[i];

    obj.x = obj.x + obj.xSpeed;
    obj.y = obj.y + obj.ySpeed;

    if (obj.x < 0 || obj.x > width) {
      obj.xSpeed = obj.xSpeed * -1;
    }

    if (obj.y < 0 || obj.y > height) {
      obj.ySpeed = obj.ySpeed * -1;
    }
  }
}


function drawObjects(objects, number) {
  for (let i = 0; i < number; i++) {
    let obj = objects[i];
    circle(obj.x, obj.y, obj.size);
  }
}


function objectColor(colored) {
if (blind == true) {
    if (hour() < 12) {
      fill(0);
    } else {
      fill(255);
    }
  } else {
    fill(colored);
  }
}


function keyPressed() {
  if (key == "h") {
    showH = !showH;
  }
  if (key == "m") {
    showM = !showM;
  }
  if (key == "s") {
    showS = !showS;
  }
  if (key == " ") {
    blind = !blind;
  }
}