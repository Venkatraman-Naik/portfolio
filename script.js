/* ==========================================
   1. CINEMATIC ENTRY ANIMATION (0% -> 100%)
========================================== */
document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("progress-fill");
  const percent = document.getElementById("loader-percent");
  const status = document.getElementById("loader-status");

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress >= 100) {
      progress = 100;
      fill.style.width = "100%";
      percent.textContent = "100%";
      status.textContent = "SYSTEM READY // OK";
      clearInterval(interval);

      setTimeout(() => {
        preloader.classList.add("hidden");
        document.body.classList.add("loaded");
      }, 350);
    } else {
      fill.style.width = `${progress}%`;
      percent.textContent = `${progress}%`;
      if (progress > 55) {
        status.textContent = "Mounting neural particle mesh...";
      }
    }
  }, 75);
});

/* ==========================================
   2. INTERACTIVE NEURAL PARTICLE MESH OVERLAY
========================================== */
const pCanvas = document.getElementById("particle-canvas");
const pCtx = pCanvas.getContext("2d");

let nodes = [];
const mouse = { x: null, y: null, radius: 140 };

window.addEventListener("mousemove", (e) => {
  const rect = pCanvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});

window.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

class MeshNode {
  constructor() {
    this.x = Math.random() * pCanvas.width;
    this.y = Math.random() * pCanvas.height;
    this.vx = (Math.random() - 0.5) * 0.65;
    this.vy = (Math.random() - 0.5) * 0.65;
    this.size = Math.random() * 2 + 1;
    this.isAccent = Math.random() > 0.65;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > pCanvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > pCanvas.height) this.vy *= -1;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        this.x -= (dx / dist) * 2.2;
        this.y -= (dy / dist) * 2.2;
      }
    }
  }

  draw() {
    pCtx.fillStyle = this.isAccent ? "rgba(255, 77, 36, 0.85)" : "rgba(255, 255, 255, 0.55)";
    pCtx.beginPath();
    pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    pCtx.fill();
  }
}

function initMesh() {
  pCanvas.width = window.innerWidth;
  pCanvas.height = window.innerHeight;
  nodes = [];
  const count = Math.min(95, Math.floor((pCanvas.width * pCanvas.height) / 14000));
  for (let i = 0; i < count; i++) {
    nodes.push(new MeshNode());
  }
}

initMesh();
window.addEventListener("resize", initMesh);

function animateMesh() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

  for (let i = 0; i < nodes.length; i++) {
    nodes[i].update();
    nodes[i].draw();

    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 130) {
        const opacity = (1 - dist / 130) * 0.35;
        pCtx.strokeStyle =
          nodes[i].isAccent || nodes[j].isAccent
            ? `rgba(255, 77, 36, ${opacity})`
            : `rgba(255, 255, 255, ${opacity * 0.7})`;
        pCtx.lineWidth = 0.8;
        pCtx.beginPath();
        pCtx.moveTo(nodes[i].x, nodes[i].y);
        pCtx.lineTo(nodes[j].x, nodes[j].y);
        pCtx.stroke();
      }
    }
  }
  requestAnimationFrame(animateMesh);
}
animateMesh();

/* ==========================================
   3. PLAYABLE "AI THAT SHIPS" BRICK BREAKER
========================================== */
const gCanvas = document.getElementById("game-canvas");
const gCtx = gCanvas.getContext("2d");
const scoreEl = document.getElementById("game-score");
const resetBtn = document.getElementById("reset-game");

let score = 0;
let paddleWidth = 110;
let paddleHeight = 12;
let paddleX = (gCanvas.width - paddleWidth) / 2;

let ballX = gCanvas.width / 2;
let ballY = gCanvas.height - 50;
let ballDX = 3.6;
let ballDY = -3.6;
const ballRadius = 7;

const wordMap = [
  "01110.111..11111.1..1.01110.11111..0111.1..1.111.1110..0111",
  "1...1..1.....1...1..1.1...1...1....1....1..1..1..1...1.1...",
  "11111..1.....1...1111.11111...1....0110.1111..1..1110..0110",
  "1...1..1.....1...1..1.1...1...1.......1.1..1..1..1........1",
  "1...1.111....1...1..1.1...1...1....1110.1..1.111.1.....1110"
];

let bricks = [];
const brickSize = 11;
const brickGap = 2;

function initBricks() {
  bricks = [];
  score = 0;
  scoreEl.textContent = "SCORE: 0";
  const totalWidth = wordMap[0].length * (brickSize + brickGap);
  const startX = (gCanvas.width - totalWidth) / 2;
  const startY = 55;

  for (let r = 0; r < wordMap.length; r++) {
    for (let c = 0; c < wordMap[r].length; c++) {
      if (wordMap[r][c] === "1") {
        bricks.push({
          x: startX + c * (brickSize + brickGap),
          y: startY + r * (brickSize + brickGap),
          active: true,
          color: c > 34 ? "#ff4d24" : "#ffffff"
        });
      }
    }
  }
}

initBricks();

gCanvas.addEventListener("mousemove", (e) => {
  const rect = gCanvas.getBoundingClientRect();
  const scaleX = gCanvas.width / rect.width;
  const relX = (e.clientX - rect.left) * scaleX;
  paddleX = Math.max(0, Math.min(gCanvas.width - paddleWidth, relX - paddleWidth / 2));
});

gCanvas.addEventListener("touchmove", (e) => {
  e.preventDefault();
  const rect = gCanvas.getBoundingClientRect();
  const scaleX = gCanvas.width / rect.width;
  const relX = (e.touches[0].clientX - rect.left) * scaleX;
  paddleX = Math.max(0, Math.min(gCanvas.width - paddleWidth, relX - paddleWidth / 2));
}, { passive: false });

resetBtn.addEventListener("click", () => {
  initBricks();
  ballX = gCanvas.width / 2;
  ballY = gCanvas.height - 50;
  ballDX = 3.6;
  ballDY = -3.6;
});

function drawGame() {
  gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

  bricks.forEach((b) => {
    if (!b.active) return;
    gCtx.fillStyle = b.color;
    gCtx.fillRect(b.x, b.y, brickSize, brickSize);

    if (
      ballX + ballRadius > b.x &&
      ballX - ballRadius < b.x + brickSize &&
      ballY + ballRadius > b.y &&
      ballY - ballRadius < b.y + brickSize
    ) {
      ballDY = -ballDY;
      b.active = false;
      score += 10;
      scoreEl.textContent = `SCORE: ${score}`;
    }
  });

  gCtx.fillStyle = "#ff4d24";
  gCtx.fillRect(paddleX, gCanvas.height - paddleHeight - 10, paddleWidth, paddleHeight);

  gCtx.beginPath();
  gCtx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
  gCtx.fillStyle = "#ffffff";
  gCtx.fill();
  gCtx.closePath();

  if (ballX + ballDX > gCanvas.width - ballRadius || ballX + ballDX < ballRadius) {
    ballDX = -ballDX;
  }
  if (ballY + ballDY < ballRadius) {
    ballDY = -ballDY;
  } else if (ballY + ballDY > gCanvas.height - paddleHeight - 10 - ballRadius) {
    if (ballX > paddleX && ballX < paddleX + paddleWidth) {
      ballDY = -Math.abs(ballDY);
    } else if (ballY + ballDY > gCanvas.height) {
      ballX = gCanvas.width / 2;
      ballY = gCanvas.height - 50;
      ballDY = -3.6;
    }
  }

  ballX += ballDX;
  ballY += ballDY;
  requestAnimationFrame(drawGame);
}

drawGame();

/* ==========================================
   4. COPY EMAIL BUTTON
========================================== */
const copyBtn = document.getElementById("copy-email");
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText("venkatraman2457@gmail.com");
  copyBtn.textContent = "COPIED TO CLIPBOARD!";
  setTimeout(() => {
    copyBtn.textContent = "COPY EMAIL";
  }, 2000);
});