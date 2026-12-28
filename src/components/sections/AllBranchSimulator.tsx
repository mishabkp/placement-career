import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  Cog,
  Compass,
  Cpu,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';

type BranchKey = 'cse' | 'ece' | 'eee' | 'mech' | 'civil';
type Stage = 'branch' | 'focus' | 'track' | 'benchmark';

interface BranchConfig {
  id: BranchKey;
  label: string;
  short: string;
  subtitle: string;
  icon: typeof Code2;
  focusOptions: {
    id: string;
    title: string;
    desc: string;
    boost: number;
  }[];
  companies: string[];
  tracks: {
    id: string;
    title: string;
    package: string;
    desc: string;
    boost: number;
  }[];
}

const BRANCHES: BranchConfig[] = [
  {
    id: 'cse',
    label: 'CSE / IT',
    short: 'CSE/IT',
    subtitle: 'Software · AI · Cloud',
    icon: Code2,
    focusOptions: [
      { id: 'dsa', title: 'DSA & Algorithms', desc: 'Trees, Graphs & DP', boost: 28 },
      { id: 'fullstack', title: 'Fullstack & Cloud', desc: 'React, Node & Docker', boost: 24 },
      { id: 'ai', title: 'AI / ML & Data', desc: 'PyTorch, LLMs & SQL', boost: 26 },
      { id: 'starter', title: 'Core Foundations', desc: 'OOP, Git & DBMS', boost: 16 },
    ],
    companies: ['Atlassian', 'Google India', 'Razorpay', 'PhonePe'],
    tracks: [
      { id: 'product', title: 'Product SDE', package: '₹16–32 LPA', desc: 'High-scale systems & DSA', boost: 18 },
      { id: 'startup', title: 'High-Growth Startup', package: '₹10–18 LPA', desc: 'Fullstack shipping', boost: 16 },
      { id: 'mnc', title: 'Global Tech MNC', package: '₹7–14 LPA', desc: 'Aptitude & CS Core', boost: 14 },
    ],
  },
  {
    id: 'ece',
    label: 'ECE',
    short: 'ECE',
    subtitle: 'VLSI · Embedded · IoT',
    icon: Cpu,
    focusOptions: [
      { id: 'vlsi', title: 'VLSI & Digital', desc: 'Verilog, CMOS & Timing', boost: 28 },
      { id: 'embedded', title: 'Embedded Systems', desc: 'Embedded C, RTOS & ARM', boost: 26 },
      { id: 'signals', title: 'Signals & Comm', desc: 'MATLAB, DSP & 5G', boost: 22 },
      { id: 'starter', title: 'Hybrid Core + IT', desc: 'Circuits & Python', boost: 17 },
    ],
    companies: ['Qualcomm', 'Texas Instruments', 'Intel', 'Bosch'],
    tracks: [
      { id: 'semicon', title: 'Semiconductor R&D', package: '₹14–28 LPA', desc: 'ASIC, RTL & Firmware', boost: 18 },
      { id: 'automotive', title: 'Auto Electronics', package: '₹8–15 LPA', desc: 'ECU, CAN bus & IoT', boost: 16 },
      { id: 'hybrid', title: 'Core + Tech Hybrid', package: '₹7–14 LPA', desc: 'Hardware & software', boost: 14 },
    ],
  },
  {
    id: 'eee',
    label: 'EEE',
    short: 'EEE',
    subtitle: 'Power · EV · PLC',
    icon: Zap,
    focusOptions: [
      { id: 'power', title: 'Power & Smart Grids', desc: 'Switchgear & Machines', boost: 27 },
      { id: 'automation', title: 'PLC & SCADA', desc: 'Industrial Control & HMI', boost: 26 },
      { id: 'ev', title: 'EV & Drives', desc: 'BMS & Simulink', boost: 25 },
      { id: 'starter', title: 'Core Fundamentals', desc: 'Circuits & Aptitude', boost: 17 },
    ],
    companies: ['Schneider Electric', 'ABB', 'Siemens', 'Tata Power'],
    tracks: [
      { id: 'core_mnc', title: 'Energy & EV R&D', package: '₹9–18 LPA', desc: 'Drives & Grid Engg', boost: 18 },
      { id: 'psu', title: 'PSU & Industrial', package: '₹10–16 LPA', desc: 'GATE-aligned Core', boost: 16 },
      { id: 'analytics', title: 'Automation Tech', package: '₹7–12 LPA', desc: 'Control & Analytics', boost: 14 },
    ],
  },
  {
    id: 'mech',
    label: 'Mechanical',
    short: 'MECH',
    subtitle: 'CAD · Thermal · Auto',
    icon: Cog,
    focusOptions: [
      { id: 'cad', title: 'CAD / CAM & FEA', desc: 'SolidWorks & ANSYS', boost: 27 },
      { id: 'thermal', title: 'Thermal & CFD', desc: 'HVAC & Engines', boost: 24 },
      { id: 'robotics', title: 'Mechatronics', desc: 'CNC, Lean & Robotics', boost: 26 },
      { id: 'starter', title: 'Design Basics', desc: 'SOM, TOM & Drawing', boost: 16 },
    ],
    companies: ['Tata Motors', 'Mahindra', 'L&T', 'Mercedes-Benz R&D'],
    tracks: [
      { id: 'auto_rd', title: 'Auto & Aero R&D', package: '₹9–18 LPA', desc: 'Design & Simulation', boost: 18 },
      { id: 'manufacturing', title: 'Core GET', package: '₹6–12 LPA', desc: 'Production & Quality', boost: 15 },
      { id: 'digital_twin', title: 'PLM & Digital Twin', package: '₹8–14 LPA', desc: 'CAD Automation', boost: 15 },
    ],
  },
  {
    id: 'civil',
    label: 'Civil',
    short: 'CIVIL',
    subtitle: 'Structural · BIM · Infra',
    icon: Compass,
    focusOptions: [
      { id: 'structural', title: 'Structural & BIM', desc: 'STAAD.Pro & Revit', boost: 27 },
      { id: 'infra', title: 'Highway & Geo', desc: 'Civil 3D & Survey', boost: 24 },
      { id: 'pm', title: 'Construction PM', desc: 'BOQ & Primavera', boost: 26 },
      { id: 'starter', title: 'Core Foundations', desc: 'Concrete & IS Codes', boost: 16 },
    ],
    companies: ['L&T Construction', 'Tata Projects', 'AECOM', 'Shapoorji Pallonji'],
    tracks: [
      { id: 'infra_mnc', title: 'Global Infra & BIM', package: '₹8–16 LPA', desc: 'Consulting & Smart Cities', boost: 18 },
      { id: 'site_get', title: 'Construction GET', package: '₹6–11 LPA', desc: 'Execution & QA/QC', boost: 15 },
      { id: 'psu_eng', title: 'PSU & Gov Infra', package: '₹9–15 LPA', desc: 'Core + Aptitude', boost: 16 },
    ],
  },
];

const STAGE_ORDER: Stage[] = ['branch', 'focus', 'track', 'benchmark'];

export function AllBranchSimulator() {
  const [stage, setStage] = useState<Stage>('branch');
  const [branchId, setBranchId] = useState<BranchKey>('ece');
  const [focusId, setFocusId] = useState<string>('vlsi');
  const [trackId, setTrackId] = useState<string>('semicon');
  const [trackChosen, setTrackChosen] = useState(false);

  const branch = useMemo(
    () => BRANCHES.find((b) => b.id === branchId) ?? BRANCHES[0],
    [branchId]
  );

  const selectedFocus = useMemo(
    () => branch.focusOptions.find((f) => f.id === focusId) ?? branch.focusOptions[0],
    [branch, focusId]
  );

  const selectedTrack = useMemo(
    () => branch.tracks.find((t) => t.id === trackId) ?? branch.tracks[0],
    [branch, trackId]
  );

  const readinessScore = useMemo(() => {
    const base = 46;
    return Math.min(98, base + selectedFocus.boost + selectedTrack.boost);
  }, [selectedFocus, selectedTrack]);

  const tierLabel =
    readinessScore >= 88
      ? 'Engineering Elite Ready'
      : readinessScore >= 76
      ? 'Interview Shortlist Ready'
      : 'Foundation Builder';

  const handleBranchSelect = (b: BranchConfig) => {
    setBranchId(b.id);
    setFocusId(b.focusOptions[0].id);
    setTrackId(b.tracks[0].id);
    setTrackChosen(false);
    setStage('focus');
  };

  const handleFocusSelect = (id: string) => {
    setFocusId(id);
    setStage('track');
  };

  const handleTrackSelect = (id: string) => {
    setTrackId(id);
    setTrackChosen(true);
  };

  const handleRestart = () => {
    setTrackChosen(false);
    setStage('branch');
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full overflow-x-clip">
      {/* Aviator-Inspired Roasted Coffee Container */}
      <div
        className="relative rounded-[2.25rem] sm:rounded-[2.75rem] border border-[#D4A373]/30 shadow-[0_32px_95px_-22px_rgba(24,14,10,0.72)] px-5 sm:px-10 lg:px-14 py-12 sm:py-16 overflow-hidden text-[#FAF3EB]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 20%, #4A2F22 0%, #2B1B14 44%, #1A110D 82%, #110B08 100%)',
        }}
      >
        {/* Warm Caramel Hairline & Soft Glows */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6CCB2]/55 to-transparent" />
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[620px] h-[280px] rounded-full bg-[#D4A373]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 w-[420px] h-[240px] rounded-full bg-[#FFE600]/[0.08] blur-[110px]" />

        {/* ══════════════ AVIATOR-STYLE GIANT CENTERED TYPOGRAPHY ══════════════ */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="font-heading text-[11px] sm:text-xs font-black uppercase tracking-[0.38em] text-[#E6CCB2]/85 mb-1">
            Total Engineering
          </span>

          <h2
            className="font-heading font-black uppercase text-[#FFF9E9] tracking-[0.04em] leading-[0.88] drop-shadow-[0_16px_40px_rgba(0,0,0,0.5)] select-none"
            style={{ fontSize: 'clamp(2.8rem, 9.5vw, 7.6rem)' }}
          >
            {stage === 'benchmark' ? 'Benchmark' : 'Readiness'}
          </h2>

          <p className="mt-4 text-xs sm:text-[13px] text-[#D5C3B3]/80 font-normal max-w-md leading-relaxed">
            {stage === 'benchmark'
              ? `Tailored placement snapshot for ${branch.label} · ${selectedFocus.title}`
              : 'CSE/IT · ECE · EEE · Mechanical · Civil — three minimal questions.'}
          </p>

          {/* Ultra-Minimal Step Dots */}
          <div className="mt-6 inline-flex items-center gap-2 p-1 rounded-full bg-black/25 backdrop-blur-md border border-[#E6CCB2]/15">
            {[
              { id: 'branch' as Stage, label: '01 Branch' },
              { id: 'focus' as Stage, label: '02 Focus' },
              { id: 'track' as Stage, label: '03 Track' },
              { id: 'benchmark' as Stage, label: '04 Result' },
            ].map((item) => {
              const currentIdx = STAGE_ORDER.indexOf(stage);
              const itemIdx = STAGE_ORDER.indexOf(item.id);
              const isActive = stage === item.id;
              const isDone = itemIdx < currentIdx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStage(item.id)}
                  className={`px-3 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-medium tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#E6CCB2] text-[#231712] font-semibold shadow-sm'
                      : isDone
                      ? 'text-[#FFE600]/90 hover:bg-white/10'
                      : 'text-[#B8A392] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ══════════════ SINGLE-FOCUS SPACIOUS STAGE ══════════════ */}
        <div className="relative z-10 mt-12 sm:mt-14 max-w-5xl mx-auto min-h-[280px] flex flex-col items-center justify-center">
          {/* STAGE 1: BRANCH (Spacious 5-Column Vertical Glass Tiles) */}
          {stage === 'branch' && (
            <div className="w-full space-y-7 text-center">
              <p className="text-sm sm:text-base font-medium text-[#F5EBE0] tracking-wide">
                Which branch are you studying?
              </p>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-5">
                {BRANCHES.map((b, idx) => {
                  const Icon = b.icon;
                  const active = b.id === branchId;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleBranchSelect(b)}
                      className={`group relative text-left p-5 sm:p-6 rounded-3xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[148px] sm:min-h-[168px] overflow-hidden ${
                        idx === BRANCHES.length - 1 ? 'col-span-2 lg:col-span-1' : ''
                      } ${
                        active
                          ? 'bg-[#E6CCB2]/15 border-[#E6CCB2] text-white shadow-[0_16px_40px_-10px_rgba(212,163,115,0.28)] -translate-y-1'
                          : 'bg-white/[0.04] border-[#E6CCB2]/15 text-[#E6CCB2] hover:bg-white/[0.08] hover:border-[#E6CCB2]/45 hover:-translate-y-1'
                      }`}
                    >
                      {/* Top Row: Index + Icon */}
                      <div className="flex items-center justify-between w-full">
                        <span className="font-mono text-[10px] font-bold tracking-widest text-[#B8A392]">
                          0{idx + 1}
                        </span>
                        <span className="w-10 h-10 rounded-2xl bg-[#D4A373]/20 border border-[#D4A373]/25 text-[#FFE600] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>

                      {/* Bottom Row: Label + Subtitle */}
                      <div className="pt-5">
                        <span className="block text-sm sm:text-base font-semibold text-white">
                          {b.label}
                        </span>
                        <span className="block text-[11px] text-[#CBB8A6] mt-1 leading-snug">
                          {b.subtitle}
                        </span>
                      </div>

                      {/* Subtle Bottom Accent Bar */}
                      {active && (
                        <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#D4A373] via-[#FFE600] to-[#00F5D4]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STAGE 2: FOCUS (Spacious 2x2 Grid) */}
          {stage === 'focus' && (
            <div className="w-full space-y-7 text-center max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setStage('branch')}
                  className="text-[11px] text-[#CBB8A6] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{branch.short}</span>
                </button>
                <span className="text-[#D4A373]/40">·</span>
                <p className="text-sm sm:text-base font-medium text-[#F5EBE0]">
                  Pick your strongest domain
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {branch.focusOptions.map((opt, idx) => {
                  const active = opt.id === focusId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFocusSelect(opt.id)}
                      className={`text-left px-6 py-5 rounded-3xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? 'bg-[#E6CCB2]/15 border-[#E6CCB2] shadow-lg -translate-y-0.5'
                          : 'bg-white/[0.04] border-[#E6CCB2]/15 hover:bg-white/[0.09] hover:border-[#E6CCB2]/45 hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="block font-mono text-[10px] font-bold text-[#B8A392]">
                          0{idx + 1}
                        </span>
                        <div className="text-sm sm:text-[15px] font-semibold text-white">
                          {opt.title}
                        </div>
                        <div className="text-xs text-[#CBB8A6]">{opt.desc}</div>
                      </div>
                      {active && <CheckCircle2 className="h-4 w-4 text-[#FFE600] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STAGE 3: TRACK + "WANT TO SEE YOUR BENCHMARK?" PROMPT */}
          {stage === 'track' && (
            <div className="w-full space-y-7 text-center max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setStage('focus')}
                  className="text-[11px] text-[#CBB8A6] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{selectedFocus.title}</span>
                </button>
                <span className="text-[#D4A373]/40">·</span>
                <p className="text-sm sm:text-base font-medium text-[#F5EBE0]">
                  Choose your target track
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {branch.tracks.map((tr) => {
                  const active = tr.id === trackId;
                  return (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => handleTrackSelect(tr.id)}
                      className={`text-center px-6 py-6 rounded-3xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex flex-col items-center gap-1.5 ${
                        active
                          ? 'bg-[#E6CCB2]/15 border-[#E6CCB2] shadow-lg -translate-y-0.5'
                          : 'bg-white/[0.04] border-[#E6CCB2]/15 hover:bg-white/[0.09] hover:border-[#E6CCB2]/45 hover:-translate-y-0.5'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold text-white">
                        {tr.title}
                      </span>
                      <span className="text-[11px] font-medium text-[#FFE600]">
                        {tr.package}
                      </span>
                      <span className="text-[10px] text-[#CBB8A6] mt-0.5">{tr.desc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Benchmark Reveal Prompt */}
              <div className="pt-3 flex flex-col items-center gap-3">
                <p className="text-xs text-[#CBB8A6]">
                  {trackChosen
                    ? 'Ready — would you like to view your live benchmark?'
                    : 'Select a track above to preview your live benchmark.'}
                </p>
                <button
                  type="button"
                  onClick={() => setStage('benchmark')}
                  className="group px-7 py-3.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-bold text-xs sm:text-sm shadow-[0_14px_38px_rgba(255,230,0,0.28)] inline-flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-95 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Click here to reveal my benchmark</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          )}

          {/* STAGE 4: DEDICATED LUXURY BENCHMARK VIEW */}
          {stage === 'benchmark' && (
            <div className="w-full max-w-xl mx-auto">
              <div className="relative rounded-[2rem] bg-white/[0.06] backdrop-blur-2xl border border-[#E6CCB2]/30 p-7 sm:p-9 text-center shadow-[0_24px_70px_-15px_rgba(0,0,0,0.55)] space-y-6 overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

                {/* Profile Micro Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-medium text-[#E6CCB2]">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
                    {branch.label}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
                    {selectedFocus.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
                    {selectedTrack.package}
                  </span>
                </div>

                {/* Big Crisp Readiness Percentage */}
                <div className="space-y-2">
                  <div
                    className="font-heading font-black text-[#FFF9E9] leading-none drop-shadow-[0_10px_28px_rgba(255,230,0,0.2)]"
                    style={{ fontSize: 'clamp(3.6rem, 11vw, 5.5rem)' }}
                  >
                    {readinessScore}%
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/30 text-[#00F5D4] text-[11px] font-semibold">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{tierLabel}</span>
                  </div>

                  {/* Minimal Progress Track */}
                  <div className="max-w-xs mx-auto pt-2">
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D4A373] via-[#FFE600] to-[#00F5D4] transition-all duration-700"
                        style={{ width: `${readinessScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Top Recruiters */}
                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4A373]">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>Top {branch.short} Recruiters</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {branch.companies.map((c) => (
                      <span
                        key={c}
                        className="px-3 py-1 rounded-full bg-black/25 border border-[#E6CCB2]/15 text-[11px] font-medium text-[#FAF3EB]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/register"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-bold text-xs sm:text-sm shadow-[0_12px_32px_rgba(255,230,0,0.28)] inline-flex items-center justify-center gap-2 transition-transform active:scale-95"
                  >
                    <span>Unlock {branch.short} Roadmap &amp; Mocks</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#E6CCB2]/20 text-[#E6CCB2] font-medium text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Try again</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
