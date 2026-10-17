const COLORS = ["#ff4fd8", "#7c5cff", "#00d4ff", "#22c55e", "#facc15", "#fb7185"];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

export function launchConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const existing = document.querySelector(".confetti-layer");
  if (existing) existing.remove();

  const canvas = document.createElement("canvas");
  canvas.className = "confetti-layer";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const duration = 2200;
  const startedAt = performance.now();
  let width = 0;
  let height = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: 150 }, () => ({
    x: random(width * 0.18, width * 0.82),
    y: random(-40, height * 0.16),
    size: random(6, 12),
    color: COLORS[Math.floor(random(0, COLORS.length))],
    vx: random(-3.6, 3.6),
    vy: random(1.8, 6.2),
    rotation: random(0, Math.PI * 2),
    rotationSpeed: random(-0.18, 0.18),
    wobble: random(0, Math.PI * 2),
    shape: Math.random() > 0.35 ? "rect" : "circle",
  }));

  function draw(now) {
    const elapsed = now - startedAt;
    const progress = Math.min(elapsed / duration, 1);

    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx + Math.sin(p.wobble) * 0.7;
      p.y += p.vy;
      p.vy += 0.045;
      p.rotation += p.rotationSpeed;
      p.wobble += 0.08;

      const alpha = progress > 0.72 ? (1 - progress) / 0.28 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(alpha, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      }

      ctx.restore();
    }

    if (elapsed < duration) {
      requestAnimationFrame(draw);
    } else {
      window.removeEventListener("resize", resize);
      canvas.remove();
    }
  }

  requestAnimationFrame(draw);
}
