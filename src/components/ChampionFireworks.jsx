import { useEffect, useRef } from 'react';

const THEME_CONFIG = {
  vidarbha: {
    palettes: [
      ['#a855f7', '#c084fc', '#facc15', '#ffffff'],
      ['#facc15', '#f59e0b', '#fef08a', '#9333ea'],
      ['#7e22ce', '#e879f9', '#fbbf24', '#ffffff'],
      ['#f59e0b', '#fb923c', '#facc15', '#c084fc'],
    ],
    confetti: ['#a855f7', '#c084fc', '#facc15', '#f59e0b', '#fef08a', '#7e22ce'],
  },
  chennai: {
    palettes: [
      ['#facc15', '#eab308', '#2563eb', '#ffffff'],
      ['#f59e0b', '#fde047', '#38bdf8', '#1d4ed8'],
      ['#eab308', '#facc15', '#60a5fa', '#ffffff'],
      ['#2563eb', '#3b82f6', '#facc15', '#fef08a'],
    ],
    confetti: ['#facc15', '#eab308', '#2563eb', '#38bdf8', '#fef08a', '#f59e0b'],
  },
};

const hexToRgb = (hex) => {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export default function ChampionFireworks({ theme = 'vidarbha' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const activeTheme = THEME_CONFIG[theme] || THEME_CONFIG.vidarbha;
    const PALETTES = activeTheme.palettes;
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
    const isMobile = width < 640;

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

    const rockets = [];
    const sparks = [];
    const confetti = [];
    const flashes = [];

    const explodeAt = (x, y, palette) => {
      // Soft radial burst flash (visible on both white card and photo)
      flashes.push({
        x,
        y,
        r: isMobile ? 55 : 90,
        life: 0.65,
        rgb: hexToRgb(palette[0]),
      });

      const sparkCount = isMobile ? 38 : 64;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.14;
        const speed = (isMobile ? 2.4 : 3.2) + Math.random() * (isMobile ? 4.4 : 6.2);
        const color = palette[i % palette.length];
        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.095 + Math.random() * 0.04,
          drag: 0.965,
          size: 2.2 + Math.random() * 2.4,
          rgb: hexToRgb(color),
          life: 1,
          decay: 0.013 + Math.random() * 0.01,
          twinkle: Math.random() > 0.6,
        });
      }

      // Inner gold ring for true IPL stadium pyrotechnic feel
      const ringCount = isMobile ? 14 : 22;
      for (let i = 0; i < ringCount; i++) {
        const angle = (Math.PI * 2 * i) / ringCount;
        const speed = (isMobile ? 1.5 : 2.1) + Math.random() * 0.8;
        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.055,
          drag: 0.97,
          size: 2.5,
          rgb: [250, 204, 21],
          life: 1,
          decay: 0.018,
          twinkle: true,
        });
      }
    };

    const launchRocket = (startXRatio, targetYRatio, paletteIdx) => {
      const x = width * startXRatio;
      const targetY = height * targetYRatio;
      const palette = PALETTES[paletteIdx % PALETTES.length];
      rockets.push({
        x,
        y: height + 10,
        px: x,
        py: height + 10,
        vx: (Math.random() - 0.5) * 1.6,
        vy: -(isMobile ? 12.5 : 15) - Math.random() * 3.5,
        targetY,
        palette,
        rgb: hexToRgb(palette[0]),
      });
    };

    const spawnVictoryConfetti = () => {
      const colors = activeTheme.confetti;
      const perSide = isMobile ? 35 : 60;
      for (let side = 0; side < 2; side++) {
        const isLeft = side === 0;
        const ox = isLeft ? width * 0.03 : width * 0.97;
        const oy = height * 0.9;
        for (let i = 0; i < perSide; i++) {
          const deg = 30 + Math.random() * 50;
          const rad = isLeft ? -(deg * Math.PI) / 180 : -((180 - deg) * Math.PI) / 180;
          const spd = (isMobile ? 11 : 14) + Math.random() * 11;
          confetti.push({
            x: ox,
            y: oy,
            vx: Math.cos(rad) * spd,
            vy: Math.sin(rad) * spd,
            gravity: 0.23,
            drag: 0.986,
            w: 7 + Math.random() * 7,
            h: 4 + Math.random() * 4,
            color: colors[i % colors.length],
            tilt: Math.random() * Math.PI * 2,
            tiltSpeed: (Math.random() - 0.5) * 0.26,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.2,
            life: 1,
            decay: 0.004 + Math.random() * 0.003,
          });
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft flashes
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(${f.rgb[0]}, ${f.rgb[1]}, ${f.rgb[2]}, ${f.life * 0.32})`);
        grad.addColorStop(1, `rgba(${f.rgb[0]}, ${f.rgb[1]}, ${f.rgb[2]}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        f.life -= 0.035;
        if (f.life <= 0) flashes.splice(i, 1);
      }

      // Rockets flying up
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.px = r.x;
        r.py = r.y;
        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.982;

        ctx.strokeStyle = `rgba(${r.rgb[0]}, ${r.rgb[1]}, ${r.rgb[2]}, 0.9)`;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -2) {
          explodeAt(r.x, r.y, r.palette);
          rockets.splice(i, 1);
        }
      }

      // Firework sparks with glowing tails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += s.gravity;
        s.vx *= s.drag;
        s.vy *= s.drag;
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle && Math.random() > 0.7 ? 0.45 : 1;
        const alpha = Math.max(0, Math.min(1, s.life * flicker));

        // Tail
        ctx.strokeStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${alpha * 0.75})`;
        ctx.lineWidth = s.size * 0.85;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Spark head
        ctx.fillStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // Championship purple & gold confetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += c.gravity;
        c.vx *= c.drag;
        c.vy *= c.drag;
        c.tilt += c.tiltSpeed;
        c.rot += c.rotSpeed;
        c.life -= c.y > height * 0.72 ? c.decay * 2.2 : c.decay * 0.45;

        if (c.life <= 0 || c.y > height + 40) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, c.life));
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        const flutter = Math.max(0.25, Math.abs(Math.cos(c.tilt)));
        ctx.fillRect(-c.w / 2, (-c.h * flutter) / 2, c.w, c.h * flutter);
        ctx.restore();
      }

      if (rockets.length > 0 || sparks.length > 0 || confetti.length > 0 || flashes.length > 0) {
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

    // Choreographed IPL Champions fireworks show!
    const schedule = (delay, fn) => {
      timers.push(
        window.setTimeout(() => {
          fn();
          ensureLoop();
        }, delay)
      );
    };

    // Opening volley + purple/gold trophy cannons
    spawnVictoryConfetti();
    launchRocket(0.22, 0.24, 0);
    launchRocket(0.78, 0.22, 1);
    ensureLoop();

    schedule(550, () => launchRocket(0.5, 0.18, 2));
    schedule(1050, () => {
      launchRocket(0.3, 0.26, 3);
      launchRocket(0.7, 0.24, 0);
    });
    schedule(1800, () => {
      // Grand finale triple burst + second confetti volley
      spawnVictoryConfetti();
      launchRocket(0.18, 0.22, 1);
      launchRocket(0.5, 0.17, 0);
      launchRocket(0.82, 0.22, 2);
    });
    schedule(2900, () => {
      launchRocket(0.35, 0.25, 2);
      launchRocket(0.65, 0.23, 3);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
