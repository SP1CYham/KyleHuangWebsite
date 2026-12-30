'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // goes from 1 to 0
  size: number;
  color: string;
  spark: boolean;
}

const SPARK_COLORS = ['#ffd23f', '#ff9f1c', '#ff5a00'];

export default function ClickParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let particles: Particle[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.vy += (p.spark ? 900 : 300) * dt; // gravity
        if (!p.spark) {
          // damping: drag that slows the squares down. higher = stops sooner
          const damping = Math.exp(-6 * dt);
          p.vx *= damping;
          p.vy *= damping;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= (p.spark ? 2.8 : 3) * dt; // higher = shorter lived

        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.lineCap = 'round';
        ctx.lineWidth = p.size;

        // a streak pointing back the way it came. the path has to be built before stroke()
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035);

        if (p.spark) {
          ctx.strokeStyle = '#fff';
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;

          ctx.stroke();
          ctx.stroke(); // twice, for a stronger glow
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = p.color;
          ctx.strokeStyle = p.color;
          ctx.stroke();
        }
      }

      // stop looping once everything has faded
      frame = particles.length ? requestAnimationFrame(draw) : 0;
    };

    const burst = (e: MouseEvent) => {
      if (e.detail === 0) return; // keyboard "clicks" have no position

      const spark =
        e.target instanceof Element && e.target.closest('[data-particles="sparks"]') !== null;

      const styles = getComputedStyle(document.documentElement);
      // checked at click time, so it's never out of date
      const darkMode = !document.documentElement.classList.contains('light');
      const colors = spark
        ? SPARK_COLORS
        : [styles.getPropertyValue(darkMode ? '--color-light' : '--color-white')];

      for (let i = 0; i < (spark ? 24 : 16); i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = spark ? 150 + Math.random() * 350 : 60 + Math.random() * 180;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          size: spark ? 1 + Math.random() * 1.5 : 1 + Math.random() * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          spark,
        });
      }

      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    // capture, so it still fires if something stops the click from bubbling
    window.addEventListener('click', burst, true);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', burst, true);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-9999 h-full w-full"
    />
  );
}
