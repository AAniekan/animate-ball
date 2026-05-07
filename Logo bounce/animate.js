const logo = document.getElementById("logo");

// Initial position
let x = 100;
let y = 100;

// Velocity (diagonal movement)
let dx = 4;
let dy = 4;

// Color palette
const colors = [
  "#ff3b3b",
  "#00d4ff",
  "#00ff88",
  "#ffd93b",
  "#9b5cff",
  "#ff7ad9"
];

let currentColor = 0;

function changeColor() {
  currentColor = (currentColor + 1) % colors.length;
  logo.style.background = colors[currentColor];
}

// Set initial color
logo.style.background = colors[currentColor];

function animate() {
  const maxX = window.innerWidth - logo.offsetWidth;
  const maxY = window.innerHeight - logo.offsetHeight;

  x += dx;
  y += dy;

  let bounced = false;

  // Horizontal collision
  if (x <= 0 || x >= maxX) {
    dx *= -1;
    x = Math.max(0, Math.min(x, maxX));
    bounced = true;
  }

  // Vertical collision
  if (y <= 0 || y >= maxY) {
    dy *= -1;
    y = Math.max(0, Math.min(y, maxY));
    bounced = true;
  }

  // Change color only once per frame even if corner hit
  if (bounced) changeColor();

  logo.style.transform = `translate(${x}px, ${y}px)`;

  requestAnimationFrame(animate);
}

animate();