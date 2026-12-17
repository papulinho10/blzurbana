interface ConfettiOptions {
  /** Origem na tela, em px */
  x: number;
  y: number;
  /** Direção em graus (-90 = para cima) */
  angle?: number;
  /** Abertura do jato, em graus */
  spread?: number;
  /** Quantidade de pedacinhos */
  count?: number;
  /** Força inicial */
  power?: number;
}

const COLORS = ['#F4CD79', '#D7263D', '#22A06B', '#E14E72', '#39ADDD', '#FFFFFF'];
const DURATION = 2800; // ms

// Chuva de confete leve, desenhada num canvas temporário que some sozinho.
// Não roda para quem pediu "reduzir movimento" no sistema.
export function fireConfetti({ x, y, angle = -90, spread = 60, count = 100, power = 14 }: ConfettiOptions) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const width = window.innerWidth;
  const height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: 'none',
    zIndex: '70',
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const particles = Array.from({ length: count }, () => {
    const direction = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
    const velocity = power * (0.5 + Math.random() * 0.7);
    return {
      x,
      y,
      vx: Math.cos(direction) * velocity,
      vy: Math.sin(direction) * velocity,
      size: 6 + Math.random() * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.3,
      wobble: Math.random() * Math.PI * 2,
      round: Math.random() < 0.3,
    };
  });

  const start = performance.now();
  let last = start;

  const tick = (now: number) => {
    const elapsed = now - start;
    const dt = Math.min(2.5, (now - last) / 16.67); // passo em "quadros de 60 fps"
    last = now;

    ctx.clearRect(0, 0, width, height);
    const alpha = Math.max(0, Math.min(1, (DURATION - elapsed) / 700));

    for (const p of particles) {
      p.vx *= Math.pow(0.985, dt);
      p.vy = p.vy * Math.pow(0.985, dt) + 0.3 * dt;
      p.wobble += 0.12 * dt;
      p.x += (p.vx + Math.sin(p.wobble) * 0.6) * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.wobble)) + 1);
      }
      ctx.restore();
    }

    if (elapsed < DURATION) requestAnimationFrame(tick);
    else canvas.remove();
  };

  requestAnimationFrame(tick);
}
