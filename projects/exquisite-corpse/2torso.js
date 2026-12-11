// balloon colors
let cols = [ "#db2436","#309B93", "#f26d50", "#DD7A2A", "#2C6380", "#ead762","#97B658","#54A672", "#E1A930"];
let balloons = [];
let colorNum = 0;

function drawTorso() {
  body();
  for (let i = 0; i < balloons.length; i++) {
  if (mouseIsPressed && i == balloons.length - 1) {
    balloons[i][3] += 1;
  }
// balloon size, color, cordinate and pop
      if (balloons[i][3] >= 300) {
      fill(0);
      textSize(50);
      strokeWeight(10);
      text("💥", balloons[i][0], balloons[i][1]);
      } else {
    balloon( balloons[i][0], balloons[i][1],
    balloons[i][3], balloons[i][3] * 1.1, balloons[i][2] );
      }
}
  
  // fill(0);
  // ellipse(mouseX,mouseY, 5,5);    
  // text(int(mouseX) + " "  + int(mouseY), 10, 20);


}

function body() {
noStroke();
// 


// shirt
fill(200); 
beginShape();
vertex(202,38);
vertex(247,48);
vertex(294,38);
vertex(276,132);
vertex(220,132);
vertex(202,38);
endShape();

// shirt button line
fill(230,230,230,200); 
beginShape();
vertex(231,45);
vertex(247,48);
vertex(265,45);
vertex(260,132);
vertex(240,132);
vertex(231, 45);
endShape();

// button
fill(100);
circle(250,80,15);
circle(250,115
       ,15);



  
// kara shadow
fill(100,100,100,100);  
beginShape();
vertex(202,38);
vertex(247,48);
vertex(294,38);
vertex(288,63);
vertex(244,61);
vertex(207,71);
vertex(202,38);  
endShape();  


  
// kara  
fill(255);
beginShape(); 
vertex(158, -5);

bezierVertex(158, -5);
bezierVertex(200, 32);
bezierVertex(247, 48);

vertex(247, 48);

bezierVertex(247,48);
bezierVertex(290,35);
bezierVertex(332, -2);

vertex(332, -2);

bezierVertex(335, -2);
bezierVertex(320, 70);
bezierVertex(293,85);
  
vertex(268, 43);
vertex(247, 50); // center
vertex(233, 46);
vertex(204, 84);

bezierVertex(204, 84);
bezierVertex(180, 70);
bezierVertex(158, -5);

endShape();
}


function balloon(x, y, rx, ry, col) {
  fill(col);
  noStroke();
// circle of balloon
  ellipse(x, y, rx, ry);
// bottom of balloon
  triangle(
    x, y + ry/2,
    x - rx/10, y + ry/1.75,
    x + rx/10, y + ry/1.75
  );

  noFill();
  stroke(255, 255, 255, 100);
  strokeWeight(ry/20);
// highlight
  bezier(
    x + rx*0.2, y - ry*0.3,
    x + rx*0.35, y - ry*0.2,
    x + rx*0.35, y + ry*0.2,
    x + rx*0.2, y + ry*0.3
  );
  
};
// create balloon when mousepressed
function mousePressed() {
  balloons[balloons.length] = [
    mouseX,
    mouseY-300,
    cols[colorNum],
    5];
  colorNum++;

  if (colorNum == cols.length) {
    colorNum = 0;
  }
}