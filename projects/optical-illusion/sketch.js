let nsize = 70;
let adsize = nsize*(5/6);
let ntype = "";
let adtype = "";
let steps = "1";
let move = "";
let col = "#fbf9c1"
// let gap;
let gap = nsize/20;

let gname;
let gad;
let gnad;
let slider;

function setup() {
  createCanvas(nsize*12, nsize*5);
  angleMode(DEGREES);
  textAlign(CENTER);
  gname = createGraphics(width, height);
  gad = createGraphics(width, height);
  gnad = createGraphics(width, height);
  // slider = createSlider(60,100,70);

  }

function draw() {
  background(col)
  // slider = nsize.value();
  // page 1
  if (steps == "1") {
    textSize(nsize);
    textAlign(LEFT, CENTER);
    fill(0);
    text("NAME: " + ntype, width / 12, height / 2);
  }

  // page 2
  if (steps == "2") {
    textSize(adsize);
    textAlign(LEFT,CENTER);
    fill(0);
    text("ADDRESS: " + adtype, width / 12, height / 2);
    }

  // page 3
  if (steps == "3") {
    image(gnad, 0, 0);
    show();
    }
     

}

function stipeimages() {
  gname.background(col);
  gad.background(col);

  
  // save pg 1 as image
  gname.textSize(nsize);
  gname.textAlign(CENTER, CENTER);
  gname.fill(0);
  gname.text("NAME: " + ntype, width / 2, height / 2);
  // save pg 2 as image
  gad.textSize(nsize * 5 / 6);
  gad.textAlign(CENTER, CENTER);
  gad.fill(0);
  gad.text("ADDRESS: " + adtype, width / 2, height / 2);
  
  // intergrate gname and gad into image gnad
   for (let x = 0; x < width; x += gap * 2) {
  gnad.image(gname, x, 0, gap, height, x, 0, gap, height);
  gnad.image(gad, x + gap, 0, gap, height, x + gap, 0, gap, height);}
}

// typing
function keyTyped() {
if (key != "Enter"){
 if (steps == "1") {
   ntype += key
 }
}

if (key != "Enter"){
 if (steps == "2") {
   adtype += key
 }
}
}


// move page
function keyPressed() {
  if (steps == "1" && key == "Enter") {
    steps = "2"
  }

  else if (steps == "2" && key == "Enter") {
    steps = "3";
    stipeimages();
  }
  // got help from Mr.Jesse
  if (keyCode == 8){
    print(ntype.length)
    ntype = ntype.substring(0, ntype.length-1)
  }

  if (keyCode == 8){
    print(adtype.length)
    adtype = adtype.substring(0, adtype.length-1)
  }
}

function show() {
  if (mouseIsPressed) {

    for (let x = 0; x < width; x += gap*2) {
      fill(0);
      noStroke();
      rect(x + mouseX % (gap*2), 0, gap, height);
    }
  }
}



// class textnad {
//   constructor(x){
//   this.x = x;
//   }
//   display(){
//     textAlign(LEFT, CENTER);
//     fill(0);
//     if (x == "gname"){
//     textSize(nsize);
//     text("NAME: " + ntype, width / 10, height / 2);
//     } else if (x == "gad"){
//     textSize(nsize * 5/6);
//     text("ADDRESS: " + ntype, width / 10, height / 2);
//     }
//   }
// }