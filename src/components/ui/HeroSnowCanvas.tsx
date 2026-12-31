'use client';

import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  vy: number;
  vxBase: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  size: number;
  alpha: number;
  spriteIndex: 0 | 1 | 2;
}

/**
 * Pre-renders 3 tiny soft-edged radial snow sprites once so every animation frame
 * uses pure GPU-accelerated drawImage() calls with zero shadowBlur or per-frame gradients.
 */
function createSnowSprites(): HTMLCanvasElement[] {
  const specs: Array<{ px: number; inner: string; mid: string }> = [
    // Far crisp snow
    { px: 14, inner: 'rgba(241, 247, 255, 1)', mid: 'rgba(204, 228, 255, 0.72)' },
    // Mid fuller snowflake
    { px: 22, inner: 'rgba(248, 251, 255, 1)', mid: 'rgba(219, 236, 255, 0.78)' },
    // Near plush soft-focus snowflake
    { px: 30, inner: 'rgba(255, 255, 255, 1)', mid: 'rgba(214, 233, 255, 0.68)' },
  ];

  return specs.map(({ px, inner, mid }) => {
    const off = document.createElement('canvas');
    off.width = px;
    off.height = px;
    const octx = off.getContext('2d');
    if (octx) {
      const half = px * 0.5;
      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, inner);
      grad.addColorStop(0.58, mid);
      grad.addColorStop(1, 'rgba(186, 220, 255, 0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, px, px);
    }
    return off;
  });
}

function createFlake(width: number, height: number, scatterY: boolean): Flake {
  const roll = Math.random();

  // Three atmospheric depth layers for richer, slightly thicker continuous snowfall
  if (roll < 0.4) {
    // Far layer: steady fine snow
    return {
      x: Math.random() * width,
      y: scatterY ? Math.random() * height : -10 - Math.random() * 26,
      vy: 22 + Math.random() * 16,
      vxBase: 4 + Math.random() * 6,
      swayAmp: 8 + Math.random() * 10,
      swayFreq: 0.38 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      size: 3.2 + Math.random() * 1.8,
      alpha: 0.45 + Math.random() * 0.21,
      spriteIndex: 0,
    };
  }

  if (roll < 0.82) {
    // Mid layer: fuller drifting snowflakes
    return {
      x: Math.random() * width,
      y: scatterY ? Math.random() * height : -14 - Math.random() * 32,
      vy: 36 + Math.random() * 22,
      vxBase: 6 + Math.random() * 8,
      swayAmp: 14 + Math.random() * 14,
      swayFreq: 0.46 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      size: 5.4 + Math.random() * 2.8,
      alpha: 0.62 + Math.random() * 0.23,
      spriteIndex: 1,
    };
  }

  // Near layer: thicker soft-focus flakes for rich depth
  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -20 - Math.random() * 36,
    vy: 54 + Math.random() * 26,
    vxBase: 9 + Math.random() * 10,
    swayAmp: 18 + Math.random() * 16,
    swayFreq: 0.52 + Math.random() * 0.35,
    phase: Math.random() * Math.PI * 2,
    size: 8.6 + Math.random() * 3.6,
    alpha: 0.68 + Math.random() * 0.22,
    spriteIndex: 2,
  };
}

function targetFlakeCount(width: number): number {
  if (width < 640) return 58;
  if (width < 1024) return 90;
  return 135;
}

export default function HeroSnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprites = createSnowSprites();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let rafId: number | null = null;
    let lastTime = 0;
    let elapsed = 0;
    let isVisible = true;
    let isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);

      if (nextW === width && nextH === height && nextDpr === dpr) return;

      const prevW = width || nextW;
      const prevH = height || nextH;
      width = nextW;
      height = nextH;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desired = targetFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: desired }, () => createFlake(width, height, true));
      } else {
        // Rescale existing coordinates proportionally so resize never causes a visible reset jump
        const sx = width / prevW;
        const sy = height / prevH;
        for (let i = 0; i < flakes.length; i++) {
          flakes[i].x *= sx;
          flakes[i].y *= sy;
        }
        while (flakes.length < desired) flakes.push(createFlake(width, height, true));
        if (flakes.length > desired) flakes.length = desired;
      }

      if (isReducedMotion) {
        drawFrame(0);
      }
    };

    const drawFrame = (dt: number) => {
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (dt > 0) {
          f.y += f.vy * dt;
          f.x += (f.vxBase + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp) * dt;

          // Seamless continuous wrap so snowfall never stops or thins out
          if (f.y > height + f.size) {
            f.y = -f.size - Math.random() * 14;
            f.x = Math.random() * width;
          }
          if (f.x > width + f.size) {
            f.x = -f.size;
          } else if (f.x < -f.size) {
            f.x = width + f.size;
          }
        }

        // Smooth edge fade near top & bottom borders for zero harsh pop-in/out
        let edgeFactor = 1;
        if (f.y < 36) edgeFactor = Math.max(0, (f.y + f.size) / (36 + f.size));
        else if (f.y > height - 48) edgeFactor = Math.max(0, (height - f.y) / 48);

        const drawAlpha = f.alpha * edgeFactor;
        if (drawAlpha <= 0.01) continue;

        ctx.globalAlpha = drawAlpha;
        ctx.drawImage(sprites[f.spriteIndex], f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      rafId = null;
      if (!isVisible || document.hidden || isReducedMotion) return;

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;

      drawFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (isReducedMotion) {
        drawFrame(0);
        return;
      }
      if (rafId === null && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    start();

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener('resize', resize, { passive: true });

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) start();
              else stop();
            },
            { threshold: 0 }
          )
        : null;
    if (intersectionObserver && canvas.parentElement) {
      intersectionObserver.observe(canvas.parentElement);
    }

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
      if (isReducedMotion) {
        stop();
        drawFrame(0);
      } else {
        start();
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full select-none"
    />
  );
}
