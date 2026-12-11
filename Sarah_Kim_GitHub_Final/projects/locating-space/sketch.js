

let locations = [];
locationsx = [];
locationsy = [];
numOfStars = 500;
wave = 0;
waveSpeed = 0.5;



function setup() {
  createCanvas(600,600);
  for(let i = 0; i < numOfStars; i++){
    locationsx.push(random(0,600));
    locationsy.push(random(0,600));
}}

function draw() {
  background(220);

  from = color (160 - mouseY*0.4,237- mouseY*0.4,225 - mouseY*0.01);
  to =  color (185 - mouseY*0.1,20 - mouseY*0.1,1);

  noStroke();
  res = 300;
  for(let i = 0; i < res; i+=1){
    push();
    col = lerpColor(from, to, i * 1/res);
    fill(col);
    square(0, i * windowHeight/res-200, windowHeight);
    pop();
  }


//stars
  fill("white");
  if(mouseY>400){for(let i = 0; i < numOfStars; i++){
    circle(locationsx[i], locationsy[i],1.5,1.5);}};

    // sun
	fill(245-mouseY*0.2,183-mouseY*0.8,54-mouseY*0.1);
	circle(mouseX,mouseY,80);


// center peak
	fill(201, 209, 212);
	beginShape();
	vertex(103,453);
	vertex(230,171);
	vertex(270,191);
	vertex(322,148);
	vertex(512,466);
	endShape();

  // center peak ice
	fill(255,255,255,100);
	beginShape();
	vertex(234,230);
	vertex(209,219);
	vertex(230,171);
	vertex(270,191);
	vertex(322,148);
	vertex(328,158);
	vertex(363,217);
	vertex(305,202);
	endShape();


// right peak
	fill(181, 187, 189);
	beginShape();
	vertex(-30,520);
	vertex(56,185);
	vertex(91,140);
	vertex(122,68);
	vertex(205,520);
	endShape();
	
// right peak ice
	fill(255,255,255,100);
	beginShape();
	vertex(42,248);
	vertex(56,185);
	vertex(91,140);
	vertex(122,68);
	vertex(145,200);
	vertex(119,232);
	vertex(85,228);
	endShape();

// left peak
	fill(181, 187, 189);
	beginShape();
	vertex(400,520);
	vertex(433,132);
	vertex(465,116);
	vertex(490,68);
	vertex(700,543);
	endShape();

// left peak ice
	fill(255,255,255,100);
	beginShape();
	vertex(427,210);
	vertex(433,132);
	vertex(465,116);
	vertex(490,68);
	vertex(568,243);
	vertex(518,246);
	vertex(459,201);
	vertex(532,228);
	endShape();
	

	
// lake
	fill(94, 196, 195);
	ellipse(300,550,680,300);


//wave
	wave += waveSpeed;

	fill(80, 250, 213);	
	rect(360 + wave, 469, 70, 9);
	rect(110 + wave, 469, 70, 8);
	rect(250 + wave, 429, 70, 8);
	rect(74 + wave, 529, 70, 9);
	rect(447 + wave, 529, 70, 9);


  if (wave > 10 || wave < -10) {
    waveSpeed *= -1;
  }


// Darken
	fill(27,26,38,0+mouseY*0.5-200);
	square(0,0,windowHeight);

}