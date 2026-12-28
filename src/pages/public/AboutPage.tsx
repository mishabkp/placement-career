import { Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import { PublicNavbar } from '../../components/layouts/PublicNavbar';
import { PublicFooter } from '../../components/layouts/PublicFooter';
import { TeamBadges3D } from '../../components/sections/TeamBadges3D';
import { HorizontalProjectTimeline } from '../../components/sections/HorizontalProjectTimeline';
import {
  ArchitectureCoffeeStage,
  MissionCoffeeStage,
} from '../../components/sections/AboutCoffeeSections';
import { SmartToy } from '../../components/icons/StitchIcons';
import {
  Award,
  GraduationCap,
  ArrowRight,
  School,
  Sparkles,
  Star,
} from 'lucide-react';

// Confetti particle data
const CONFETTI = [
  { id: 0,  x: -80, y: -60, r: 0,   color: '#FFE600', size: 10, delay: 0    },
  { id: 1,  x:  80, y: -60, r: 30,  color: '#00F5D4', size: 8,  delay: 0.05 },
  { id: 2,  x: -40, y: -90, r: -20, color: '#FF6B6B', size: 12, delay: 0.1  },
  { id: 3,  x:  40, y: -90, r: 60,  color: '#FFE600', size: 6,  delay: 0.08 },
  { id: 4,  x: -100,y: -30, r: 45,  color: '#9B5DE5', size: 9,  delay: 0.15 },
  { id: 5,  x:  100,y: -30, r: -45, color: '#FFE600', size: 7,  delay: 0.12 },
  { id: 6,  x: -60, y: -100,r: 10,  color: '#00F5D4', size: 11, delay: 0.2  },
  { id: 7,  x:  60, y: -100,r: -10, color: '#FF6B6B', size: 8,  delay: 0.18 },
  { id: 8,  x: -120,y: -50, r: 20,  color: '#FFE600', size: 6,  delay: 0.22 },
  { id: 9,  x:  120,y: -50, r: -20, color: '#9B5DE5', size: 10, delay: 0.25 },
  { id: 10, x:   0, y: -110,r: 0,   color: '#FFE600', size: 14, delay: 0.03 },
  { id: 11, x: -90, y: -80, r: -35, color: '#00F5D4', size: 7,  delay: 0.17 },
  { id: 12, x:  90, y: -80, r: 35,  color: '#FF6B6B', size: 9,  delay: 0.14 },
];


function FacultyRevealSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed) {
          setRevealed(true);
          // Fire confetti burst 400ms after curtains start
          setTimeout(() => setShowConfetti(true), 400);
          // Hide confetti after 2.5s
          setTimeout(() => setShowConfetti(false), 2800);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <section ref={sectionRef} className="py-12 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full">
      {/* ─── Section pre-title ─── */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1A1A] text-[#FFE600] font-black text-xs border border-[#FFE600]/40 shadow-sm uppercase tracking-widest">
          <span>👑</span> Faculty Spotlight
        </span>
      </div>

      {/* ─── Curtain Stage ─── */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#CDC7AA]/50 dark:border-white/10" style={{ minHeight: 340 }}>

        {/* ── BACKGROUND (always visible) ── */}
        <div className="absolute inset-0 bg-[#1A1A1A]" />

        {/* Deep gold ambient glow behind the photo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-80 h-80 rounded-full blur-3xl transition-opacity duration-[1200ms]"
            style={{
              background: 'radial-gradient(circle, rgba(255,230,0,0.35) 0%, rgba(255,180,0,0.12) 50%, transparent 80%)',
              opacity: revealed ? 1 : 0,
            }}
          />
        </div>

        {/* ── LEFT CURTAIN PANEL ── */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 z-20 transition-transform duration-[900ms]"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.175, 1)',
            transform: revealed ? 'translateX(-102%)' : 'translateX(0)',
          }}
        >
          {/* Velvet texture */}
          <div
            className="w-full h-full relative"
            style={{
              background: 'linear-gradient(160deg, #8B0000 0%, #6B0000 30%, #9B1111 55%, #7A0000 80%, #5A0000 100%)',
            }}
          >
            {/* Fabric fold lines */}
            {[15, 30, 45, 60, 75].map((p) => (
              <div
                key={p}
                className="absolute inset-y-0 opacity-30"
                style={{
                  left: `${p}%`,
                  width: 3,
                  background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.8) 50%, rgba(0,0,0,0.6) 70%, transparent)',
                }}
              />
            ))}
            {/* Top gold fringe */}
            <div className="absolute top-0 left-0 right-0 h-6 flex items-end justify-center overflow-hidden">
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 mx-0.5 rounded-b-full"
                  style={{ height: 10 + (i % 3) * 4, background: 'linear-gradient(to bottom, #FFE600, #B8960C)' }}
                />
              ))}
            </div>
            {/* Right-edge highlight (simulates thickness) */}
            <div className="absolute right-0 inset-y-0 w-4 bg-gradient-to-l from-black/40 to-transparent" />
          </div>
        </div>

        {/* ── RIGHT CURTAIN PANEL ── */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 z-20 transition-transform duration-[900ms]"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.175, 1)',
            transform: revealed ? 'translateX(102%)' : 'translateX(0)',
          }}
        >
          <div
            className="w-full h-full relative"
            style={{
              background: 'linear-gradient(200deg, #5A0000 0%, #7A0000 25%, #9B1111 50%, #6B0000 75%, #8B0000 100%)',
            }}
          >
            {[15, 30, 45, 60, 75].map((p) => (
              <div
                key={p}
                className="absolute inset-y-0 opacity-30"
                style={{
                  left: `${p}%`,
                  width: 3,
                  background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.8) 50%, rgba(0,0,0,0.6) 70%, transparent)',
                }}
              />
            ))}
            <div className="absolute top-0 left-0 right-0 h-6 flex items-end justify-center overflow-hidden">
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 mx-0.5 rounded-b-full"
                  style={{ height: 10 + (i % 3) * 4, background: 'linear-gradient(to bottom, #FFE600, #B8960C)' }}
                />
              ))}
            </div>
            <div className="absolute left-0 inset-y-0 w-4 bg-gradient-to-r from-black/40 to-transparent" />
          </div>
        </div>

        {/* ── SPOTLIGHT RAY (sweeps across) ── */}
        <div
          className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
          style={{ opacity: revealed ? 1 : 0, transition: 'opacity 600ms ease 700ms' }}
        >
          <div
            className="absolute"
            style={{
              top: '-20%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 260,
              height: '140%',
              background: 'conic-gradient(from 170deg at 50% 0%, transparent 10deg, rgba(255,230,0,0.18) 20deg, rgba(255,200,0,0.10) 30deg, transparent 40deg)',
              animation: revealed ? 'spotlightSweep 2s ease-out forwards' : 'none',
            }}
          />
        </div>

        {/* ── CONFETTI PARTICLES ── */}
        {showConfetti && (
          <div className="absolute z-30 pointer-events-none" style={{ top: '50%', left: '22%' }}>
            {CONFETTI.map((c) => (
              <div
                key={c.id}
                style={{
                  position: 'absolute',
                  width: c.size,
                  height: c.size,
                  borderRadius: c.id % 3 === 0 ? '50%' : c.id % 3 === 1 ? '2px' : '50% 0 50% 0',
                  background: c.color,
                  transform: 'translate(-50%, -50%)',
                  animationDelay: `${c.delay}s`,
                  animation: `confettiBurst 1.2s cubic-bezier(0.22,1,0.36,1) ${c.delay}s both`,
                  '--tx': `${c.x}px`,
                  '--ty': `${c.y}px`,
                  '--rot': `${c.r}deg`,
                } as React.CSSProperties}
              />
            ))}
          </div>
        )}

        {/* ── REVEALED CONTENT ── */}
        <div
          className="relative z-10 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 transition-all duration-700"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translateY(0)' : 'translateY(16px)',
            transitionDelay: '700ms',
          }}
        >
          {/* ── Photo + Crown ── */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 text-center sm:text-left flex-1">
            <div className="relative shrink-0">
              {/* Spinning golden star ring */}
              <div
                className="absolute -inset-4 rounded-3xl border-2 border-dashed border-[#FFE600]/50 pointer-events-none"
                style={{
                  animation: revealed ? 'slowSpin 12s linear infinite' : 'none',
                }}
              />
              {/* Outer glow pulse */}
              <div
                className="absolute -inset-3 rounded-3xl blur-lg pointer-events-none"
                style={{
                  background: 'rgba(255,230,0,0.25)',
                  animation: revealed ? 'glowPulse 2.5s ease-in-out infinite' : 'none',
                }}
              />

              {/* Crown Badge — springs in */}
              <div
                className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 bg-[#1A1A1A] text-[#FFE600] px-3 py-1.5 rounded-full border border-[#FFE600]/50 shadow-lg flex items-center gap-1.5 text-xs font-black whitespace-nowrap"
                style={{
                  animation: revealed ? 'springBounceDown 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1s both' : 'none',
                  opacity: 0,
                }}
              >
                <span className="text-base">👑</span>
                <span className="uppercase tracking-wider">Project Guide</span>
                <Sparkles className="h-3.5 w-3.5" />
              </div>

              {/* Photo */}
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl p-2 shadow-[0_0_40px_rgba(255,230,0,0.5)]" style={{ background: 'linear-gradient(135deg, #FFE600, #FAF3DF 45%, #00F5D4 100%)' }}>
                <div className="w-full h-full rounded-2xl overflow-hidden bg-[#FAF3DF] dark:bg-[#12151E]">
                  <img
                    src="/guide-rincy.png"
                    alt="Faculty Mrs. Rincy - Project Guide"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFE600]/25 border border-[#FFE600]/40 rounded-full text-xs font-black text-[#6A5F00] uppercase tracking-wider">
                <Award className="h-3.5 w-3.5" /> Faculty Mentorship
              </div>
              <h3 className="font-heading text-3xl sm:text-4xl font-black text-white leading-tight">
                Faculty Mrs. Rincy
              </h3>
              <p className="text-sm font-bold text-[#FFE600]">
                Assistant Professor &amp; Project Guide
              </p>
              <p className="text-xs text-white/60 font-semibold flex items-center gap-1.5 justify-center sm:justify-start">
                <School className="h-4 w-4 text-[#00F5D4]" />
                Department of CSE • MGM College of Engineering, Valanchery
              </p>
              <p className="text-sm text-white/75 leading-relaxed max-w-xl font-medium pt-1">
                Under the continuous mentorship and academic guidance of{' '}
                <strong className="text-[#FFE600]">Mrs. Rincy</strong>, Placement Pal was
                conceptualized, architected, and validated to address the real-world hiring
                hurdles of engineering students.
              </p>

              {/* Star Rating */}
              <div className="flex items-center gap-1.5 pt-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#FFE600] text-[#FFE600]"
                    style={{
                      animation: revealed ? `starPop 0.4s cubic-bezier(0.34,1.56,0.64,1) ${1.2 + i * 0.08}s both` : 'none',
                      opacity: 0,
                    }}
                  />
                ))}
                <span className="text-xs font-black text-[#FFE600] ml-1">Exceptional Mentor</span>
              </div>
            </div>
          </div>

          {/* Right Badge */}
          <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-[#FFE600]/30 shadow-xl flex flex-col items-center text-center shrink-0 min-w-[200px] gap-2">
            <div className="w-14 h-14 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shadow-lg mb-1">
              <GraduationCap className="h-7 w-7" />
            </div>
            <p className="font-heading font-black text-white text-sm">KTU Capstone Approved</p>
            <span className="text-[11px] font-bold text-[#006B5B] bg-[#00F5D4]/40 px-3 py-0.5 rounded-full">
              Batch 2026
            </span>
            <p className="text-[10px] text-white/50 font-semibold">MGM College of Engineering Valanchery</p>
          </div>
        </div>
      </div>

      {/* ── Keyframe styles injected via style tag ── */}
      <style>{`
        @keyframes confettiBurst {
          0%   { transform: translate(-50%, -50%) rotate(0deg) scale(1); opacity: 1; }
          60%  { opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) rotate(var(--rot)) scale(0.4); opacity: 0; }
        }
        @keyframes spotlightSweep {
          0%   { transform: translateX(-50%) rotate(-15deg); opacity: 0; }
          20%  { opacity: 1; }
          60%  { transform: translateX(-50%) rotate(15deg); opacity: 0.9; }
          100% { transform: translateX(-50%) rotate(0deg); opacity: 0.6; }
        }
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 1;   transform: scale(1.08); }
        }
        @keyframes springBounceDown {
          0%   { opacity: 0; transform: translateX(-50%) translateY(-20px) scale(0.5); }
          100% { opacity: 1; transform: translateX(-50%) translateY(0)    scale(1);   }
        }
        @keyframes starPop {
          0%   { opacity: 0; transform: scale(0) rotate(-30deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
      `}</style>
    </section>
  );
}

export default function AboutPage() {

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FFF9E9] dark:bg-[#0B0D12] text-[#1E1C10] dark:text-[#F5F0E1] selection:bg-[#FFE600] selection:text-[#1A1A1A]">
      <PublicNavbar />

      <main className="flex-1">
        {/* ══════════════ 1. ABOUT HERO SECTION ══════════════ */}
        <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full overflow-hidden">
          {/* Ambient Glow Orbs */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#FFE600]/20 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute top-48 right-0 w-[400px] h-[400px] bg-[#00F5D4]/15 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
            {/* Eyebrow Chip */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-white dark:bg-[#141822] text-[#1E1C10] dark:text-[#F5F0E1] border border-[#CDC7AA]/50 dark:border-white/10 shadow-sm transition-transform hover:scale-105">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFE600] animate-ping" />
              <GraduationCap className="h-4 w-4 text-[#6A5F00] dark:text-[#FFE600]" />
              <span className="uppercase tracking-wider font-extrabold text-[#1A1A1A]">
                KTU S8 B.Tech CSE Capstone Project
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight leading-[1.1]">
              The Passionate Minds Behind{' '}
              <span className="px-3 py-1 bg-[#FFE600] text-[#1A1A1A] rounded-2xl shadow-sm inline-block transform -rotate-1 hover:rotate-0 transition-transform">
                Placement Pal
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#4B4731] dark:text-[#C4BDA8] font-medium leading-relaxed max-w-2xl">
              Conceived and engineered by four final-year Computer Science students under expert faculty guidance at <strong className="text-[#1E1C10] dark:text-[#F5F0E1]">MGM College of Engineering, Valanchery</strong>. Built to transform campus placement preparation into a joyful, data-driven journey.
            </p>

            {/* Quick Metrics Ribbon */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <span className="px-4 py-2 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/40 dark:border-white/10 shadow-xs font-bold text-xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00F5D4]" />
                4 Student Engineers
              </span>
              <span className="px-4 py-2 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/40 dark:border-white/10 shadow-xs font-bold text-xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFE600]" />
                1 Dedicated Faculty Guide
              </span>
              <span className="px-4 py-2 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/40 dark:border-white/10 shadow-xs font-bold text-xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF6B6B]" />
                100% Student-Centric
              </span>
            </div>
          </div>
        </section>

        {/* ══════════════ 2. COFFEE-THEMED MINIMAL MISSION STAGE ══════════════ */}
        <MissionCoffeeStage />

        {/* ══════════════ 3. 3D FLIP & INSPECT HANGING TEAM BADGES ══════════════ */}
        <TeamBadges3D />

        {/* ══════════════ 4. FACULTY GUIDE SPOTLIGHT — CURTAIN REVEAL ══════════════ */}
        <FacultyRevealSection />

        {/* ══════════════ 4b. HORIZONTAL SCROLL PROJECT TIMELINE ══════════════ */}
        <HorizontalProjectTimeline />

        {/* ══════════════ 5. COFFEE-THEMED SYSTEM ARCHITECTURE STAGE ══════════════ */}
        <ArchitectureCoffeeStage />

        {/* ══════════════ 6. INVITATION CTA ══════════════ */}
        <section className="py-14 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full">
          <div className="bg-[#1A1A1A] text-white rounded-3xl p-8 sm:p-12 shadow-xl border-2 border-[#FFE600]/40 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="flex items-center gap-4 relative z-10 text-center sm:text-left">
              <div className="w-14 h-14 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shrink-0 shadow-md">
                <SmartToy className="h-8 w-8 text-[#1A1A1A]" />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-black text-white">
                  Experience Placement Pal Live
                </h3>
                <p className="text-xs sm:text-sm text-[#CDC7AA] font-medium mt-0.5">
                  Try the interactive dashboard, upload your resume, or practice interview questions.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3 shrink-0">
              <Link
                to="/register"
                className="px-6 py-3 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-xs shadow-md transition-transform active:scale-95 flex items-center gap-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-4 w-4 text-[#1A1A1A]" />
              </Link>
              <Link
                to="/features"
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/10"
              >
                Explore Features
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
