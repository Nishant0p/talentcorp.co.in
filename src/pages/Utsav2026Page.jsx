import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Flame,
  MapPin,
  Play,
  Trophy,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import UtsavPreloader from '../components/UtsavPreloader';
import useSEO from '../hooks/useSEO';

const UTSAV_HERO_IMAGE = '/utsav-2026/utsav-2026-hero.jpg';
const UTSAV_HERO_MOBILE_IMAGE = '/utsav-2026/utsav-2026-hero-mobile.jpg';
const HYPE_STORAGE_KEY = 'utsav_2026_team_hype_counts_v2';
const LEGACY_HYPE_STORAGE_KEY = 'utsav_2026_team_hype_counts';

const MATCH_FIXTURES = [
  {
    match: 'Match 01',
    dateTime: 'December 29, 2026 • 6:00 AM',
    venue: 'Silver Cricket Academy, Chikhali',
    teamA: {
      id: 'vidarbha-express',
      name: 'Vidarbha Express',
      logo: '/utsav-2026/teams/vidarbha-express.png',
      barColor: 'bg-purple-500',
      activeRing: 'border-purple-400/60 bg-purple-500/15 text-purple-200 hover:bg-purple-500/25',
      confetti: ['#a855f7', '#c084fc', '#facc15', '#ffffff'],
    },
    teamB: {
      id: 'bihar-blasters',
      name: 'Bihar Blasters',
      logo: '/utsav-2026/teams/bihar-blasters.png',
      barColor: 'bg-pink-500',
      activeRing: 'border-pink-400/60 bg-pink-500/15 text-pink-200 hover:bg-pink-500/25',
      confetti: ['#ec4899', '#f472b6', '#facc15', '#ffffff'],
    },
  },
  {
    match: 'Match 02',
    dateTime: 'December 29, 2026 • 8:00 AM',
    venue: 'Silver Cricket Academy, Chikhali',
    teamA: {
      id: 'mp-panthers',
      name: 'MP Panthers',
      logo: '/utsav-2026/teams/mp-panthers.png',
      barColor: 'bg-lime-500',
      activeRing: 'border-lime-400/60 bg-lime-500/15 text-lime-200 hover:bg-lime-500/25',
      confetti: ['#22c55e', '#84cc16', '#facc15', '#ffffff'],
    },
    teamB: {
      id: 'bengaluru-challengers',
      name: 'Bengaluru Challengers',
      logo: '/utsav-2026/teams/bengaluru-challengers.png',
      barColor: 'bg-red-500',
      activeRing: 'border-red-400/60 bg-red-500/15 text-red-200 hover:bg-red-500/25',
      confetti: ['#ef4444', '#f97316', '#facc15', '#ffffff'],
    },
  },
  {
    match: 'Match 03',
    dateTime: 'December 29, 2026 • 10:00 AM',
    venue: 'Silver Cricket Academy, Chikhali',
    teamA: {
      id: 'chennai-kings',
      name: 'Chennai Kings',
      logo: '/utsav-2026/teams/chennai-kings.png',
      barColor: 'bg-yellow-400',
      activeRing: 'border-yellow-400/60 bg-yellow-400/15 text-yellow-200 hover:bg-yellow-400/25',
      confetti: ['#facc15', '#eab308', '#3b82f6', '#ffffff'],
    },
    teamB: {
      id: 'jharkhand-hitters',
      name: 'Jharkhand Hitters',
      logo: '/utsav-2026/teams/jharkhand-hitters.png',
      barColor: 'bg-amber-500',
      activeRing: 'border-amber-400/60 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25',
      confetti: ['#d97706', '#f59e0b', '#fde047', '#ffffff'],
    },
  },
  {
    match: 'Match 04',
    dateTime: 'December 29, 2026 • 12:00 PM',
    venue: 'Silver Cricket Academy, Chikhali',
    teamA: {
      id: 'gujarat-strikers',
      name: 'Gujarat Strikers',
      logo: '/utsav-2026/teams/gujarat-strikers.png',
      barColor: 'bg-orange-500',
      activeRing: 'border-orange-400/60 bg-orange-500/15 text-orange-200 hover:bg-orange-500/25',
      confetti: ['#f97316', '#fb923c', '#facc15', '#60a5fa'],
    },
    teamB: {
      id: 'maharashtra-warriors',
      name: 'Maharashtra Warriors',
      logo: '/utsav-2026/teams/maharashtra-warriors.png',
      barColor: 'bg-sky-500',
      activeRing: 'border-sky-400/60 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25',
      confetti: ['#f97316', '#facc15', '#3b82f6', '#ffffff'],
    },
  },
];

const loadInitialHypeCounts = () => {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(HYPE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

function TeamHypeButton({ team, count, onHype }) {
  const [pops, setPops] = useState([]);

  const handleClick = (event) => {
    const popId = `${Date.now()}-${Math.random()}`;
    setPops((prev) => [...prev.slice(-4), popId]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((id) => id !== popId));
    }, 650);
    onHype(team, event.currentTarget);
  };

  return (
    <div className="relative mt-2.5 flex w-full justify-center">
      <AnimatePresence>
        {pops.map((popId) => (
          <motion.span
            key={popId}
            initial={{ opacity: 1, y: 0, scale: 0.7 }}
            animate={{ opacity: 0, y: -28, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 z-20 text-xs font-black text-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
          >
            +1
          </motion.span>
        ))}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleClick}
        whileTap={{ scale: 0.9 }}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 select-none ${
          count > 0
            ? team.activeRing
            : 'border-white/15 bg-white/[0.04] text-slate-200 hover:border-orange-400/50 hover:bg-orange-500/15 hover:text-orange-200'
        }`}
        aria-label={`Hype up ${team.name}`}
      >
        <Flame className="h-3.5 w-3.5 fill-current" />
        <span>Hype</span>
        <span className="tabular-nums opacity-90">{count}</span>
      </motion.button>
    </div>
  );
}

export default function Utsav2026Page() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [hypeCounts, setHypeCounts] = useState(loadInitialHypeCounts);

  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useSEO({
    title: 'TSPL Group UTSAV 2026 | 16th Annual Awards Night & Cricket League',
    description:
      'Join TSPL Group UTSAV 2026 — 16th Annual Awards Night & Cricket League on 29 December 2026 at Silver Cricket Academy, Chikhali, Pimpri-Chinchwad.',
    keywords:
      'TSPL Group, UTSAV 2026, 16th Annual Awards Night, Cricket League, Silver Cricket Academy, Pimpri-Chinchwad',
    image: UTSAV_HERO_IMAGE,
    url: '/utsav-2026',
  });

  // Clear previous test hype counts once and persist fresh counts locally
  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_HYPE_STORAGE_KEY);
      window.localStorage.setItem(HYPE_STORAGE_KEY, JSON.stringify(hypeCounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [hypeCounts]);

  // Keep confetti canvas sized to viewport and clean up animation frame on unmount
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const runConfettiLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const nextParticles = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rotation += p.rotationSpeed;
        p.life -= p.decay;

        if (p.life > 0 && p.y < canvas.height + 40) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          nextParticles.push(p);
        }
      }

      particlesRef.current = nextParticles;
      if (nextParticles.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(tick);
    }
  }, []);

  const spawnConfettiBurst = useCallback(
    (originX, originY, colors) => {
      const count = 48;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
        const speed = 4 + Math.random() * 9.5;
        particlesRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 2.5,
          gravity: 0.24 + Math.random() * 0.14,
          size: 6 + Math.random() * 6,
          color: colors[i % colors.length],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.35,
          shape: i % 3 === 0 ? 'circle' : 'rect',
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
        });
      }
      runConfettiLoop();
    },
    [runConfettiLoop]
  );

  const handleHypeTeam = useCallback(
    (team, buttonEl) => {
      setHypeCounts((prev) => ({
        ...prev,
        [team.id]: (prev[team.id] || 0) + 1,
      }));

      if (buttonEl) {
        const rect = buttonEl.getBoundingClientRect();
        spawnConfettiBurst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          team.confetti
        );
      }
    },
    [spawnConfettiBurst]
  );

  return (
    <div className="min-h-screen bg-[#05080f] font-sans text-white">
      {showPreloader && <UtsavPreloader onFinish={() => setShowPreloader(false)} />}

      {/* Confetti Burst Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1000]"
      />

      <Navbar />

      {/* ── Hero Banner Section ── */}
      <section className="relative overflow-hidden bg-[#020b1f] pt-20 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 1.01 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[1920px]"
        >
          <picture className="block w-full">
            <source media="(max-width: 767px)" srcSet={UTSAV_HERO_MOBILE_IMAGE} />
            <img
              src={UTSAV_HERO_IMAGE}
              alt="TSPL Group UTSAV 2026 — 16th Annual Awards Night & Cricket League"
              className="block h-auto w-full object-contain"
            />
          </picture>
        </motion.div>
      </section>

      {/* ── Next Big Battles (Fixtures) ── */}
      <section id="fixtures" className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Next Big Battles
          </h2>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 sm:text-sm">
            <Flame className="h-4 w-4 text-orange-400" />
            Tap Hype to cheer for your team
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATCH_FIXTURES.map((fixture, index) => {
            const countA = hypeCounts[fixture.teamA.id] || 0;
            const countB = hypeCounts[fixture.teamB.id] || 0;
            const totalHype = countA + countB;
            const shareA = totalHype > 0 ? Math.round((countA / totalHype) * 100) : 50;

            return (
              <motion.article
                key={fixture.match}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1117] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#111722] hover:shadow-[0_18px_45px_rgba(0,0,0,0.6)]"
              >
                {/* Teams Row */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 pt-2 pb-5">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                      <img
                        src={fixture.teamA.logo}
                        alt={fixture.teamA.name}
                        className="max-h-full max-w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2.5 min-h-[2.25rem] text-xs font-bold leading-snug text-white sm:text-[13px]">
                      {fixture.teamA.name}
                    </p>
                    <TeamHypeButton
                      team={fixture.teamA}
                      count={countA}
                      onHype={handleHypeTeam}
                    />
                  </div>

                  <div className="flex h-24 items-center justify-center sm:h-28">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      VS
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                      <img
                        src={fixture.teamB.logo}
                        alt={fixture.teamB.name}
                        className="max-h-full max-w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2.5 min-h-[2.25rem] text-xs font-bold leading-snug text-white sm:text-[13px]">
                      {fixture.teamB.name}
                    </p>
                    <TeamHypeButton
                      team={fixture.teamB}
                      count={countB}
                      onHype={handleHypeTeam}
                    />
                  </div>
                </div>

                {/* Hype Tug-of-War Meter */}
                <div className="mb-4">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span className="tabular-nums">{totalHype > 0 ? `${shareA}%` : '—'}</span>
                    <span className="uppercase tracking-[0.16em] text-[10px] text-slate-500">
                      {totalHype > 0 ? `${totalHype} Hype` : 'Hype Meter'}
                    </span>
                    <span className="tabular-nums">{totalHype > 0 ? `${100 - shareA}%` : '—'}</span>
                  </div>
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full transition-all duration-300 ${
                        totalHype > 0 ? fixture.teamA.barColor : 'bg-white/15'
                      }`}
                      style={{ width: `${shareA}%` }}
                    />
                    <div
                      className={`h-full transition-all duration-300 ${
                        totalHype > 0 ? fixture.teamB.barColor : 'bg-white/5'
                      }`}
                      style={{ width: `${100 - shareA}%` }}
                    />
                  </div>
                </div>

                {/* Match Info */}
                <div className="space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-slate-400 sm:text-[13px]">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 shrink-0 text-slate-500" />
                    <span>{fixture.dateTime}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-slate-500" />
                    <span>{fixture.venue}</span>
                  </div>
                </div>

                {/* Match Pill */}
                <div className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-4 py-2.5 text-xs font-semibold text-white sm:text-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                  {fixture.match}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ── Awards Night & Closing Banner ── */}
      <section className="mx-auto max-w-[1400px] px-4 pb-20 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#071a3e] via-[#0c2d6b] to-[#071a3e] p-8 text-white shadow-2xl sm:p-14">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="max-w-2xl text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                <Trophy className="h-3.5 w-3.5" />
                16th Annual Celebration
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                Celebrating Excellence, Unity &amp; Winning Spirit
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/90 sm:text-base">
                Join us at Silver Cricket Academy, Chikhali, Pimpri-Chinchwad as we honour our
                outstanding performers, regional leaders, and cricket league champions at TSPL Group
                UTSAV 2026.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => setShowPreloader(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-950/30 transition-all hover:scale-105 hover:bg-orange-400"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Event Promo
              </button>
              <Link
                to="/news-events"
                className="text-xs font-bold uppercase tracking-wider text-blue-100/80 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Explore All Events
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
