import { useEffect, useRef } from 'react';

export default function SnowfallEffect() {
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

    const flakeCount = width < 640 ? 55 : 100;
    const flakes = Array.from({ length: flakeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 2 + Math.random() * 4,
      speedY: 0.7 + Math.random() * 1.4,
      driftAmp: 0.35 + Math.random() * 0.85,
      driftFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.45 + Math.random() * 0.45,
      isCrystal: i % 5 === 0,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    }));

    let tick = 0;

    const drawCrystal = (x, y, r, rotation, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.strokeStyle = `rgba(125, 177, 232, ${alpha})`;
      ctx.lineWidth = Math.max(1, r * 0.2);
      ctx.lineCap = 'round';
      for (let arm = 0; arm < 6; arm++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r * 1.4);
        ctx.stroke();
      }
      ctx.restore();
    };

    const animate = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.y += f.speedY;
        f.x += Math.sin(tick * f.driftFreq + f.phase) * f.driftAmp;
        f.rotation += f.rotationSpeed;

        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        }
        if (f.x > width + 16) f.x = -16;
        if (f.x < -16) f.x = width + 16;

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.radius, f.rotation, f.opacity);
        } else {
          // Soft icy halo keeps snowflakes visible over both white cards and dark photos
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.35);
          grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, f.opacity + 0.15)})`);
          grad.addColorStop(0.55, `rgba(186, 220, 253, ${f.opacity * 0.85})`);
          grad.addColorStop(1, 'rgba(147, 197, 253, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    animationFrameId = window.requestAnimationFrame(animate);

    return () => {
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
