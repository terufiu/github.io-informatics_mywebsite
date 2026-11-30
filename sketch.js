function setup() {
  createCanvas(400, 400);
  background("#3897C7");
  translate(width/2, height/2.5);
  
  stroke("#51A898");
  strokeWeight(10); 
  
  line(50, 100, -50, 100); 
  line(-100, 100, -100, 100);
  
  fill("#6D51A8"); 
  circle(-50, 50, 30);
  
  fill("#A85177");
  circle(50, 50, 30);

  fill("#5161A8");
  circle(0, 75, 30);
}

function setup() {
  // 1. Create the canvas and assign it to a variable
  let cnv = createCanvas(400, 400);
  
  // 2. Attach the canvas to the HTML element with id "canvas-container"
  cnv.parent('canvas-container');
  
  background(220);
  
}
let palette = ["#cad2c5", "#84a98c", "#52796f", "#354f52", "#2f3e46"];
let canvasSize = 400;
let tileResolution = 50; 
let noiseScale = 0.02;

function setup() 

{  
  createCanvas(canvasSize, canvasSize);  
  
  let tileSize = width / tileResolution; // Calculate the size of the tiles
  
  rectMode(CENTER); // Draws rectangles from center rather than top left
  background(0);
  noStroke(); // No outline for shapes
  
  for (let x = tileSize / 2; x < width; x += tileSize) 
  {
    for (let y = tileSize / 2; y < height; y += tileSize) 
    {
      
      // Get a safe, constrained integer index from our custom function
      let hueNoise = intNoise(x, y, noiseScale, palette.length);
      
      fill(palette[hueNoise]);
      
      // Drawing slightly smaller rectangles creates a nice grid separation
      rect(x, y, tileSize); 
      
    }
  }
}

function wideNoise(x, y, noiseScale, max) 
{
  // Remaps Perlin noise to spread out distribution values
  return map(noise(x * noiseScale, y * noiseScale) + 0.044, 0.4, 0.8, 0, max);
}

function intNoise(x, y, noiseScale, max) 
{
  let noiseVal = wideNoise(x, y, noiseScale, max);
  return floor(constrain(noiseVal, 0, max - 1));
}

let noiseOffset = 0;
let time = 0;
let resolution = 20;

function setup() {
  createCanvas(500, 500);
  
  noiseResolution = 0.001;
  noStroke();
  
  spacing = width / resolution;
  angleMode(DEGREES);

  colorMode(HSB, 360, 100, 100);
}

function draw() {
  background(0);
  for (x = spacing / 2; x < width; x += spacing) 
  {
    for (y = spacing / 2; y < height; y += spacing) 
    {
      angle = wideNoise(x, y + noiseOffset, noiseResolution, 360);
      hueNoise = wideNoise3d(x, y, time, .0002, 360);
      fill(hueNoise, 100, 100);
      
      // code between push and pop can use translate and rotate without
      // permanently changing the coordinate system
      push();  
      
      translate(x, y);
      rotate(angle);
      drawTriangle(spacing);
      
      pop(); // pop resets the coordinate system in this context

    }
  }
  // outside the loop, but inside draw()
  noiseOffset += 10; // this changes the value of the variable, so we get animation
  time += .0025
}



// Custom Functions
// Simplifies drawing a triangle in the nested loop
function drawTriangle(size) {
  halfSize = size / 2;

  triangle(
    0,
    -halfSize, // Top point
    -halfSize/2,
    halfSize, // Bottom-left point
    halfSize/2,
    halfSize // Bottom-right point
  );
}

// Function from previous lab
function wideNoise(x, y, noiseScale, max)
{
  // Fancy math makes 0 and 1 just as likely to be chosen as middle values
  return map(noise(x * noiseScale, y * noiseScale) + 0.033, 0.3, .7, 0, max);
}

// Noise can accept a third parameter - we'll animate this one with time
function wideNoise3d(x, y, z, noiseScale, max)
{
  // Fancy math makes 0 and 1 just as likely to be chosen as middle values
  return map(noise(x * noiseScale, y * noiseScale, z) + 0.033, 0.3, .7, 0, max);
}