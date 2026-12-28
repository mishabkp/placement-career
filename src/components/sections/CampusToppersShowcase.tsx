import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  TrendingUp,
} from 'lucide-react';

interface TopperStory {
  id: string;
  name: string;
  branch: string;
  college: string;
  offer: string;
  text: string;
  avatar: string;
  avatarBg: string;
  accentColor: string;
  beforeAfter: {
    label: string;
    before: string;
    after: string;
  }[];
  stars: number;
}

const STORIES: TopperStory[] = [
  {
    id: 'cse',
    name: 'Meera Krishnan',
    branch: 'CSE / IT',
    college: 'NIT Calicut · 2026',
    offer: 'Atlassian · ₹28 LPA',
    text: 'The ATS scanner boosted my resume score from 61 to 89. Pal-Bot pinpointed missing cloud metrics, and I cleared the technical screen in just two days.',
    avatar: 'MK',
    avatarBg: 'bg-[#FFE600] text-[#1A1A1A]',
    accentColor: '#FFE600',
    beforeAfter: [
      { label: 'ATS Score', before: '61', after: '89' },
      { label: 'Mock Tech', before: '6.4', after: '9.2' },
    ],
    stars: 5,
  },
  {
    id: 'ece',
    name: 'Arjun Menon',
    branch: 'ECE',
    college: 'CET Trivandrum · 2026',
    offer: 'Qualcomm · ₹24 LPA',
    text: 'Most platforms ignore core electronics, but Placement Pal tuned my resume for VLSI & Embedded C. The AI panel mock grilled me on timing analysis before the real round.',
    avatar: 'AM',
    avatarBg: 'bg-[#00F5D4] text-[#004D43]',
    accentColor: '#00F5D4',
    beforeAfter: [
      { label: 'Core Match', before: '54%', after: '91%' },
      { label: 'VLSI Mock', before: '5.8', after: '8.9' },
    ],
    stars: 5,
  },
  {
    id: 'eee',
    name: 'Diya Suresh',
    branch: 'EEE',
    college: 'GEC Thrissur · 2026',
    offer: 'Schneider Electric · ₹15 LPA',
    text: 'From power electronics keywords to PLC/SCADA interview prompts, the branch simulator gave me a crisp 4-month roadmap instead of generic coding advice.',
    avatar: 'DS',
    avatarBg: 'bg-[#9B5DE5] text-white',
    accentColor: '#9B5DE5',
    beforeAfter: [
      { label: 'ATS Score', before: '58', after: '88' },
      { label: 'Panel Score', before: '6.2', after: '9.0' },
    ],
    stars: 5,
  },
  {
    id: 'mech',
    name: 'Karthik Varma',
    branch: 'Mechanical',
    college: 'TKM Kollam · 2025',
    offer: 'Tata Motors · ₹13 LPA',
    text: 'The Career Aviator quizzes kept aptitude & thermodynamics sharp every evening, and the STAR framework feedback transformed my HR panel answers.',
    avatar: 'KV',
    avatarBg: 'bg-[#E6CCB2] text-[#231712]',
    accentColor: '#D4A373',
    beforeAfter: [
      { label: 'Core Ready', before: '52%', after: '87%' },
      { label: 'HR Clarity', before: '6.5', after: '9.4' },
    ],
    stars: 5,
  },
  {
    id: 'civil',
    name: 'Neha Jose',
    branch: 'Civil',
    college: 'CUSAT · 2025',
    offer: 'L&T Construction · ₹11 LPA',
    text: 'Having BIM, STAAD.Pro, and BOQ project bullets highlighted properly made my resume stand out instantly during core infrastructure placement drives.',
    avatar: 'NJ',
    avatarBg: 'bg-[#FFDAD6] text-[#9B1C1C]',
    accentColor: '#FF7B7B',
    beforeAfter: [
      { label: 'ATS Score', before: '56', after: '86' },
      { label: 'Aptitude', before: '68%', after: '93%' },
    ],
    stars: 5,
  },
];

function wrapOffset(index: number, pos: number, length: number): number {
  let diff = (index - pos) % length;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function CampusToppersShowcase() {
  const count = STORIES.length;
  const stageRef = useRef<HTMLDivElement>(null);

  const targetPosRef = useRef(1); // start centered on ECE
  const currentPosRef = useRef(1);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; startPos: number; moved: boolean }>({
    active: false,
    startX: 0,
    startPos: 1,
    moved: false,
  });

  const [renderPos, setRenderPos] = useState(1);
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  // Smooth spring/lerp animation loop for continuous 3D card rotation
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const diff = targetPosRef.current - currentPosRef.current;
      if (Math.abs(diff) > 0.001) {
        currentPosRef.current += diff * 0.14;
        setRenderPos(currentPosRef.current);
      }
      const nearest = ((Math.round(currentPosRef.current) % count) + count) % count;
      setActiveIndex((prev) => (prev === nearest ? prev : nearest));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count]);

  // Two-finger horizontal trackpad scroll / wheel listener (non-passive so preventDefault works cleanly)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      // Handle horizontal two-finger trackpad scroll (or Shift + vertical wheel)
      if (absX > 2 && absX >= absY * 0.7) {
        e.preventDefault();
        targetPosRef.current += e.deltaX * 0.0038;
      } else if (e.shiftKey && absY > 2) {
        e.preventDefault();
        targetPosRef.current += e.deltaY * 0.0038;
      } else {
        return;
      }

      if (wheelSnapTimerRef.current) window.clearTimeout(wheelSnapTimerRef.current);
      wheelSnapTimerRef.current = window.setTimeout(() => {
        targetPosRef.current = Math.round(targetPosRef.current);
      }, 150);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (wheelSnapTimerRef.current) window.clearTimeout(wheelSnapTimerRef.current);
    };
  }, []);

  const stepBy = (delta: number) => {
    targetPosRef.current = Math.round(targetPosRef.current) + delta;
  };

  const jumpToIndex = (idx: number) => {
    const offset = wrapOffset(idx, currentPosRef.current, count);
    targetPosRef.current = currentPosRef.current + offset;
    targetPosRef.current = Math.round(targetPosRef.current);
  };

  // Pointer drag / touch swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-nav="arrow"]')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startPos: targetPosRef.current,
      moved: false,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    targetPosRef.current = dragRef.current.startPos - dx / 300;
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    targetPosRef.current = Math.round(targetPosRef.current);
  };

  const active = STORIES[activeIndex];

  return (
    <section className="relative py-24 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full overflow-x-clip font-sans">
      {/* Center-aligned Minimal Editorial Heading */}
      <div className="relative z-10 text-center max-w-xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3DF] dark:bg-[#181C28] text-[#006B5B] dark:text-[#00F5D4] font-medium text-[11px] uppercase tracking-[0.14em] border border-[#CDC7AA]/40 dark:border-white/10 mb-4">
          <BadgeCheck className="h-3.5 w-3.5" />
          <span>Verified Success Stories</span>
        </span>
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight">
          Loved by Campus Toppers
        </h2>
        <p className="text-xs sm:text-sm text-[#6E6852] dark:text-[#A9A18D] font-normal mt-2">
          CSE/IT · ECE · EEE · Mechanical · Civil — swipe, scroll horizontally, or click.
        </p>
      </div>

      {/* Interactive Continuous 3D Rotating Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex items-center justify-center min-h-[430px] sm:min-h-[410px] select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: '1400px' }}
      >
        {/* Subtle Minimal Background Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-semibold uppercase tracking-[0.22em] text-[#1E1C10]/[0.035] dark:text-white/[0.03] leading-none"
          style={{ fontSize: 'clamp(3.8rem, 13vw, 11rem)' }}
        >
          STORIES
        </div>

        {/* Soft Ambient Spotlight Glow */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[280px] rounded-full blur-[110px] opacity-20 transition-colors duration-700"
          style={{ backgroundColor: active.accentColor }}
        />

        {/* Continuous 3D Card Arc */}
        <div className="relative w-full max-w-[680px] min-h-[400px] sm:h-[375px] flex items-center justify-center">
          {STORIES.map((story, idx) => {
            const offset = wrapOffset(idx, renderPos, count);
            const absOffset = Math.abs(offset);

            // Hide far-back cards smoothly
            const opacity = Math.max(0, 1 - absOffset * 0.42);
            const scale = Math.max(0.76, 1 - absOffset * 0.14);
            const translateX = offset * 340;
            const translateZ = -absOffset * 120;
            const rotateY = -offset * 22;
            const rotateZ = offset * 2.5;
            const zIndex = Math.round(50 - absOffset * 10);
            const isCenter = absOffset < 0.35;

            return (
              <div
                key={story.id}
                onClick={() => {
                  if (!dragRef.current.moved && !isCenter) {
                    jumpToIndex(idx);
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  pointerEvents: absOffset < 1.6 ? 'auto' : 'none',
                  willChange: 'transform, opacity',
                }}
                className={`absolute inset-x-0 mx-auto w-[94%] sm:w-[620px] rounded-[2rem] bg-white/95 dark:bg-[#141822]/95 backdrop-blur-xl px-5 sm:px-10 pt-10 sm:pt-11 pb-6 sm:pb-7 text-center border transition-shadow duration-300 ${
                  isCenter
                    ? 'border-[#1E1C10]/15 dark:border-[#FFE600]/30 shadow-[0_24px_70px_-20px_rgba(30,28,16,0.22)] dark:shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)]'
                    : 'border-[#CDC7AA]/40 dark:border-white/10 shadow-md cursor-pointer'
                }`}
              >
                {/* Floating Pop-out Minimal Quote Badge */}
                <div
                  className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-[#1E1C10] dark:bg-[#FFE600] text-[#FFE600] dark:text-[#1A1A1A] flex items-center justify-center shadow-lg border-4 border-[#FFF9E9] dark:border-[#0B0D12] transition-opacity duration-300 ${
                    isCenter ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Quote className="h-4 w-4" />
                </div>

                {/* Meta Row */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#1E1C10] dark:bg-[#FFE600] text-[#FFE600] dark:text-[#1A1A1A] text-[10px] font-medium uppercase tracking-[0.12em]">
                    {story.branch}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-[#00F5D4]/15 border border-[#00BFA5]/25 text-[#006B5B] dark:text-[#00F5D4] font-medium text-[11px]">
                    {story.offer}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#FFA116]">
                    {[...Array(story.stars)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#FFA116]" />
                    ))}
                  </div>
                </div>

                {/* Minimal Clean Quote Typography */}
                <blockquote className="text-[15px] sm:text-[18px] text-[#2A261A] dark:text-[#ECE6D6] font-normal leading-[1.65] max-w-lg mx-auto tracking-[-0.01em]">
                  &ldquo;{story.text}&rdquo;
                </blockquote>

                {/* Before → After Score Proof */}
                <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 px-3.5 py-1.5 rounded-full bg-[#FAF3DF]/80 dark:bg-white/5 border border-[#CDC7AA]/40 dark:border-white/10">
                  {story.beforeAfter.map((m) => (
                    <div key={m.label} className="flex items-center gap-1.5 text-[11px] font-normal">
                      <TrendingUp className="h-3 w-3 text-[#00BFA5]" />
                      <span className="text-[#7C775F] dark:text-[#9E9682]">{m.label}</span>
                      <span className="line-through opacity-50 text-[#1E1C10] dark:text-white">
                        {m.before}
                      </span>
                      <span className="text-[#006B5B] dark:text-[#00F5D4] font-medium">
                        → {m.after}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Minimal Author Identity */}
                <div className="flex items-center justify-center gap-3 pt-5 mt-5 border-t border-[#CDC7AA]/30 dark:border-white/10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold ${story.avatarBg}`}
                  >
                    {story.avatar}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      <h4 className="text-sm font-medium text-[#1E1C10] dark:text-[#F5F0E1]">
                        {story.name}
                      </h4>
                      <BadgeCheck className="h-3.5 w-3.5 text-[#00BFA5]" />
                    </div>
                    <p className="text-[11px] font-normal text-[#7C775F] dark:text-[#8F8875]">
                      {story.college}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left & Right Floating Minimal Arrow Controls */}
        <button
          type="button"
          data-nav="arrow"
          onClick={() => stepBy(-1)}
          aria-label="Previous story"
          className="hidden sm:flex absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-[60] w-10 h-10 rounded-full bg-white/90 dark:bg-[#1E2332]/90 text-[#1E1C10] dark:text-[#FFE600] shadow-md border border-[#CDC7AA]/50 dark:border-white/15 items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          data-nav="arrow"
          onClick={() => stepBy(1)}
          aria-label="Next story"
          className="hidden sm:flex absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-[60] w-10 h-10 rounded-full bg-white/90 dark:bg-[#1E2332]/90 text-[#1E1C10] dark:text-[#FFE600] shadow-md border border-[#CDC7AA]/50 dark:border-white/15 items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Minimal Interactive Branch Selector Pills */}
      <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-2">
        {STORIES.map((story, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => jumpToIndex(idx)}
              className={`flex items-center gap-2 pl-1.5 pr-3.5 py-1 rounded-full border text-xs font-medium transition-all duration-300 cursor-pointer ${
                isCurrent
                  ? 'bg-[#1E1C10] dark:bg-[#FFE600] text-[#FFF9E9] dark:text-[#1A1A1A] border-[#1E1C10] dark:border-[#FFE600] shadow-sm'
                  : 'bg-white/75 dark:bg-[#141822]/75 text-[#5C563F] dark:text-[#C4BDA8] border-[#CDC7AA]/40 dark:border-white/10 hover:border-[#1E1C10]/30 dark:hover:border-[#FFE600]/40'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold ${story.avatarBg}`}
              >
                {story.avatar}
              </span>
              <span>{story.branch}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
