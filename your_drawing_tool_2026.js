var choice = '1';
var screenbg = '#b6dce2';
var button;

function setup() {
  createCanvas(600, 600);
  background(screenbg);

  button = createButton('Clear canvas');
  button.position(10, 615);
  button.mousePressed(clear_print);

  button = createButton('Save image');
  button.position(120, 615);
  button.mousePressed(saveme);

  button = createButton('Help');
  button.position(220, 615);
  button.mousePressed(helpText);

  createP('Tide Marks | Press 1-0 to choose a brush. Drag to draw.').position(10, 635);
}

function draw() {
  if (mouseIsPressed && mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    newkeyChoice(choice);
  }
}

function newkeyChoice(toolChoice) {
  if (toolChoice == '1') { // deep water
    stroke(48, 111, 144, 100);
    strokeWeight(45);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '2') { // water currents
    stroke(67, 153, 177, 150);
    strokeWeight(8);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '3') { // thick seaweed
    stroke(44, 112, 86);
    strokeWeight(12);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '4') { // thin seaweed
    stroke(111, 153, 94);
    strokeWeight(4);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '5') { // sand
    stroke(207, 177, 130);
    strokeWeight(50);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '6') { // pebbles
    noStroke();
    fill(109, 122, 127);
    ellipse(mouseX, mouseY, 24, 14);
  } else if (toolChoice == '7') { // coral
    stroke(208, 113, 111);
    strokeWeight(7);
    line(pmouseX, pmouseY, mouseX, mouseY);
  } else if (toolChoice == '8') { // bubbles
    noFill();
    stroke(245, 255, 255, 180);
    strokeWeight(2);
    ellipse(mouseX, mouseY, 18, 18);
  } else if (toolChoice == '9') { // floating particles
    noStroke();
    fill(246, 237, 181, 180);
    ellipse(mouseX + random(-15, 15), mouseY + random(-15, 15), 4, 4);
  } else if (toolChoice == '0') { // light on water
    stroke(242, 255, 250, 100);
    strokeWeight(3);
    line(pmouseX, pmouseY, mouseX, mouseY);
  }
}

function clear_print() {
  background(screenbg);
}

function saveme() {
  saveCanvas('tide-marks', 'png');
}

function keyPressed() {
  if ('1234567890'.includes(key)) {
    choice = key;
  } else if (key == 'x' || key == 'X') {
    clear_print();
  } else if (key == 'p' || key == 'P') {
    saveme();
  }
}

function helpText() {
  alert('1 Deep water\n2 Currents\n3 Thick seaweed\n4 Thin seaweed\n5 Sand\n6 Pebbles\n7 Coral\n8 Bubbles\n9 Particles\n0 Light\nX Clear\nP Save');
}
