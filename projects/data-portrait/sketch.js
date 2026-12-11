let data;
let barcodes = [];

let multiDay = [true, false, false, false, false, false, false];
let opacitySlider;

async function setup() {
  createCanvas(600, 600);

  data = await loadTable("dataportraitdata3 - Sheet1.csv", ",", "header");

  for (let i = 0; i < data.getRowCount(); i++) {
    let screen = data.getString(i, "screentime");
    let pickup = data.getNum(i, "pickup");
    let noti = data.getNum(i, "notifications");

    let screenParts = screen.split(" ");
    let screenMinutes = int(screenParts[0]) * 60 + int(screenParts[1]);

    let sleepMinutes = null;

    if (i < data.getRowCount() - 1) {
      let bedtime = bedtimet(data.getString(i, "sleep"));
      let wakeup = wakeuptime(data.getString(i + 1, "wakeup"));
      sleepMinutes = 1440 + wakeup - bedtime;
    }

    barcodes.push(new Barcode(screenMinutes, pickup, noti, sleepMinutes));
  }

  opacitySlider = createSlider(0, 255, 255);
  opacitySlider.position((width * 2) / 7, height * 0.2);
  opacitySlider.size((width * 3) / 7);
}

function draw() {
  background(245, 239, 234);
  for (let i = 0; i < 7; i++) {
    let x = 35 + i * 78;

    noStroke();
    fill(255);

    if (multiDay[i] == true) {
      stroke(10);
    } else {
      noStroke();
    }

    rect(x, 55, 65, 30, 8);

    fill(0);
    textSize(12);
    textAlign(CENTER, CENTER);
    text(i + 1, x + 32, 70);
  }

  for (let i = 0; i < barcodes.length; i++) {
    if (multiDay[i] == true) {
      barcodes[i].display(opacitySlider.value());
    }
  }
}

class Barcode {
  constructor(screen, pickup, noti, sleep) {
    this.screen = screen;
    this.pickup = pickup;
    this.noti = noti;
    this.sleep = sleep;
  }

  display(opacity) {
    let w = width * 0.8;
    let h = height * 0.5;

    let x = width / 2 - w / 2;
    let y = height / 2 - h / 3;

    noStroke();

    // screentime -> blue
    let blueCount = floor(this.screen / 15);

    for (let i = 0; i < blueCount; i++) {
      let bx = x + (i * w) / blueCount;
      fill(33, 64, 154, opacity);
      rect(bx, y, 5, h);
    }

    // pickup -> red
    let redCount = this.pickup;

    for (let i = 0; i < redCount; i++) {
      let rx = x + (i * w) / redCount;
      fill(190, 30, 45, opacity);
      rect(rx, y, 2, h);
    }

    // noti -> yellow
    let yellowCount = floor(this.noti / 4);

    for (let i = 0; i < yellowCount; i++) {
      let nx = x + (i * w) / yellowCount;
      fill(255, 222, 23, opacity);
      rect(nx, y, 3, h);
    }

    // sleeptime -> purple
    let purpleCount = floor(this.sleep / 15);
    for (let i = 0; i < purpleCount; i++) {
      let px = x + (i * w) / purpleCount;
      fill(81, 40, 136, opacity);
      rect(px, y, 4, h);
    }
  }
}

// day button click
function mousePressed() {
  for (let i = 0; i < 7; i++) {
    let x = 35 + i * 78;

    if (mouseX >= x && mouseX <= x + 65 && mouseY >= 65 && mouseY <= 95) {
      multiDay[i] = !multiDay[i];
    }
  }
}

//calculate wakeuptime
function wakeuptime(str) {
  let parts = str.split(":");
  return int(parts[0]) * 60 + int(parts[1]);
}

// calculate bedtime
function bedtimet(str) {
  let parts = str.split(":");
  let h = int(parts[0]);
  let m = int(parts[1]);

  if (h >= 8 && h <= 11) {
    h += 12;
  } else if (h == 12) {
    h = 24;
  } else {
    h += 24;
  }
  return h * 60 + m;
}
