let spacing = 0.03;

function setup() {
  createCanvas(400, 400);
  background(220);
  noFill();

  for (let i = 0; i < 100; i++) {
    line(100 + i * 2, 50, 100 + i * 2, 200);
  }

  // Draw half the circle in red and half in white
  for (let angle = 0; angle < TWO_PI; angle += spacing) {
    let x1 = 200 + 100 * cos(angle);
    let y1 = 200 + 100 * sin(angle);
    let x2 = 200 + 100 * cos(angle);
    let y2 = 200;
    if (angle < PI) {
      stroke(255, 0, 0); // Red
    } else {
      stroke(255); // White
    }
    line(x1, y1, x2, y2);
  }
}

function draw() {
  background(220);

  stroke(0);
  for (let i = 0; i < 100; i++) {
    line(100 + i * 2, 50, 100 + i * 2, 200);
  }

  for (let angle = 0; angle < TWO_PI; angle += spacing) {
    let x1 = 200 + 100 * cos(angle);
    let y1 = 200 + 100 * sin(angle);
    let x2 = 200 + 100 * cos(angle);
    let y2 = 200;
    if (angle < PI) {
      stroke(255, 0, 0); // Red
    } else {
      stroke(255); // White
    }
    line(x1, y1, x2, y2);
  }
}
