import { useState } from 'react';
import {
  CheckCircle2,
  Coffee,
  Cpu,
  FileSearch,
  Layers,
  Mic,
  Palette,
  Sparkles,
  Target,
} from 'lucide-react';
import { SmartToy } from '../icons/StitchIcons';

const MISSION_CHAPTERS = [
  {
    id: 'dilemma',
    num: '01',
    tab: 'The Dilemma',
    headline: 'Talented engineers, sudden ATS rejections.',
    body: 'Students prepare tirelessly yet miss offers due to un-optimized resumes, uncalibrated mock rounds, or hidden topic gaps — not a lack of potential.',
    highlight: 'Warm, judgment-free AI feedback 24/7',
    icon: Sparkles,
  },
  {
    id: 'speech',
    num: '02',
    tab: 'AI Speech & STAR',
    headline: 'Sub-second speech & structural radar.',
    body: 'Real-time voice pace, clarity, and behavioral STAR scoring across both technical engineering panels and HR conversations.',
    highlight: 'Live voice tone & latency radar',
    icon: Mic,
  },
  {
    id: 'ats',
    num: '03',
    tab: 'ATS Synthesizer',
    headline: 'Quantified bullets matched to recruiters.',
    body: 'Parses student resumes and benchmarks them directly against verified Core & Product job descriptions like Atlassian, Qualcomm, and L&T.',
    highlight: 'Quantified impact bullet boost',
    icon: FileSearch,
  },
];

const STACK_LAYERS = [
  {
    id: 'frontend',
    num: '01',
    short: 'Frontend',
    category: 'Frontend Client',
    tech: 'React 19 · TypeScript · Vite',
    desc: 'Sub-second HMR and fluid 3D WebGL experiences tailored across mobile and desktop viewports.',
    tag: 'Lightning',
    icon: Layers,
    accent: '#FFE600',
  },
  {
    id: 'design',
    num: '02',
    short: 'Design System',
    tech: 'Tailwind CSS · Stitch Tokens',
    category: 'Styling & Design System',
    desc: 'Warm cream, roasted espresso, and vibrant pill geometry engineered for effortless clarity.',
    tag: 'Cohesive UI',
    icon: Palette,
    accent: '#00F5D4',
  },
  {
    id: 'ai',
    num: '03',
    short: 'Gemini AI Core',
    category: 'AI & Intelligence Core',
    tech: 'Google Gemini Flash · ATS Parser',
    desc: 'Context-aware voice evaluation, branch-specific skill radars, and instant resume diagnostics.',
    tag: 'LLM Powered',
    icon: Cpu,
    accent: '#9B5DE5',
  },
  {
    id: 'benchmarks',
    num: '04',
    short: 'Benchmarks',
    category: 'Campus Recruiter Engine',
    tech: 'NITC & Tier-1 Hiring Rubrics',
    desc: 'Calibrated placement readiness benchmarks spanning CSE/IT, ECE, EEE, Mechanical, and Civil.',
    tag: 'All-Branch',
    icon: Target,
    accent: '#D4A373',
  },
];

export function MissionCoffeeStage() {
  const [activeId, setActiveId] = useState(MISSION_CHAPTERS[0].id);
  const active = MISSION_CHAPTERS.find((c) => c.id === activeId) ?? MISSION_CHAPTERS[0];
  const ActiveIcon = active.icon;

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full overflow-x-clip">
      <div
        className="relative rounded-[2.25rem] sm:rounded-[2.75rem] border border-[#D4A373]/30 shadow-[0_32px_95px_-22px_rgba(24,14,10,0.72)] px-5 sm:px-10 lg:px-14 py-12 sm:py-16 overflow-hidden text-[#FAF3EB]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 20%, #4A2F22 0%, #2B1B14 44%, #1A110D 82%, #110B08 100%)',
        }}
      >
        {/* Warm Caramel Top Edge & Ambient Glows */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6CCB2]/55 to-transparent" />
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[620px] h-[280px] rounded-full bg-[#D4A373]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 w-[380px] h-[220px] rounded-full bg-[#FFE600]/[0.08] blur-[110px]" />

        {/* Aviator-Style Giant Centered Typography */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-black uppercase tracking-[0.36em] text-[#E6CCB2]/85 mb-1">
            <Coffee className="h-3.5 w-3.5 text-[#D4A373]" />
            <span>Our Inspiration</span>
          </div>

          <h2
            className="font-heading font-black uppercase text-[#FFF9E9] tracking-[0.04em] leading-[0.88] drop-shadow-[0_16px_40px_rgba(0,0,0,0.5)] select-none"
            style={{ fontSize: 'clamp(3rem, 10vw, 8rem)' }}
          >
            MISSION
          </h2>

          <p className="mt-4 text-xs sm:text-[13px] text-[#D5C3B3]/85 font-normal max-w-md leading-relaxed">
            Turning tedious campus placement prep into a calm, measurable journey.
          </p>

          {/* Minimal 3-Tab Switcher */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-full bg-black/25 backdrop-blur-md border border-[#E6CCB2]/15">
            {MISSION_CHAPTERS.map((ch) => {
              const isSelected = ch.id === active.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveId(ch.id)}
                  onMouseEnter={() => setActiveId(ch.id)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] font-medium tracking-wide transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#E6CCB2] text-[#231712] font-semibold shadow-sm'
                      : 'text-[#CBB8A6] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {ch.num} · {ch.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Minimal Content Card */}
        <div className="relative z-10 mt-8 sm:mt-10 max-w-2xl mx-auto">
          <div className="rounded-[2rem] bg-white/[0.05] backdrop-blur-xl border border-[#E6CCB2]/20 p-6 sm:p-9 text-center space-y-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.55)]">
            <div className="w-11 h-11 rounded-2xl bg-[#D4A373]/20 border border-[#D4A373]/35 text-[#FFE600] mx-auto flex items-center justify-center">
              <ActiveIcon className="h-5 w-5" />
            </div>

            <h3 className="text-lg sm:text-2xl font-semibold tracking-tight text-white">
              {active.headline}
            </h3>

            <p className="text-xs sm:text-sm text-[#D5C3B3] leading-relaxed font-normal max-w-lg mx-auto">
              {active.body}
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/25 text-[#00F5D4] text-[11px] font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{active.highlight}</span>
              </span>
            </div>
          </div>

          {/* Ultra-Minimal Pal-Bot Quote Strip */}
          <div className="mt-5 flex items-center justify-center gap-3 text-center px-4">
            <span className="w-8 h-8 rounded-xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shrink-0 shadow-sm">
              <SmartToy className="h-4 w-4 text-[#1A1A1A]" />
            </span>
            <p className="text-[11px] sm:text-xs text-[#E6CCB2]/90 font-normal italic text-left sm:text-center">
              &ldquo;No student should walk into their dream placement interview feeling underprepared.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArchitectureCoffeeStage() {
  const [activeId, setActiveId] = useState(STACK_LAYERS[0].id);
  const active = STACK_LAYERS.find((s) => s.id === activeId) ?? STACK_LAYERS[0];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full overflow-x-clip">
      <div
        className="relative rounded-[2.25rem] sm:rounded-[2.75rem] border border-[#D4A373]/30 shadow-[0_32px_95px_-22px_rgba(24,14,10,0.72)] px-5 sm:px-10 lg:px-14 py-12 sm:py-16 overflow-hidden text-[#FAF3EB]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 20%, #4A2F22 0%, #2B1B14 44%, #1A110D 82%, #110B08 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6CCB2]/55 to-transparent" />
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[620px] h-[280px] rounded-full bg-[#D4A373]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 w-[380px] h-[220px] rounded-full bg-[#00F5D4]/[0.07] blur-[110px]" />

        {/* Aviator-Style Giant Centered Typography */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="font-heading text-[11px] sm:text-xs font-black uppercase tracking-[0.38em] text-[#E6CCB2]/85 mb-1">
            System Architecture
          </span>

          <h2
            className="font-heading font-black uppercase text-[#FFF9E9] tracking-[0.04em] leading-[0.88] drop-shadow-[0_16px_40px_rgba(0,0,0,0.5)] select-none"
            style={{ fontSize: 'clamp(2.9rem, 9.8vw, 7.8rem)' }}
          >
            THE ENGINE
          </h2>

          <p className="mt-4 text-xs sm:text-[13px] text-[#D5C3B3]/85 font-normal max-w-md leading-relaxed">
            Built on modern standards — modular UI, cohesive tokens, and low-latency AI.
          </p>
        </div>

        {/* Minimal 4-Tile Selector */}
        <div className="relative z-10 mt-10 max-w-4xl mx-auto space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {STACK_LAYERS.map((layer) => {
              const Icon = layer.icon;
              const isSelected = layer.id === active.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  onMouseEnter={() => setActiveId(layer.id)}
                  className={`group relative text-left p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'bg-[#E6CCB2]/15 border-[#E6CCB2] -translate-y-0.5 shadow-[0_14px_34px_rgba(0,0,0,0.4)]'
                      : 'bg-white/[0.04] border-[#E6CCB2]/15 hover:bg-white/[0.08] hover:border-[#E6CCB2]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="w-8 h-8 rounded-xl flex items-center justify-center bg-black/25 border border-white/10"
                      style={{ color: layer.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#B8A392]">
                      {layer.num}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {layer.short}
                  </div>
                  <div className="text-[10px] text-[#CBB8A6] mt-0.5 truncate">
                    {layer.tag}
                  </div>

                  {isSelected && (
                    <div
                      className="absolute inset-x-0 bottom-0 h-[2px]"
                      style={{ backgroundColor: layer.accent }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Minimal Centered Spec Inspector Bar */}
          <div className="rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-[#E6CCB2]/20 p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="space-y-1 max-w-xl">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D4A373]">
                {active.category}
              </div>
              <div className="text-base sm:text-lg font-semibold text-white">
                {active.tech}
              </div>
              <p className="text-xs text-[#D5C3B3] font-normal leading-relaxed">
                {active.desc}
              </p>
            </div>

            <div className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/30 text-[#00F5D4] text-[11px] font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Production Verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
