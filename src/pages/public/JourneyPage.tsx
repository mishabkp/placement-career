import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PublicNavbar } from '../../components/layouts/PublicNavbar';
import {
  GraduationCapCanvas,
  type CapTargetState,
} from '../../components/sections/GraduationCapCanvas';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS = [
  { text: 'GRADUATION', italic: false },
  { text: 'IS', italic: false },
  { text: 'NOT', italic: false },
  { text: 'an', italic: true },
  { text: 'ENDING.', italic: false },
  { text: 'IT', italic: false },
  { text: 'IS', italic: false },
  { text: 'YOUR', italic: false },
  { text: 'first', italic: true },
  { text: 'MOVE.', italic: false },
];

const CHAPTERS = [
  {
    num: '01',
    hour: 'STEP 01',
    title: 'FIRST',
    italic: 'impression.',
    sub: 'ATS Resume Auditor',
    note: 'Quantified bullets that pass Tier-1 recruiter filters.',
    to: '/resume',
  },
  {
    num: '02',
    hour: 'STEP 02',
    title: 'DAILY',
    italic: 'momentum.',
    sub: '480+ DSA Challenges',
    note: 'Consistent coding streaks across Trees, Graphs, and DP.',
    to: '/coding',
  },
  {
    num: '03',
    hour: 'STEP 03',
    title: 'CLEAR',
    italic: 'direction.',
    sub: 'Skill Gap Radar',
    note: 'Benchmark your stack directly against Day-1 company rubrics.',
    to: '/skill-gap',
  },
  {
    num: '04',
    hour: 'STEP 04',
    title: 'FINAL',
    italic: 'round.',
    sub: 'AI Mock Panel',
    note: 'Live technical & HR feedback until you walk in ready.',
    to: '/interview',
  },
];

const PLAYBOOK_TABS = [
  {
    id: 'resume',
    label: 'RESUME AI',
    count: '04',
    items: [
      { name: 'ATS Keyword Audit', desc: 'JD alignment & impact score', stat: '94% MATCH' },
      { name: 'Metric Rewriter', desc: 'Turns duties into numbers', stat: 'AI EDIT' },
      { name: 'Format Linter', desc: 'Recruiter-safe layout check', stat: '1-PAGE' },
      { name: 'Role Tailor', desc: 'SDE, Data & Cloud presets', stat: '4 TRACKS' },
    ],
  },
  {
    id: 'coding',
    label: 'DSA & CODE',
    count: '04',
    items: [
      { name: 'Campus Question Bank', desc: 'Curated arrays to graphs', stat: '480+ Qs' },
      { name: 'Live Code Runner', desc: 'Instant test case feedback', stat: 'MULTI-LANG' },
      { name: 'Pal-Bot Hints', desc: 'Nudges without spoilers', stat: '24/7 AI' },
      { name: 'Daily Streak Engine', desc: 'Build interview stamina', stat: 'STREAKS' },
    ],
  },
  {
    id: 'interview',
    label: 'INTERVIEWS',
    count: '04',
    items: [
      { name: 'Voice Tech Mocks', desc: 'Real-time speech clarity', stat: 'VOICE AI' },
      { name: 'System Design', desc: 'Trade-offs & architecture', stat: 'L4/SDE-1' },
      { name: 'STAR Behavioral', desc: 'Structured HR storytelling', stat: 'HR READY' },
      { name: 'Skill Benchmark', desc: 'Role readiness radar', stat: 'LIVE GAP' },
    ],
  },
];

const MARQUEE_ITEMS = [
  { label: 'RESUME AI', italic: false },
  { label: 'daily streaks', italic: true },
  { label: 'MOCK PANELS', italic: false },
  { label: 'skill radar', italic: true },
  { label: 'CAMPUS OFFERS', italic: false },
  { label: 'day one', italic: true },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

/** Magnetic hover wrapper matching KVART [data-magnetic] controls */
function MagneticControl({
  children,
  className = '',
  strength = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: 'power3.out' });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.45)' });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export default function JourneyPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLElement>(null);
  const chaptersRef = useRef<HTMLElement>(null);
  const chaptersTrackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const playbookRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLElement>(null);
  const connectRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  const targetStateRef = useRef<CapTargetState>({
    vx: 0,
    vy: 1.5,
    z: 0,
    rx: 0.6,
    ry: -0.5,
    rz: -0.25,
    scale: 1.12,
    opacity: 0,
    pedestal: 0,
  });
  const scrollVelocityRef = useRef(0);
  const impulseRef = useRef(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    // ── 1. Lenis Inertial Smooth Scroll ──
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    const onLenisScroll = () => {
      ScrollTrigger.update();
      scrollVelocityRef.current = lenis.velocity;
    };
    lenis.on('scroll', onLenisScroll);

    const introOffset = { vy: 1.55, rz: -0.28, opacity: 0 };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Hero Entrance Drop + Bounce
      gsap.fromTo(
        introOffset,
        { vy: 1.55, rz: -0.28, opacity: 0 },
        {
          vy: 0,
          rz: 0,
          opacity: 1,
          duration: 1.45,
          ease: 'bounce.out',
          onStart: () => {
            impulseRef.current = 1.8;
          },
        }
      );

      gsap.from('[data-hero-reveal]', {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power4.out',
        delay: 0.15,
      });

      // Manifesto word-by-word opacity reveal
      gsap.fromTo(
        '[data-manifesto-word]',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.07,
          ease: 'none',
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: 'top 76%',
            end: 'bottom 52%',
            scrub: 0.7,
          },
        }
      );

      // Line reveals for Playbook & Connect
      gsap.utils.toArray<HTMLElement>('[data-reveal-up]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // ── Desktop Choreography Trackers ──
      mm.add('(min-width: 1024px)', () => {
        // Pinned 4-Chapter Horizontal Story + Scrubbed Full-Viewport Color Morphing
        const panels = gsap.utils.toArray<HTMLElement>('[data-chapter-panel]');
        const total = panels.length;

        const chaptersTl = gsap.timeline({
          scrollTrigger: {
            trigger: chaptersRef.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * 3.4}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(total - 1, Math.floor(self.progress * total));
              setActiveChapter(idx);
              if (progressLineRef.current) {
                progressLineRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        chaptersTl.to(
          chaptersTrackRef.current,
          { xPercent: (-100 * (total - 1)) / total, ease: 'none', duration: 1 },
          0
        );

        // Exact KVART-style atmospheric color morphing across chapters
        chaptersTl
          .to(
            chaptersRef.current,
            { backgroundColor: '#ebdcc5', color: '#2c1d16', duration: 0.33, ease: 'none' },
            0
          )
          .to(
            chaptersRef.current,
            { backgroundColor: '#8d462b', color: '#f5e7d4', duration: 0.33, ease: 'none' },
            0.33
          )
          .to(
            chaptersRef.current,
            { backgroundColor: '#14151c', color: '#ebdcc5', duration: 0.34, ease: 'none' },
            0.66
          );

        // Pure ScrollTrigger Progress Trackers for Deterministic 3D Cap Pose
        const stHeroToManifesto = ScrollTrigger.create({
          trigger: manifestoRef.current,
          start: 'top bottom',
          end: 'center center',
        });

        const stMarquee = ScrollTrigger.create({
          trigger: marqueeRef.current,
          start: 'top bottom',
          end: 'bottom top',
        });

        const stEnterChapters = ScrollTrigger.create({
          trigger: chaptersRef.current,
          start: 'top bottom',
          end: 'top top',
        });

        const stChapters = chaptersTl.scrollTrigger!;

        const stPlaybook = ScrollTrigger.create({
          trigger: playbookRef.current,
          start: 'top bottom',
          end: 'center center',
        });

        const stStatement = ScrollTrigger.create({
          trigger: statementRef.current,
          start: 'top bottom',
          end: 'bottom top',
        });

        const stConnect = ScrollTrigger.create({
          trigger: connectRef.current,
          start: 'top 78%',
          end: 'center center',
        });

        const stFooter = ScrollTrigger.create({
          trigger: footerRef.current,
          start: 'top 85%',
          end: 'bottom bottom',
        });

        // Evaluate exact 3D pose every tick from live ScrollTrigger progresses
        const updateCapPose = () => {
          const pMan = smoothstep(stHeroToManifesto.progress);
          const pMarq = smoothstep(stMarquee.progress);
          const pEnterChap = smoothstep(stEnterChapters.progress);
          const pChap = clamp01(stChapters.progress);
          const pPlay = smoothstep(stPlaybook.progress);
          const pStmt = clamp01(stStatement.progress);
          const pConn = smoothstep(stConnect.progress);
          const pFoot = smoothstep(stFooter.progress);

          // Base Pose: Hero dead-center in front of giant wordmark
          let vx = 0;
          let vy = -0.04;
          let z = 0.25;
          let rx = 0.38;
          let ry = -0.22;
          let rz = -0.05;
          let scale = 1.18;
          let pedestal = 0;

          // 1. Hero -> Manifesto (glides right + pitches forward to show mortarboard diamond)
          if (pMan > 0) {
            vx = lerp(vx, 0.48, pMan);
            vy = lerp(vy, 0.04, pMan);
            z = lerp(z, 0, pMan);
            rx = lerp(rx, 0.72, pMan);
            ry = lerp(ry, 0.55, pMan);
            rz = lerp(rz, 0.12, pMan);
            scale = lerp(scale, 1.04, pMan);
          }

          // 2. Marquee pass-over (drifts smoothly toward center-right over ticker)
          if (pMarq > 0) {
            vx = lerp(vx, 0.12, pMarq);
            vy = lerp(vy, 0.0, pMarq);
            rx = lerp(rx, 0.42, pMarq);
            ry = lerp(ry, 0.95, pMarq);
            rz = lerp(rz, -0.04, pMarq);
          }

          // 3a. Entering Chapters (glides cleanly from Marquee to Left Column before pin engages)
          if (pEnterChap > 0) {
            vx = lerp(vx, -0.48, pEnterChap);
            vy = lerp(vy, 0.02, pEnterChap);
            z = lerp(z, 0.1, pEnterChap);
            rx = lerp(rx, 0.34, pEnterChap);
            ry = lerp(ry, 1.15, pEnterChap);
            rz = lerp(rz, 0.09, pEnterChap);
            scale = lerp(scale, 1.08, pEnterChap);
          }

          // 3b. Pinned Chapters: Completes Full 360° Smooth Orbit on the Left
          if (pChap > 0) {
            vx = -0.48;
            vy = 0.02;
            z = 0.1;
            rx = 0.34 + Math.sin(pChap * Math.PI * 2) * 0.18;
            ry = 1.15 + pChap * Math.PI * 2;
            rz = Math.cos(pChap * Math.PI * 2) * 0.09;
            scale = 1.08;
          }

          // 4. Playbook (#meni): Glides smoothly to Right Column beside menu rows
          if (pPlay > 0) {
            vx = lerp(vx, 0.48, pPlay);
            vy = lerp(vy, 0.04, pPlay);
            rx = lerp(rx, 0.56, pPlay);
            ry = lerp(ry, 1.15 + Math.PI * 2 + 0.65, pPlay);
            rz = lerp(rz, 0.08, pPlay);
            scale = lerp(scale, 1.02, pPlay);
          }

          // 5. Statement Pass-Through: Sweeps dramatically Right -> Left across difference text
          if (pStmt > 0) {
            const sweepIn = smoothstep(Math.min(1, pStmt * 5));
            const sweepX = lerp(0.84, -0.84, pStmt);
            vx = lerp(vx, sweepX, sweepIn);
            vy = lerp(vy, 0.0, sweepIn);
            rx = lerp(rx, 0.32, sweepIn);
            ry = lerp(ry, 1.15 + Math.PI * 2 + 0.65 + pStmt * 2.4, sweepIn);
            rz = lerp(rz, lerp(0.14, -0.14, pStmt), sweepIn);
            scale = lerp(scale, 1.18, sweepIn);
          }

          // 6. Connect (#svrati): Settles front-facing on Right Column
          if (pConn > 0) {
            vx = lerp(vx, 0.48, pConn);
            vy = lerp(vy, 0.0, pConn);
            rx = lerp(rx, 0.28, pConn);
            ry = lerp(ry, Math.PI * 4, pConn);
            rz = lerp(rz, 0, pConn);
            scale = lerp(scale, 1.0, pConn);
          }

          // 7. Footer Grand Finale: Centers above giant wordmark & lands on Pedestal Disc
          if (pFoot > 0) {
            vx = lerp(vx, 0, pFoot);
            vy = lerp(vy, 0.14, pFoot);
            z = lerp(z, 0.2, pFoot);
            rx = lerp(rx, 0.24, pFoot);
            ry = lerp(ry, Math.PI * 4 - 0.16, pFoot);
            rz = lerp(rz, 0, pFoot);
            scale = lerp(scale, 0.9, pFoot);
            pedestal = pFoot;
          }

          const target = targetStateRef.current;
          target.vx = vx;
          target.vy = vy + introOffset.vy;
          target.z = z;
          target.rx = rx;
          target.ry = ry;
          target.rz = rz + introOffset.rz;
          target.scale = scale;
          target.opacity = introOffset.opacity;
          target.pedestal = pedestal;
        };

        gsap.ticker.add(updateCapPose);
        return () => {
          gsap.ticker.remove(updateCapPose);
        };
      });

      // ── Mobile & Tablet Choreography ──
      mm.add('(max-width: 1023px)', () => {
        const stMobileScroll = ScrollTrigger.create({
          trigger: pageRef.current,
          start: 'top top',
          end: 'bottom bottom',
        });

        const updateMobileCapPose = () => {
          const p = clamp01(stMobileScroll.progress);
          const target = targetStateRef.current;
          target.vx = Math.sin(p * Math.PI * 3) * 0.26;
          target.vy = 0.18 + introOffset.vy - p * 0.08;
          target.z = 0;
          target.rx = 0.36 + Math.sin(p * Math.PI * 2) * 0.12;
          target.ry = -0.2 + p * Math.PI * 4;
          target.rz = introOffset.rz;
          target.scale = p < 0.12 ? 0.78 : lerp(0.78, 0.44, clamp01((p - 0.12) * 4));
          target.opacity = introOffset.opacity * (p < 0.12 ? 0.96 : 0.38);
          target.pedestal = p > 0.88 ? smoothstep((p - 0.88) / 0.12) : 0;
        };

        gsap.ticker.add(updateMobileCapPose);
        return () => {
          gsap.ticker.remove(updateMobileCapPose);
        };
      });
    }, pageRef);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCb);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, []);

  const currentTab = PLAYBOOK_TABS[activeTab];

  return (
    <div
      ref={pageRef}
      className="min-h-screen flex flex-col font-sans bg-[#221611] text-[#ebdcc5] selection:bg-[#d4a36a] selection:text-[#221611] overflow-x-clip relative"
    >
      {/* Subtle Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.035] film-grain"
      />

      <PublicNavbar />

      {/* Persistent 3D WebGL Black Graduation Cap Stage */}
      <GraduationCapCanvas
        targetStateRef={targetStateRef}
        scrollVelocityRef={scrollVelocityRef}
        impulseRef={impulseRef}
      />

      {/* ══════════════ HERO (KVART #TOP MIRROR) ══════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-[calc(100vh-72px)] flex flex-col justify-between px-4 sm:px-8 lg:px-14 py-6 sm:py-10 max-w-[1600px] mx-auto w-full z-10"
      >
        {/* Top Metadata Bar */}
        <div className="flex items-center justify-between border-b border-[#ebdcc5]/15 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ebdcc5]/70">
          <span>(JOURNEY)</span>
          <span className="hidden sm:inline text-[#d4a36a]">
            CAMPUS TO CAREER — EDITION 26
          </span>
          <span>44°N · DAY ONE</span>
        </div>

        {/* Giant Edge-to-Edge Wordmark Directly Behind Centered 3D Cap */}
        <div className="relative my-auto flex flex-col items-center justify-center py-12 select-none pointer-events-none">
          <div className="reveal-mask">
            <h1
              data-hero-reveal
              className="font-heading text-[16vw] sm:text-[15.5vw] lg:text-[14.2vw] font-black tracking-[-0.04em] leading-[0.86] text-[#ebdcc5] text-center uppercase"
            >
              GRADUATE
            </h1>
          </div>
        </div>

        {/* Bottom Corner Anchors */}
        <div className="flex items-end justify-between gap-4 border-t border-[#ebdcc5]/15 pt-5">
          <div className="reveal-mask">
            <p
              data-hero-reveal
              className="font-heading text-sm sm:text-lg font-bold uppercase tracking-wide text-[#ebdcc5] leading-snug"
            >
              THE CAP YOU{' '}
              <span className="font-editorial italic font-normal text-[#d4a36a] lowercase text-xl sm:text-2xl">
                earn.
              </span>
              <br />
              THE OFFER YOU{' '}
              <span className="font-editorial italic font-normal text-[#d4a36a] lowercase text-xl sm:text-2xl">
                own.
              </span>
            </p>
          </div>

          <a
            href="#manifesto"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#ebdcc5]/80 hover:text-[#d4a36a] transition-colors pb-1"
          >
            SCROLL ↓
          </a>

          <p className="hidden sm:block text-right font-mono text-[11px] uppercase tracking-[0.18em] text-[#ebdcc5]/70 leading-relaxed">
            YOUR NEXT CHAPTER
            <br />
            STARTS HERE
          </p>
        </div>
      </section>

      {/* ══════════════ (01) · MANIFESTO ══════════════ */}
      <section
        ref={manifestoRef}
        id="manifesto"
        className="relative py-32 sm:py-44 px-4 sm:px-8 lg:px-14 max-w-[1600px] mx-auto w-full z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-10 relative z-30">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#d4a36a] block">
              (01) · MANIFESTO
            </span>

            <h2 className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tight leading-[1.02] text-[#ebdcc5] flex flex-wrap gap-x-4 gap-y-2">
              {MANIFESTO_WORDS.map((word, idx) => (
                <span
                  key={idx}
                  data-manifesto-word
                  className={
                    word.italic
                      ? 'font-editorial italic font-normal text-[#d4a36a] lowercase'
                      : ''
                  }
                >
                  {word.text}
                </span>
              ))}
            </h2>

            <p className="font-editorial italic text-2xl sm:text-3xl text-[#ebdcc5]/75 max-w-xl leading-relaxed">
              Four deliberate habits—your resume, your code, your radar, your voice—turning campus
              years into career clarity.
            </p>
          </div>

          <div className="lg:col-span-5 min-h-[180px] lg:min-h-[320px]" />
        </div>
      </section>

      {/* ══════════════ MARQUEE TICKER ══════════════ */}
      <section
        ref={marqueeRef}
        className="relative py-10 border-y border-[#ebdcc5]/15 bg-[#1b110d] overflow-hidden z-10"
      >
        <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={i} className="flex items-center gap-10 shrink-0">
              <span
                className={
                  item.italic
                    ? 'font-editorial italic text-4xl sm:text-6xl text-[#d4a36a]'
                    : 'font-heading text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#ebdcc5]'
                }
              >
                {item.label}
              </span>
              <span className="text-[#b86e4b] text-xl">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ (02) · PINNED HORIZONTAL CHAPTERS (COLOR MORPHING + 360° CAP) ══════════════ */}
      <section
        ref={chaptersRef}
        id="chapters"
        className="relative min-h-screen overflow-hidden bg-[#2c1d16] text-[#ebdcc5] z-10"
      >
        {/* Top Pinned Bar */}
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 pt-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]">
          <span>(02) — FOUR CHAPTERS</span>
          <span className="hidden sm:inline opacity-70">KEEP SCROLLING →</span>
        </div>

        {/* Horizontal Panels */}
        <div
          ref={chaptersTrackRef}
          className="flex w-[400%] min-h-[calc(100vh-140px)] items-center"
        >
          {CHAPTERS.map((ch) => (
            <div
              key={ch.num}
              data-chapter-panel
              className="w-screen shrink-0 px-4 sm:px-8 lg:px-14 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-10"
            >
              {/* Left Stage for 360° Rotating 3D Cap + Giant Outlined Numeral */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <span className="font-heading text-[10rem] sm:text-[14rem] lg:text-[18rem] font-black leading-none outline-numeral select-none">
                  {ch.num}
                </span>
              </div>

              {/* Right Editorial Narrative (Minimal Copy) */}
              <div className="lg:col-span-7 relative z-30 space-y-5 max-w-xl">
                <span className="font-mono text-xs uppercase tracking-[0.24em] opacity-70 block">
                  {ch.hour}
                </span>

                <h3 className="font-heading text-5xl sm:text-7xl lg:text-[5.25rem] font-black leading-[0.95] tracking-tight text-current">
                  {ch.title}{' '}
                  <span className="font-editorial italic font-normal lowercase opacity-90">
                    {ch.italic}
                  </span>
                </h3>

                <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-80 pt-2">
                  {ch.sub}
                </p>

                <p className="font-editorial italic text-xl sm:text-2xl opacity-85 leading-relaxed">
                  {ch.note}
                </p>

                <div className="pt-4">
                  <MagneticControl>
                    <Link
                      to={ch.to}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-current/35 hover:border-current font-mono text-xs uppercase tracking-[0.18em] transition-colors"
                    >
                      <span>Open Module</span>
                      <span>↗</span>
                    </Link>
                  </MagneticControl>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Scrubbed Progress Line */}
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 pb-8">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] mb-2.5">
            {CHAPTERS.map((ch, idx) => (
              <span
                key={ch.num}
                className={activeChapter === idx ? 'opacity-100 font-bold' : 'opacity-35'}
              >
                {ch.num}
              </span>
            ))}
          </div>
          <div className="w-full h-[2px] bg-current/20 overflow-hidden">
            <div
              ref={progressLineRef}
              className="h-full bg-current origin-left scale-x-0"
            />
          </div>
        </div>
      </section>

      {/* ══════════════ (03) · THE PLAYBOOK (KVART #MENI MENU STYLE) ══════════════ */}
      <section
        ref={playbookRef}
        id="playbook"
        className="relative py-28 sm:py-36 px-4 sm:px-8 lg:px-14 max-w-[1600px] mx-auto w-full z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column Interactive Tabbed Playbook */}
          <div className="lg:col-span-7 space-y-10 relative z-30">
            <div data-reveal-up className="space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#d4a36a] block">
                (03) · THE PLAYBOOK
              </span>
              <h2 className="font-heading text-4xl sm:text-6xl font-black tracking-tight text-[#ebdcc5] leading-[0.98]">
                WHAT&apos;S{' '}
                <span className="font-editorial italic font-normal text-[#d4a36a] lowercase">
                  inside
                </span>{' '}
                TODAY?
              </h2>
            </div>

            {/* Pill Tabs */}
            <div className="flex flex-wrap gap-2.5">
              {PLAYBOOK_TABS.map((tab, i) => {
                const active = activeTab === i;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(i)}
                    className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.16em] border transition-all ${
                      active
                        ? 'bg-[#ebdcc5] text-[#221611] border-[#ebdcc5] font-bold'
                        : 'bg-transparent text-[#ebdcc5]/75 border-[#ebdcc5]/25 hover:border-[#ebdcc5]/60'
                    }`}
                  >
                    {tab.label} {tab.count}
                  </button>
                );
              })}
            </div>

            {/* Dotted Leader Menu Rows */}
            <div className="divide-y divide-[#ebdcc5]/12 border-y border-[#ebdcc5]/12">
              {currentTab.items.map((item) => (
                <div
                  key={item.name}
                  className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                    <span className="font-heading text-lg sm:text-xl font-bold uppercase tracking-tight text-[#ebdcc5]">
                      {item.name}
                    </span>
                    <span className="font-editorial italic text-base sm:text-lg text-[#ebdcc5]/65">
                      {item.desc}
                    </span>
                  </div>
                  <div className="hidden md:block flex-1 mx-4 border-b border-dotted border-[#ebdcc5]/20" />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#d4a36a] shrink-0">
                    {item.stat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Cap Resting Space + Rotating Circular Stamp */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[460px] flex items-end justify-end">
            <div className="hidden sm:flex items-center justify-center w-28 h-28 relative">
              <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
                <defs>
                  <path
                    id="kvartStamp"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className="fill-[#ebdcc5]/70 font-mono text-[8.5px] uppercase tracking-[0.24em]">
                  <textPath href="#kvartStamp">
                    EVERY MORNING · ONE STEP CLOSER · 2026 ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute font-editorial italic text-base text-[#d4a36a]">
                26
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ (04) · DIFFERENCE SWEEP (KVART #ZAJEDNICA) ══════════════ */}
      <section
        ref={statementRef}
        className="relative py-40 sm:py-56 px-4 sm:px-8 text-center overflow-hidden border-y border-[#ebdcc5]/12 bg-[#221611]"
      >
        <div className="max-w-6xl mx-auto space-y-6 relative z-30 mix-blend-difference text-white">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] opacity-80 block">
            (04) · BELONGING
          </span>
          <h2 className="font-heading text-5xl sm:text-7xl lg:text-[7.5rem] font-black tracking-tight leading-[0.9] text-white uppercase">
            EVERY OFFER{' '}
            <span className="font-editorial italic font-normal lowercase">starts</span>{' '}
            HERE.
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl opacity-85 max-w-xl mx-auto text-white">
            Built for final-year students turning quiet preparation into Day-1 offers.
          </p>
        </div>
      </section>

      {/* ══════════════ (05) · MAKE YOUR MOVE (KVART #SVRATI) ══════════════ */}
      <section
        ref={connectRef}
        className="relative py-28 sm:py-36 px-4 sm:px-8 lg:px-14 max-w-[1600px] mx-auto w-full z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-14 relative z-30">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#d4a36a] block">
              (05) · NEXT STEP
            </span>

            <div data-reveal-up className="flex flex-wrap items-center gap-6">
              <h2 className="font-heading text-5xl sm:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[0.92] text-[#ebdcc5]">
                MAKE YOUR{' '}
                <span className="font-editorial italic font-normal text-[#d4a36a] lowercase">
                  move.
                </span>
              </h2>

              {/* Terracotta Circular Magnetic CTA (KVART signature) */}
              <MagneticControl strength={0.35}>
                <Link
                  to="/register"
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#b86e4b] hover:bg-[#c97b56] text-[#fff6ea] flex flex-col items-center justify-center text-center font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-2xl transition-colors"
                >
                  <span>START</span>
                  <span>NOW ↗</span>
                </Link>
              </MagneticControl>
            </div>

            {/* 3-Column Minimal Metadata Grid */}
            <div
              data-reveal-up
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#ebdcc5]/15 font-mono text-xs"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#ebdcc5]/50 block">
                  PLATFORM
                </span>
                <Link to="/register" className="text-[#ebdcc5] hover:text-[#d4a36a] block">
                  Create Free Account ↗
                </Link>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#ebdcc5]/50 block">
                  CORE ENGINE
                </span>
                <Link to="/resume" className="text-[#ebdcc5] hover:text-[#d4a36a] block">
                  Resume &amp; Interview AI ↗
                </Link>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#ebdcc5]/50 block">
                  NAVIGATION
                </span>
                <Link to="/about" className="text-[#ebdcc5] hover:text-[#d4a36a] block">
                  About Placement Pal ↗
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[180px] lg:min-h-[300px]" />
        </div>
      </section>

      {/* ══════════════ GRAND FINALE FOOTER (PEDESTAL + GIANT WORDMARK) ══════════════ */}
      <footer
        ref={footerRef}
        className="relative pt-16 pb-8 px-4 sm:px-8 lg:px-14 max-w-[1600px] mx-auto w-full border-t border-[#ebdcc5]/15 z-10 flex flex-col justify-between min-h-[78vh]"
      >
        <div className="flex flex-col sm:flex-row items-start justify-between gap-8">
          <h3 className="font-heading text-2xl sm:text-4xl font-black tracking-tight text-[#ebdcc5]">
            SEE YOU ON{' '}
            <span className="font-editorial italic font-normal text-[#d4a36a] lowercase">
              day one.
            </span>
          </h3>

          <div className="flex flex-col sm:items-end gap-2 font-mono text-xs uppercase tracking-[0.2em]">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[#ebdcc5]/80 hover:text-[#d4a36a] transition-colors"
            >
              BACK TO TOP ↑
            </button>
            <Link to="/" className="text-[#ebdcc5]/80 hover:text-[#d4a36a] transition-colors">
              HOME ↗
            </Link>
            <Link to="/about" className="text-[#ebdcc5]/80 hover:text-[#d4a36a] transition-colors">
              ABOUT ↗
            </Link>
          </div>
        </div>

        {/* Center Spacer where 3D Graduation Cap Lands on Pedestal Disc */}
        <div className="h-44 sm:h-56" />

        {/* Giant Edge-to-Edge Footer Wordmark */}
        <div className="space-y-4">
          <div className="font-heading text-[13vw] sm:text-[12vw] font-black tracking-[-0.04em] leading-[0.82] text-[#ebdcc5] text-center uppercase select-none">
            PLACEMENT
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#ebdcc5]/15 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ebdcc5]/55">
            <span>© 2026 PLACEMENT PAL</span>
            <span>CAMPUS TO CAREER</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
