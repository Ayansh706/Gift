import { useEffect, useRef } from 'react';
import { soundEngine } from '../lib/soundEngine';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export function FireworksCanvas({ active = true, className = '' }: { active?: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let spawnTimer = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const palette = ['#ffd984', '#ffe8b5', '#ff9db1', '#9bd2ff', '#ffffff'];

    const spawnHeartBurst = (cx: number, cy: number, color: string) => {
      const points = 44;
      for (let i = 0; i < points; i += 1) {
        const t = (i / points) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const speed = 3.2 + Math.random() * 0.65;
        particles.push({
          x: cx,
          y: cy,
          vx: hx * speed,
          vy: hy * speed,
          life: 0,
          maxLife: 1.55 + Math.random() * 0.55,
          color,
          size: 1.6 + Math.random() * 1.1,
        });
      }
      soundEngine.playFireworkPop();
    };

    const spawnRadialBurst = (cx: number, cy: number, color: string) => {
      const count = 38;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = 42 + Math.random() * 58;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 1.35 + Math.random() * 0.5,
          color,
          size: 1.5 + Math.random() * 1.2,
        });
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // Seed initial glowing heart burst framing the cottage roof below headline text
    spawnHeartBurst(width * 0.64, height * 0.34, '#ffd984');
    spawnRadialBurst(width * 0.28, height * 0.37, '#9bd2ff');

    let lastTime = performance.now();
    let burstCount = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        spawnTimer += dt;
        if (spawnTimer > 1.7) {
          spawnTimer = 0;
          burstCount += 1;
          const cx = width * (0.2 + Math.random() * 0.6);
          const cy = height * (0.28 + Math.random() * 0.16);
          const color = palette[burstCount % palette.length];
          if (burstCount % 2 === 1) {
            spawnHeartBurst(cx, cy, color);
          } else {
            spawnRadialBurst(cx, cy, color);
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 18 * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;

        const progress = p.life / p.maxLife;
        const alpha = Math.max(0, 1 - Math.pow(progress, 1.4));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="fireworks-canvas"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
