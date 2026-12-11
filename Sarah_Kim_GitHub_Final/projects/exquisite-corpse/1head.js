
function drawHead() {
  // fill(0);
  // rect(-100,0,1000,440);

  let bob = sin(frameCount * 0.04) * 15;

  // BACK OF SQUID HEAD
  
  fill(180, 120, 200);
  noStroke();
  squidheadback(bob);

  fill("#D8B4DA");
  push();
  translate( 200,200);
  beginShape();
  vertex(20,20);
  vertex(-30, 250);
  vertex(90, 400);
  vertex(218, 250);
  vertex(175, 20);
  vertex(20,10);
  endShape();
  pop();
  
  squidhead(bob);
  
  
  squideyes(bob);

}





// BACK HEAD
function squidheadback(bob) {
  beginShape();
  splineVertex(300, 45 + bob);
  splineVertex(255, 65 + bob);
  splineVertex(200, 105 + bob);
  splineVertex(145, 160 + bob * 0.8);
  splineVertex(115, 220 + bob * 0.6);
  splineVertex(105, 275 + bob * 0.3);
  splineVertex(120, 315);
  splineVertex(160, 340);
  splineVertex(220, 350);
  splineVertex(300, 355);
  splineVertex(380, 350);
  splineVertex(440, 340);
  splineVertex(480, 315);
  splineVertex(495, 275 + bob * 0.3);
  splineVertex(485, 220 + bob * 0.6);
  splineVertex(455, 160 + bob * 0.8);
  splineVertex(400, 105 + bob);
  splineVertex(345, 65 + bob);
  splineVertex(300, 45 + bob);
  endShape(CLOSE);

}


// SQUID HEAD 
function squidhead(bob) {
  beginShape();
  splineVertex(300, 90 + bob);
  splineVertex(275, 100 + bob);
  splineVertex(250, 125 + bob);
  splineVertex(230, 165 + bob);
  splineVertex(215, 220 + bob * 0.8);
  splineVertex(215, 285 + bob * 0.6);
  splineVertex(220, 350 + bob * 0.4);
  splineVertex(230, 410 + bob * 0.2);
  splineVertex(245, 465);
  splineVertex(265, 510);
  splineVertex(285, 535);
  splineVertex(300, 540);
  splineVertex(315, 535);
  splineVertex(335, 510);
  splineVertex(355, 465);
  splineVertex(370, 410 + bob * 0.2);
  splineVertex(380, 350 + bob * 0.4);
  splineVertex(385, 285 + bob * 0.6);
  splineVertex(385, 220 + bob * 0.8);
  splineVertex(370, 165 + bob);
  splineVertex(350, 125 + bob);
  splineVertex(325, 100 + bob);
  splineVertex(300, 90 + bob);
  endShape(CLOSE);
}


// SQUID EYES
function squideyes(bob) {
  let eyeY = 342 + bob * 0.4;

  fill("white");
  noStroke();
  ellipse(215, eyeY, 100, 115);
  ellipse(390, eyeY, 100, 115);

  fill("black");
  ellipse(194, eyeY, 50, 68);
  ellipse(406, eyeY, 50, 68);
}
