import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export interface TimelinePhase {
  phase: string;
  title: string;
  period: string;
  desc: string;
  icon: string;
  color: string;
  glow: string;
  tags: string[];
}

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    phase: '01',
    title: 'Ideation',
    period: 'Aug 2024',
    desc: 'Identified the critical gap in campus placement prep across branches. Brainstormed the Placement Pal concept with faculty guidance.',
    icon: '💡',
    color: '#FFE600',
    glow: 'rgba(255,230,0,0.45)',
    tags: ['Problem Discovery', 'Concept Mapping'],
  },
  {
    phase: '02',
    title: 'Research',
    period: 'Sep 2024',
    desc: 'Analyzed 50+ student failure patterns in placements. Studied ATS filters, core + IT interview rubrics, and DSA pipelines.',
    icon: '🔬',
    color: '#00F5D4',
    glow: 'rgba(0,245,212,0.45)',
    tags: ['User Research', 'Rubric Study'],
  },
  {
    phase: '03',
    title: 'Design',
    period: 'Oct–Nov 2024',
    desc: 'Created 80+ Figma wireframes and established a vibrant, playful design system with cohesive Stitch & 3D interfaces.',
    icon: '🎨',
    color: '#FF6B6B',
    glow: 'rgba(255,107,107,0.45)',
    tags: ['UI/UX Design', 'Design System'],
  },
  {
    phase: '04',
    title: 'Development',
    period: 'Dec 2024–Feb 2025',
    desc: 'Built 14 intelligent modules in React + TypeScript + FastAPI. Integrated Gemini AI for resume parsing, mocks, and skill radars.',
    icon: '⚙️',
    color: '#9B5DE5',
    glow: 'rgba(155,93,229,0.45)',
    tags: ['React + FastAPI', 'Gemini AI'],
  },
  {
    phase: '05',
    title: 'Testing',
    period: 'Mar 2025',
    desc: 'Conducted UAT with 30+ engineering students across departments. Refined AI feedback accuracy and interactive animations.',
    icon: '🧪',
    color: '#FFE600',
    glow: 'rgba(255,230,0,0.45)',
    tags: ['UAT Testing', 'Performance'],
  },
  {
    phase: '06',
    title: 'Launch',
    period: 'Apr 2025',
    desc: 'KTU S8 capstone launch. Placement Pal deployed with 3D Career Aviator, interactive modules, and full mobile responsiveness.',
    icon: '🚀',
    color: '#00F5D4',
    glow: 'rgba(0,245,212,0.45)',
    tags: ['KTU Capstone', 'Live Deployment'],
  },
];

const PROJECT_METRICS = [
  { val: '8', unit: 'Months', label: 'Development', color: '#6A5F00', darkColor: '#FFE600', bg: 'bg-[#FFE600]/15' },
  { val: '14', unit: 'Modules', label: 'AI Features Built', color: '#006B5B', darkColor: '#00F5D4', bg: 'bg-[#00F5D4]/15' },
  { val: '30+', unit: 'Students', label: 'Beta Testers', color: '#BA1A1A', darkColor: '#FF8A8A', bg: 'bg-[#FF6B6B]/15' },
  { val: '100%', unit: 'KTU', label: 'Capstone Approved', color: '#6B21A8', darkColor: '#C084FC', bg: 'bg-[#9B5DE5]/15' },
];

export function HorizontalProjectTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const maxTranslateRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);

  const activePhaseIdx = Math.min(
    TIMELINE_PHASES.length - 1,
    Math.round(progress * (TIMELINE_PHASES.length - 1))
  );

  // Measure horizontal track overflow & map vertical scroll to horizontal glide on lg+
  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      maxTranslateRef.current = Math.max(
        0,
        trackRef.current.scrollWidth - viewportRef.current.clientWidth
      );
    };

    const handleScroll = () => {
      const container = sectionRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const totalScrollable = container.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      targetProgressRef.current = Math.max(0, Math.min(1, scrolled / totalScrollable));
    };

    measure();
    handleScroll();

    window.addEventListener('resize', measure);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    let rafId = 0;
    const animate = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0005) {
        currentProgressRef.current += diff * 0.14;
      } else {
        currentProgressRef.current = targetProgressRef.current;
      }

      const p = currentProgressRef.current;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-p * maxTranslateRef.current}px, 0, 0)`;
      }
      setProgress(p);

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToPhaseDesktop = useCallback((idx: number) => {
    const container = sectionRef.current;
    if (!container) return;
    const totalScrollable = container.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const ratio = idx / (TIMELINE_PHASES.length - 1);
    window.scrollTo({
      top: containerTop + ratio * totalScrollable,
      behavior: 'smooth',
    });
  }, []);

  const scrollToPhaseMobile = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(TIMELINE_PHASES.length - 1, idx));
    setMobileIdx(clamped);
    const el = mobileTrackRef.current;
    if (!el) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, []);

  return (
    <div className="w-full">
      {/* ══════════════ DESKTOP PINNED HORIZONTAL SCROLL TUNNEL (lg+) ══════════════ */}
      <section
        ref={sectionRef}
        className="hidden lg:block relative w-full"
        style={{ height: '270vh' }}
      >
        <div className="sticky top-[74px] h-[calc(100vh-84px)] w-full overflow-hidden flex flex-col justify-between py-6 px-8 xl:px-14 max-w-[1680px] mx-auto">
          {/* Parallax Giant Watermark Word */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-heading font-black uppercase tracking-[0.14em] text-[#1E1C10]/[0.035] dark:text-white/[0.03] leading-none"
            style={{
              fontSize: 'clamp(6rem, 15vw, 13rem)',
              transform: `translate3d(${(0.5 - progress) * 140}px, -50%, 0)`,
            }}
          >
            JOURNEY
          </div>

          {/* Top Header + Interactive Phase Jump Bar */}
          <div className="relative z-10 flex flex-col items-center text-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#1A1A1A] text-[#FFE600] font-black text-[11px] border border-[#FFE600]/40 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Project Journey · Horizontal Track</span>
            </span>

            <h2 className="font-heading text-3xl xl:text-4xl font-black text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight">
              From Idea to Impact — Our Development Timeline
            </h2>

            {/* Interactive Phase Step Pills + Prev/Next */}
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
                onClick={() => scrollToPhaseDesktop(Math.max(0, activePhaseIdx - 1))}
                aria-label="Previous phase"
                className="w-8 h-8 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/15 flex items-center justify-center text-[#1E1C10] dark:text-[#FFE600] hover:scale-105 transition-transform cursor-pointer shadow-xs"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/85 dark:bg-[#141822]/90 backdrop-blur-md border border-[#CDC7AA]/50 dark:border-white/15 shadow-xs">
                {TIMELINE_PHASES.map((p, idx) => {
                  const isActive = idx === activePhaseIdx;
                  const isPast = idx < activePhaseIdx;
                  return (
                    <button
                      key={p.phase}
                      type="button"
                      onClick={() => scrollToPhaseDesktop(idx)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1E1C10] dark:bg-[#FFE600] text-[#FFE600] dark:text-[#1A1A1A] shadow-sm'
                          : isPast
                          ? 'text-[#006B5B] dark:text-[#00F5D4] hover:bg-black/5 dark:hover:bg-white/10'
                          : 'text-[#7C775F] dark:text-[#8F8875] hover:text-[#1E1C10] dark:hover:text-white'
                      }`}
                    >
                      {p.phase} · {p.title}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  scrollToPhaseDesktop(Math.min(TIMELINE_PHASES.length - 1, activePhaseIdx + 1))
                }
                aria-label="Next phase"
                className="w-8 h-8 rounded-full bg-white dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/15 flex items-center justify-center text-[#1E1C10] dark:text-[#FFE600] hover:scale-105 transition-transform cursor-pointer shadow-xs"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Moving Track Viewport */}
          <div ref={viewportRef} className="relative z-10 w-full overflow-hidden my-auto py-4">
            <div
              ref={trackRef}
              className="relative inline-flex items-stretch gap-7 px-8 will-change-transform"
            >
              {/* Glowing Horizontal Progress Line spanning all cards */}
              <div className="pointer-events-none absolute top-[28px] left-14 right-14 h-[3px] rounded-full bg-[#CDC7AA]/35 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#FFE600] via-[#FF6B6B] to-[#00F5D4] rounded-full"
                  style={{ width: `${Math.max(8, progress * 100)}%` }}
                />
              </div>

              {TIMELINE_PHASES.map((phase, i) => {
                const isActive = i === activePhaseIdx;
                const isReached = i <= activePhaseIdx;
                return (
                  <div
                    key={phase.phase}
                    onClick={() => scrollToPhaseDesktop(i)}
                    className="w-[340px] xl:w-[370px] shrink-0 flex flex-col items-center cursor-pointer group"
                  >
                    {/* Milestone Node */}
                    <div className="relative mb-5 z-10">
                      {isActive && (
                        <div
                          className="absolute -inset-2 rounded-full opacity-45 animate-ping"
                          style={{ backgroundColor: phase.glow }}
                        />
                      )}
                      <div
                        className={`relative w-14 h-14 rounded-full flex items-center justify-center text-2xl border-4 border-[#FFF9E9] dark:border-[#0B0D12] transition-all duration-300 ${
                          isActive ? 'scale-110' : isReached ? 'scale-100' : 'scale-95 opacity-75'
                        }`}
                        style={{
                          backgroundColor: phase.color,
                          boxShadow: isReached ? `0 8px 26px ${phase.glow}` : undefined,
                        }}
                      >
                        <span role="img" aria-label={phase.title}>
                          {phase.icon}
                        </span>
                      </div>
                    </div>

                    {/* Phase Card */}
                    <div
                      className={`w-full flex-1 rounded-[2rem] p-6 bg-white/95 dark:bg-[#141822]/95 backdrop-blur-xl border-2 flex flex-col justify-between transition-all duration-300 ${
                        isActive
                          ? '-translate-y-1.5 shadow-[0_24px_60px_-18px_rgba(30,28,16,0.28)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.8)]'
                          : 'border-[#CDC7AA]/40 dark:border-white/10 opacity-85 group-hover:opacity-100'
                      }`}
                      style={{
                        borderColor: isActive ? phase.color : undefined,
                      }}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${phase.color}24`,
                              color: phase.color === '#FFE600' ? '#7A6C00' : phase.color,
                            }}
                          >
                            Phase {phase.phase}
                          </span>
                          <span className="text-[11px] font-bold text-[#7C775F] dark:text-[#8F8875]">
                            {phase.period}
                          </span>
                        </div>

                        <h3 className="font-heading text-xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                          {phase.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-[#4B4731] dark:text-[#C4BDA8] leading-relaxed font-medium">
                          {phase.desc}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-[#CDC7AA]/30 dark:border-white/10 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {phase.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF3DF] dark:bg-white/5 text-[#6A5F00] dark:text-[#FFE600] border border-[#CDC7AA]/30 dark:border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {i < TIMELINE_PHASES.length - 1 ? (
                          <CheckCircle2 className="h-4 w-4 text-[#00BFA5] shrink-0" />
                        ) : (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#9B5DE5] animate-pulse shrink-0" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Scroll Progress Track */}
          <div className="relative z-10 flex items-center justify-center gap-3 text-[11px] font-bold text-[#7C775F] dark:text-[#8F8875]">
            <span>Scroll to travel horizontally</span>
            <div className="w-36 h-1.5 rounded-full bg-[#CDC7AA]/35 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FFE600]"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[#1E1C10] dark:text-[#FFE600]">
              {activePhaseIdx + 1}/{TIMELINE_PHASES.length}
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════ MOBILE & TABLET HORIZONTAL SWIPE CAROUSEL (< lg) ══════════════ */}
      <section className="lg:hidden py-14 px-4 sm:px-8 max-w-[1600px] mx-auto w-full">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1A1A1A] text-[#FFE600] font-black text-[10px] border border-[#FFE600]/40 uppercase tracking-widest">
            <Sparkles className="h-3 w-3" />
            <span>Project Journey</span>
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight">
            From Idea to Impact
          </h2>
          <p className="text-xs text-[#5C563F] dark:text-[#C4BDA8]">
            Swipe horizontally through all 6 engineering phases.
          </p>
        </div>

        <div
          ref={mobileTrackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const approxIdx = Math.round(
              (el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) *
                (TIMELINE_PHASES.length - 1)
            );
            setMobileIdx(approxIdx);
          }}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 px-2 scrollbar-none"
        >
          {TIMELINE_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="snap-center shrink-0 w-[82vw] sm:w-[330px] rounded-3xl p-5 bg-white dark:bg-[#141822] border-2 shadow-md flex flex-col justify-between gap-4"
              style={{ borderColor: `${phase.color}66` }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl shadow-sm"
                    style={{ backgroundColor: phase.color }}
                  >
                    <span role="img" aria-label={phase.title}>
                      {phase.icon}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-black uppercase tracking-widest text-[#7C775F] dark:text-[#8F8875]">
                      Phase {phase.phase}
                    </span>
                    <span className="text-[11px] font-bold text-[#1E1C10] dark:text-[#FFE600]">
                      {phase.period}
                    </span>
                  </div>
                </div>

                <h3 className="font-heading text-lg font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                  {phase.title}
                </h3>
                <p className="text-xs text-[#4B4731] dark:text-[#C4BDA8] leading-relaxed">
                  {phase.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#CDC7AA]/30 dark:border-white/10">
                {phase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF3DF] dark:bg-white/5 text-[#6A5F00] dark:text-[#FFE600]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-3">
          {TIMELINE_PHASES.map((p, idx) => (
            <button
              key={p.phase}
              type="button"
              onClick={() => scrollToPhaseMobile(idx)}
              aria-label={`Phase ${p.phase}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                mobileIdx === idx ? 'w-6 bg-[#1E1C10] dark:bg-[#FFE600]' : 'w-2 bg-[#CDC7AA]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ══════════════ SUMMARY PROJECT METRICS STRIP ══════════════ */}
      <div className="px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PROJECT_METRICS.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-3xl p-5 ${stat.bg} border border-[#CDC7AA]/35 dark:border-white/10 text-center`}
            >
              <div
                className="font-heading text-3xl font-black dark:hidden"
                style={{ color: stat.color }}
              >
                {stat.val}
              </div>
              <div
                className="hidden dark:block font-heading text-3xl font-black"
                style={{ color: stat.darkColor }}
              >
                {stat.val}
              </div>
              <div className="text-[10px] font-black uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875] mt-0.5">
                {stat.unit}
              </div>
              <div className="text-xs text-[#4B4731] dark:text-[#C4BDA8] font-semibold mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
