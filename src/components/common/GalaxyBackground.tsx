import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  vx: number;
  vy: number;
  depth: number;
  color: string;
  cross?: boolean;
}

interface GalaxyParticle {
  angle: number;
  radius: number;
  size: number;
  alpha: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

interface SpiralGalaxy {
  rx: number; // viewport ratio 0..1
  ry: number;
  tilt: number;
  squash: number;
  rotation: number;
  rotSpeed: number;
  coreColor: string;
  glowColor: string;
  particles: GalaxyParticle[];
}

const STAR_COLORS = ['#ffffff', '#e0e7ff', '#c7d2fe', '#bae6fd', '#ddd6fe'];
const GALAXY_COLORS = ['#e0e7ff', '#a5b4fc', '#818cf8', '#7dd3fc', '#c4b5fd', '#ffffff'];

function createSpiralGalaxy(
  rx: number,
  ry: number,
  tilt: number,
  squash: number,
  maxRadius: number,
  arms: number,
  count: number,
  rotSpeed: number,
  coreColor: string,
  glowColor: string
): SpiralGalaxy {
  const particles: GalaxyParticle[] = [];
  for (let i = 0; i < count; i++) {
    const t = Math.pow(Math.random(), 1.35);
    const radius = t * maxRadius;
    const armIndex = i % arms;
    const armAngle = (armIndex * Math.PI * 2) / arms;
    const swirl = t * 3.8;
    const scatter = (Math.random() - 0.5) * (0.28 + t * 0.72);
    particles.push({
      angle: armAngle + swirl + scatter,
      radius,
      size: 0.65 + (1 - t) * 1.45 + Math.random() * 0.55,
      alpha: (0.14 + (1 - t) * 0.58) * (0.65 + Math.random() * 0.45),
      color: GALAXY_COLORS[Math.floor(Math.random() * GALAXY_COLORS.length)],
    });
  }
  return {
    rx,
    ry,
    tilt,
    squash,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed,
    coreColor,
    glowColor,
    particles,
  };
}

export function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let nextShootTime = performance.now() + 2600;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let time = 0;

    const galaxies: SpiralGalaxy[] = [
      // Primary sweeping spiral galaxy (upper-right)
      createSpiralGalaxy(
        0.78,
        0.34,
        -0.36,
        0.44,
        245,
        3,
        180,
        0.00055,
        'rgba(224, 231, 255, 0.34)',
        'rgba(99, 102, 241, 0.19)'
      ),
      // Secondary distant spiral galaxy (lower-left)
      createSpiralGalaxy(
        0.16,
        0.76,
        0.42,
        0.38,
        155,
        2,
        110,
        -0.00042,
        'rgba(186, 230, 253, 0.28)',
        'rgba(56, 189, 248, 0.14)'
      ),
    ];

    const seedStars = () => {
      const area = width * height;
      const count = Math.min(260, Math.max(120, Math.floor(area / 5600)));
      stars = Array.from({ length: count }, (_, idx) => {
        const depth = Math.random() < 0.6 ? 0.35 : Math.random() < 0.85 ? 0.7 : 1;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: (0.45 + Math.random() * 1.15) * (0.65 + depth * 0.55),
          baseAlpha: 0.22 + depth * 0.48 + Math.random() * 0.2,
          twinkleSpeed: 0.008 + Math.random() * 0.022,
          twinklePhase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.045 * depth,
          vy: (0.015 + Math.random() * 0.03) * depth,
          depth,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          cross: idx % 37 === 0 && depth > 0.65,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const drawNebula = (cx: number, cy: number, radius: number, inner: string, mid: string) => {
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, inner);
      grad.addColorStop(0.42, mid);
      grad.addColorStop(1, 'rgba(3, 3, 8, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawFrame = (now: number) => {
      time += 1;
      if (!reduceMotion) {
        smoothPX += (pointerX - smoothPX) * 0.04;
        smoothPY += (pointerY - smoothPY) * 0.04;
      }

      // Deep interspace base gradient
      const bg = ctx.createLinearGradient(0, 0, width * 0.4, height);
      bg.addColorStop(0, '#020206');
      bg.addColorStop(0.5, '#04050c');
      bg.addColorStop(1, '#020207');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Drifting soft nebula clouds
      const driftX = Math.sin(time * 0.0012) * 32;
      const driftY = Math.cos(time * 0.0009) * 24;
      drawNebula(
        width * 0.72 + driftX - smoothPX * 14,
        height * 0.28 + driftY - smoothPY * 14,
        Math.max(width, height) * 0.46,
        'rgba(79, 70, 229, 0.20)',
        'rgba(55, 48, 163, 0.07)'
      );
      drawNebula(
        width * 0.2 - driftX * 0.8 - smoothPX * 10,
        height * 0.74 + driftY * 0.7 - smoothPY * 10,
        Math.max(width, height) * 0.42,
        'rgba(14, 165, 233, 0.14)',
        'rgba(30, 58, 138, 0.06)'
      );
      drawNebula(
        width * 0.52 + driftY * 0.6,
        height * 0.12 - driftX * 0.4,
        Math.max(width, height) * 0.32,
        'rgba(124, 58, 237, 0.12)',
        'rgba(49, 46, 129, 0.04)'
      );

      // Distant rotating spiral galaxies
      for (const g of galaxies) {
        if (!reduceMotion) g.rotation += g.rotSpeed;
        const gx = width * g.rx - smoothPX * 18;
        const gy = height * g.ry - smoothPY * 18;

        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(g.tilt);
        ctx.scale(1, g.squash);

        const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 180);
        core.addColorStop(0, g.coreColor);
        core.addColorStop(0.28, g.glowColor);
        core.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, 180, 0, Math.PI * 2);
        ctx.fill();

        for (const p of g.particles) {
          const a = p.angle + g.rotation;
          const px = Math.cos(a) * p.radius;
          const py = Math.sin(a) * p.radius;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      // Multi-depth twinkling starfield
      for (const s of stars) {
        if (!reduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < -4) s.x = width + 4;
          if (s.x > width + 4) s.x = -4;
          if (s.y > height + 4) s.y = -4;
        }

        const sx = s.x - smoothPX * (10 + s.depth * 22);
        const sy = s.y - smoothPY * (10 + s.depth * 22);
        const twinkle = reduceMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.max(0.08, Math.min(1, s.baseAlpha * twinkle));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.cross && alpha > 0.55) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = alpha * 0.55;
          const arm = s.r * 3.8;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // Occasional graceful shooting stars
      if (!reduceMotion && now >= nextShootTime) {
        const startX = Math.random() * width * 0.85;
        const startY = Math.random() * height * 0.38;
        const speed = 7 + Math.random() * 4;
        shootingStars.push({
          x: startX,
          y: startY,
          vx: speed,
          vy: speed * (0.42 + Math.random() * 0.25),
          life: 0,
          maxLife: 44 + Math.random() * 20,
          length: 90 + Math.random() * 55,
        });
        nextShootTime = now + 3800 + Math.random() * 4200;
      }

      shootingStars = shootingStars.filter((st) => {
        st.life += 1;
        st.x += st.vx;
        st.y += st.vy;
        const p = st.life / st.maxLife;
        const opacity = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8);

        const norm = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / norm) * st.length;
        const tailY = st.y - (st.vy / norm) * st.length;

        const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.9})`);
        grad.addColorStop(0.35, `rgba(165, 180, 252, ${opacity * 0.5})`);
        grad.addColorStop(1, 'rgba(99, 102, 241, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255,255,255,${opacity})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        return st.life < st.maxLife && st.x < width + 150 && st.y < height + 150;
      });

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
