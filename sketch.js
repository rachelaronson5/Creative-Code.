function setup() {
  createCanvas(windowWidth, windowHeight);

  //set angle mode to degrees (altermative by defult is RADIANS)
  angleMode(DEGREES);

  //set text color, size and allignmnent 
  fill(255);
  textSize(20);
  textAlign(CENTER, CENTER);

  //set color mode to hue-saturation-brightness (HSB)
  colorMode(HSB);

}

function draw() {
  background(0);

  //loop through angles: 0, 30, 60, 90, 120, 150... 360
  for (let angle= 0; angle <= 360;angle += 30){

    //save the current coordinate system
    push();

    //translate to center of canvas and rotate by angle
    translate(width/2, height/2);
    rotate(angle -150)

    //set colour on angle and draw line along x-axis
    stroke(angle+100, 100, 100);
    strokeWeight(1);
    line(0, 0, 150, 0);

    let hours = (angle/30 + 1) % 12;
    if (hours === 0)hours=12;

    //display the angle
    strokeWeight(1);
    text(hours, 2, 170, 0)

    //restore coordinate system

    pop();



  }

  //draw the animated line

  translate(width/2, height/2);
  rotate(frameCount);
  stroke(255);
  strokeWeight(5);
  line(0, 0, 150, 0);

}

