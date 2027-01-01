import { useEffect, useRef } from 'react';

const COLORS = [
  '#facc15', // gold
  '#f59e0b', // amber
  '#f97316', // TSPL orange
  '#006bb8', // TSPL blue
  '#38bdf8', // bright sky
  '#fb7185', // rose accent
  '#e2e8f0', // silver shimmer
];

export default function CelebrationConfetti() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = null;
    const timers = [];

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    const isMobile = width < 640;

    const spawnCornerCannons = (perSide) => {
      for (let side = 0; side < 2; side++) {
        const isLeft = side === 0;
        const originX = isLeft ? width * 0.02 : width * 0.98;
        const originY = height * 0.92;

        for (let i = 0; i < perSide; i++) {
          const spreadDeg = 28 + Math.random() * 52;
          const angle = isLeft
            ? -(spreadDeg * Math.PI) / 180
            : -((180 - spreadDeg) * Math.PI) / 180;
          const speed = (isMobile ? 11 : 14) + Math.random() * (isMobile ? 9 : 13);

          particles.push({
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.24 + Math.random() * 0.14,
            drag: 0.985,
            w: 7 + Math.random() * 8,
            h: 4 + Math.random() * 5,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            tilt: Math.random() * Math.PI * 2,
            tiltSpeed: (Math.random() - 0.5) * 0.28,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.22,
            shape: i % 4 === 0 ? 'circle' : 'ribbon',
            life: 1,
            decay: 0.0045 + Math.random() * 0.004,
          });
        }
      }
    };

    const spawnTopShower = (count) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: -15 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 2.2,
          vy: 2.2 + Math.random() * 2.8,
          gravity: 0.03 + Math.random() * 0.03,
          drag: 0.996,
          w: 6 + Math.random() * 7,
          h: 4 + Math.random() * 4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: (Math.random() - 0.5) * 0.2,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.16,
          shape: i % 3 === 0 ? 'circle' : 'ribbon',
          life: 1,
          decay: 0.003 + Math.random() * 0.003,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.tilt += p.tiltSpeed;
        p.rotation += p.rotationSpeed;

        if (p.y > height * 0.72) {
          p.life -= p.decay * 2.2;
        } else {
          p.life -= p.decay * 0.45;
        }

        if (p.life <= 0 || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.36, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const flutter = Math.max(0.25, Math.abs(Math.cos(p.tilt)));
          ctx.fillRect(-p.w / 2, (-p.h * flutter) / 2, p.w, p.h * flutter);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        animationFrameId = window.requestAnimationFrame(animate);
      } else {
        animationFrameId = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const ensureLoop = () => {
      if (!animationFrameId) {
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    // Grand opening burst + top shower + follow-up burst
    spawnCornerCannons(isMobile ? 45 : 75);
    spawnTopShower(isMobile ? 35 : 65);
    ensureLoop();

    timers.push(
      window.setTimeout(() => {
        spawnCornerCannons(isMobile ? 35 : 60);
        ensureLoop();
      }, 950)
    );

    timers.push(
      window.setTimeout(() => {
        spawnTopShower(isMobile ? 25 : 45);
        ensureLoop();
      }, 1800)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
