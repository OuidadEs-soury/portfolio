const particleCanvas = document.getElementById("particles");
const pCtx = particleCanvas.getContext("2d");

particleCanvas.width = window.innerWidth;
particleCanvas.height = window.innerHeight;
const canvas = document.getElementById("grid-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let gridSpacing = 60;
let depth = 30;
let mouse = { x: canvas.width / 2, y: canvas.height / 2 };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  ctx.strokeStyle = "#7c3aed";
  ctx.lineWidth = 1;
  
  for (let z = 0; z < depth; z++) {
    let perspective = (depth - z) / depth;
    let spacing = gridSpacing * perspective;
    
    for (let i = -canvas.width / 2; i < canvas.width / 2; i += spacing) {
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2 + i, canvas.height);
      ctx.lineTo(canvas.width / 2 + i * perspective, canvas.height - z * 15);
      ctx.stroke();
    }
    
    for (let i = -canvas.width / 2; i < canvas.width / 2; i += spacing) {
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, canvas.height - z * 15);
      ctx.lineTo(canvas.width / 2 + i, canvas.height);
      ctx.stroke();
    }
  }
  
  requestAnimationFrame(drawGrid);
}

drawGrid();