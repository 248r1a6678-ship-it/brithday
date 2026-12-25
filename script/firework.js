const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
let fireworks = [];
let celebrationTimer = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor(x, y, color, angle, speed) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.angle = angle;
    this.speed = speed;
    this.size = Math.random() * 2 + 1;
    this.alpha = 1;
    this.gravity = 0.02;
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.speed *= 0.98;
    this.alpha -= 0.015;
    this.speed -= this.gravity;
  }

  draw() {
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

class Firework {
  constructor(x, y, particleCount = 50) {
    this.x = x;
    this.y = y;
    this.particles = [];
    this.colors = ["#ff5733", "#ffbd33", "#33ff57", "#3357ff", "#f033ff", "#ff69b4", "#ffd700"];

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 2;
      const color = this.colors[Math.floor(Math.random() * this.colors.length)];
      this.particles.push(new Particle(this.x, this.y, color, angle, speed));
    }
  }

  update() {
    this.particles.forEach((p, index) => {
      p.update();
      if (p.alpha <= 0) {
        this.particles.splice(index, 1);
      }
    });
  }

  draw() {
    this.particles.forEach(p => p.draw());
  }
}

function launchFirework(x, y, particleCount = 30) {
  fireworks.push(new Firework(x, y, particleCount));
}

function stopCelebrationFireworks() {
  if (celebrationTimer) {
    clearInterval(celebrationTimer);
    celebrationTimer = null;
  }
}

function clearFireworks() {
  stopCelebrationFireworks();
  fireworks = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function startCelebrationFireworks(duration = 5500, interval = 350) {
  stopCelebrationFireworks();

  const launchBurst = () => {
    const x = Math.random() * canvas.width * 0.75 + canvas.width * 0.125;
    const y = Math.random() * canvas.height * 0.45 + canvas.height * 0.08;
    launchFirework(x, y, 45);
  };

  launchBurst();
  const startTime = Date.now();
  celebrationTimer = setInterval(() => {
    if (Date.now() - startTime > duration) {
      stopCelebrationFireworks();
      return;
    }
    launchBurst();
  }, interval);
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((firework, index) => {
    firework.update();
    firework.draw();
    if (firework.particles.length === 0) {
      fireworks.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}

document.addEventListener('click', (e) => {
  if (e.target.closest('#replay')) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  launchFirework(x, y, 30);
});

window.launchFirework = launchFirework;
window.startCelebrationFireworks = startCelebrationFireworks;
window.stopCelebrationFireworks = stopCelebrationFireworks;
window.clearFireworks = clearFireworks;

animate();
