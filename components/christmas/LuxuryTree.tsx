import React, { useEffect, useRef } from 'react';

// Cores das luzes (RGB): dourado, champanhe, branco quente e um toque de rosé
const PALETTE = [
  { rgb: '255, 204, 120', weight: 0.42 },
  { rgb: '255, 230, 178', weight: 0.3 },
  { rgb: '255, 246, 230', weight: 0.22 },
  { rgb: '255, 150, 168', weight: 0.06 },
];

const TREE_RADIUS = 0.38; // raio da base em relação à altura
const TILT = 0.12; // inclinação da "câmera" (deixa a base em forma de elipse)
const STRANDS = 30;

type Kind = 'strand' | 'garland' | 'ring' | 'dust';

interface Light {
  kind: Kind;
  r: number;
  phi: number;
  y: number;
  size: number;
  color: number;
  speed: number;
  phase: number;
}

// Números "aleatórios" sempre iguais, para a árvore ficar sempre do mesmo jeito
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function buildLights(): Light[] {
  const rand = seededRandom(2026);
  const pickColor = () => {
    const x = rand();
    let acc = 0;
    for (let i = 0; i < PALETTE.length; i++) {
      acc += PALETTE[i].weight;
      if (x <= acc) return i;
    }
    return 0;
  };
  const light = (kind: Kind, r: number, phi: number, y: number, size: number, color: number): Light => ({
    kind,
    r,
    phi,
    y,
    size,
    color,
    speed: 0.6 + rand() * 2,
    phase: rand() * Math.PI * 2,
  });

  const lights: Light[] = [];

  // Fios de luz descendo do topo até a base
  const perStrand = 18;
  for (let s = 0; s < STRANDS; s++) {
    const phi = (s / STRANDS) * Math.PI * 2;
    for (let i = 1; i <= perStrand; i++) {
      const y = i / perStrand;
      lights.push(light('strand', TREE_RADIUS * y, phi, y, 10 + rand() * 4, pickColor()));
    }
  }

  // Guirlanda em espiral, com luzes maiores
  const garland = 130;
  for (let i = 0; i < garland; i++) {
    const t = i / (garland - 1);
    const y = 0.05 + t * 0.95;
    lights.push(light('garland', TREE_RADIUS * y * 1.07, t * Math.PI * 2 * 6, y, 18 + rand() * 6, rand() < 0.75 ? 0 : 1));
  }

  // Anel de luz na base
  const ring = 64;
  for (let i = 0; i < ring; i++) {
    lights.push(light('ring', TREE_RADIUS * 1.03, (i / ring) * Math.PI * 2, 1, 11 + rand() * 4, pickColor()));
  }

  // Poeira dourada flutuando ao redor
  for (let i = 0; i < 60; i++) {
    lights.push(light('dust', TREE_RADIUS * (0.3 + rand() * 1.0), rand() * Math.PI * 2, rand() * 1.2 - 0.1, 5 + rand() * 5, rand() < 0.7 ? 0 : 2));
  }

  return lights;
}

// Brilho redondo pré-desenhado (bem mais leve do que criar um degradê para cada luz em cada quadro)
function makeSprite(rgb: string) {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const g = sprite.getContext('2d');
  if (!g) return sprite;
  const gradient = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.15, `rgba(${rgb}, 1)`);
  gradient.addColorStop(0.4, `rgba(${rgb}, 0.35)`);
  gradient.addColorStop(1, `rgba(${rgb}, 0)`);
  g.fillStyle = gradient;
  g.fillRect(0, 0, size, size);
  return sprite;
}

// Estrela do topo: halo, reflexo de lente e um brilho de oito pontas
function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, t: number) {
  const pulse = 1 + 0.08 * Math.sin(t * 2.2);

  const haloRadius = 48 * s * pulse;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, haloRadius);
  halo.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
  halo.addColorStop(0.25, 'rgba(255, 204, 120, 0.45)');
  halo.addColorStop(1, 'rgba(255, 204, 120, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  const flareWidth = 130 * s;
  const flare = ctx.createLinearGradient(x - flareWidth, y, x + flareWidth, y);
  flare.addColorStop(0, 'rgba(255, 222, 165, 0)');
  flare.addColorStop(0.5, 'rgba(255, 244, 220, 0.6)');
  flare.addColorStop(1, 'rgba(255, 222, 165, 0)');
  ctx.fillStyle = flare;
  ctx.fillRect(x - flareWidth, y - 0.8 * s, flareWidth * 2, 1.6 * s);

  const sparkle = (long: number, short: number, angle: number, alpha: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, long);
    fill.addColorStop(0, 'rgba(255, 255, 255, 1)');
    fill.addColorStop(0.45, 'rgba(255, 236, 190, 1)');
    fill.addColorStop(1, 'rgba(255, 204, 120, 0.2)');
    ctx.fillStyle = fill;
    const w = short * 0.16;
    ctx.beginPath();
    ctx.moveTo(0, -long);
    ctx.quadraticCurveTo(w, -w, short, 0);
    ctx.quadraticCurveTo(w, w, 0, long);
    ctx.quadraticCurveTo(-w, w, -short, 0);
    ctx.quadraticCurveTo(-w, -w, 0, -long);
    ctx.fill();
    ctx.restore();
  };

  const sway = Math.sin(t * 0.6) * 0.1;
  sparkle(30 * s * pulse, 20 * s * pulse, sway, 1);
  sparkle(16 * s * pulse, 16 * s * pulse, sway + Math.PI / 4, 0.75);
}

interface LuxuryTreeProps {
  className?: string;
}

// Árvore de Natal de luzes douradas em 3D, girando devagar (desenhada em canvas, sem imagens)
const LuxuryTree: React.FC<LuxuryTreeProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lights = buildLights();
    const sprites = PALETTE.map((p) => makeSprite(p.rgb));
    let width = 0;
    let height = 0;
    let dpr = 1;

    const draw = (time: number) => {
      if (!width || !height) return;
      const t = time / 1000;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);

      const treeTop = height * 0.12;
      const treeHeight = height * 0.74;
      const floorY = treeTop + treeHeight;
      const cx = width / 2;
      const s = treeHeight / 300; // escala dos tamanhos
      const rotation = t * 0.22;

      // Reflexo dourado no chão
      ctx.save();
      ctx.translate(cx, floorY);
      ctx.scale(1, 0.16);
      const floor = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.48);
      floor.addColorStop(0, 'rgba(244, 205, 121, 0.35)');
      floor.addColorStop(1, 'rgba(244, 205, 121, 0)');
      ctx.fillStyle = floor;
      ctx.beginPath();
      ctx.arc(0, 0, width * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.globalCompositeOperation = 'lighter';

      // Fios finos ligando o topo à base
      ctx.lineWidth = Math.max(0.6, 0.8 * s);
      for (let k = 0; k < STRANDS; k++) {
        const angle = (k / STRANDS) * Math.PI * 2 + rotation;
        const z = Math.sin(angle);
        const baseX = cx + Math.cos(angle) * TREE_RADIUS * treeHeight * (1 + z * TREE_RADIUS * 0.35);
        const baseY = floorY + z * TREE_RADIUS * treeHeight * TILT;
        ctx.strokeStyle = `rgba(244, 205, 121, ${0.03 + (0.07 * (z + 1)) / 2})`;
        ctx.beginPath();
        ctx.moveTo(cx, treeTop);
        ctx.lineTo(baseX, baseY);
        ctx.stroke();
      }

      // Luzes
      for (const light of lights) {
        let y = light.y;
        let spin = rotation;
        if (light.kind === 'dust') {
          y = ((((light.y + 0.1 - t * 0.012 * light.speed) % 1.2) + 1.2) % 1.2) - 0.1;
          spin = rotation * 0.4;
        }
        const angle = light.phi + spin;
        const x3 = light.r * Math.cos(angle);
        const z3 = light.r * Math.sin(angle);
        const depth = Math.min(1, Math.max(0, (z3 / TREE_RADIUS + 1) / 2)); // 0 = atrás, 1 = na frente
        const perspective = 1 + z3 * 0.35;
        const px = cx + x3 * treeHeight * perspective;
        const py = treeTop + y * treeHeight + z3 * treeHeight * TILT;

        const twinkle = 0.6 + 0.4 * Math.sin(t * light.speed * 2 + light.phase);
        let alpha = (0.15 + 0.85 * depth) * twinkle;
        let size = light.size * s * (0.55 + 0.6 * depth) * perspective;

        // Brilho ocasional, como um reflexo
        if (light.kind !== 'dust' && Math.sin(t * light.speed * 0.8 + light.phase * 3) > 0.985) {
          alpha = Math.min(1, alpha * 1.8);
          size *= 2;
        }
        if (light.kind === 'dust') alpha *= 0.5;

        ctx.globalAlpha = Math.min(1, alpha);
        ctx.drawImage(sprites[light.color], px - size / 2, py - size / 2, size, size);
      }

      drawStar(ctx, cx, treeTop - 4 * s, s, t);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (reduceMotion) draw(4000);
    };

    let frame = 0;
    let running = false;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Só anima enquanto a árvore está na tela (economiza bateria no celular)
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: '150px' }
    );
    visibilityObserver.observe(canvas);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <div className={`relative aspect-[3/4] w-full ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Árvore de Natal feita de luzes douradas"
      />
    </div>
  );
};

export default LuxuryTree;
