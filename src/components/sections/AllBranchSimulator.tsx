import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Coffee,
  Cpu,
  Cog,
  Compass,
  Code2,
  Zap,
  Sparkles,
  Building2,
} from 'lucide-react';

type BranchKey = 'cse' | 'ece' | 'eee' | 'mech' | 'civil';

interface BranchConfig {
  id: BranchKey;
  label: string;
  short: string;
  subtitle: string;
  icon: typeof Code2;
  accent: string;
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
    desc: string;
    boost: number;
  }[];
}

const BRANCHES: BranchConfig[] = [
  {
    id: 'cse',
    label: 'CSE / IT',
    short: 'CSE/IT',
    subtitle: 'Software, AI, Cloud & Product',
    icon: Code2,
    accent: 'from-[#D4A373] to-[#FFE600]',
    focusOptions: [
      { id: 'dsa', title: 'DSA & Problem Solving', desc: '150+ LeetCode, Trees, Graphs & DP', boost: 28 },
      { id: 'fullstack', title: 'Fullstack & Cloud', desc: 'React, Node/Python, SQL & Docker', boost: 24 },
      { id: 'ai', title: 'AI / ML & Data', desc: 'PyTorch, LLMs, Pandas & Feature Engg', boost: 26 },
      { id: 'starter', title: 'Building Foundations', desc: 'Starting OOP, Git & Core CS', boost: 16 },
    ],
    companies: ['Atlassian', 'Google India', 'Razorpay', 'PhonePe'],
    tracks: [
      { id: 'product', title: 'Product SDE (₹16–32 LPA)', desc: 'High-scale systems & DSA rounds', boost: 18 },
      { id: 'startup', title: 'Fast-Growth Startup (₹10–18 LPA)', desc: 'Fullstack shipping & ownership', boost: 16 },
      { id: 'mnc', title: 'Global Tech MNC (₹7–14 LPA)', desc: 'Aptitude, CS Core & Coding', boost: 14 },
    ],
  },
  {
    id: 'ece',
    label: 'ECE',
    short: 'ECE',
    subtitle: 'VLSI, Embedded, IoT & Telecom',
    icon: Cpu,
    accent: 'from-[#D4A373] to-[#00F5D4]',
    focusOptions: [
      { id: 'vlsi', title: 'VLSI & Digital Design', desc: 'Verilog, SystemVerilog, CMOS & Timing', boost: 28 },
      { id: 'embedded', title: 'Embedded & Firmware', desc: 'Embedded C, RTOS, ARM & Microcontrollers', boost: 26 },
      { id: 'signals', title: 'Signals & Comm Systems', desc: 'MATLAB, DSP, RF & 5G Fundamentals', boost: 22 },
      { id: 'starter', title: 'Core + IT Hybrid', desc: 'Basic C/Python & Circuit Theory', boost: 17 },
    ],
    companies: ['Qualcomm', 'Texas Instruments', 'Intel', 'Bosch'],
    tracks: [
      { id: 'semicon', title: 'Core Semiconductor (₹14–28 LPA)', desc: 'ASIC, RTL & Embedded R&D', boost: 18 },
      { id: 'automotive', title: 'Automotive Electronics (₹8–15 LPA)', desc: 'ECU, CAN bus & IoT systems', boost: 16 },
      { id: 'hybrid', title: 'Tech + Core Dual Track (₹7–14 LPA)', desc: 'Software + Hardware roles', boost: 14 },
    ],
  },
  {
    id: 'eee',
    label: 'EEE',
    short: 'EEE',
    subtitle: 'Power Systems, EV, PLC & Control',
    icon: Zap,
    accent: 'from-[#E6CCB2] to-[#FFE600]',
    focusOptions: [
      { id: 'power', title: 'Power & Smart Grids', desc: 'Power Electronics, Switchgear & Machines', boost: 27 },
      { id: 'automation', title: 'PLC, SCADA & Automation', desc: 'Industrial Control, Ladder Logic & HMI', boost: 26 },
      { id: 'ev', title: 'EV & Battery Systems', desc: 'BMS, Motor Drives & Simulink', boost: 25 },
      { id: 'starter', title: 'Core Fundamentals', desc: 'Circuit Analysis, Machines & Aptitude', boost: 17 },
    ],
    companies: ['Schneider Electric', 'ABB', 'Siemens', 'Tata Power'],
    tracks: [
      { id: 'core_mnc', title: 'Core Energy & EV (₹9–18 LPA)', desc: 'R&D, Drives & Grid Engineering', boost: 18 },
      { id: 'psu', title: 'PSU & Industrial (₹10–16 LPA)', desc: 'GATE-aligned Core & Plant Ops', boost: 16 },
      { id: 'analytics', title: 'Energy Tech & IT (₹7–12 LPA)', desc: 'Automation + Data Analytics', boost: 14 },
    ],
  },
  {
    id: 'mech',
    label: 'Mechanical',
    short: 'MECH',
    subtitle: 'CAD/FEA, Thermal, Robotics & Auto',
    icon: Cog,
    accent: 'from-[#DDB892] to-[#FF9F68]',
    focusOptions: [
      { id: 'cad', title: 'CAD / CAM & FEA', desc: 'SolidWorks, ANSYS, GD&T & Tolerance', boost: 27 },
      { id: 'thermal', title: 'Thermal & Fluid Systems', desc: 'CFD, HVAC, IC Engines & Thermodynamics', boost: 24 },
      { id: 'robotics', title: 'Mechatronics & Manufacturing', desc: 'CNC, Six Sigma, Lean & Robotics', boost: 26 },
      { id: 'starter', title: 'Design & Core Basics', desc: 'SOM, TOM & Engineering Drawing', boost: 16 },
    ],
    companies: ['Tata Motors', 'Mahindra', 'L&T', 'Mercedes-Benz R&D'],
    tracks: [
      { id: 'auto_rd', title: 'Automotive & Aerospace R&D (₹9–18 LPA)', desc: 'Design, Simulation & Testing', boost: 18 },
      { id: 'manufacturing', title: 'Core Manufacturing & GET (₹6–12 LPA)', desc: 'Production, Quality & Supply Chain', boost: 15 },
      { id: 'digital_twin', title: 'Digital Twin & PLM Tech (₹8–14 LPA)', desc: 'CAD Automation + Python', boost: 15 },
    ],
  },
  {
    id: 'civil',
    label: 'Civil',
    short: 'CIVIL',
    subtitle: 'Structural, BIM, Infra & Project Mgmt',
    icon: Compass,
    accent: 'from-[#E6CCB2] to-[#00F5D4]',
    focusOptions: [
      { id: 'structural', title: 'Structural & BIM Design', desc: 'STAAD.Pro, ETABS, Revit & RCC', boost: 27 },
      { id: 'infra', title: 'Highway, Geo & Survey', desc: 'AutoCAD Civil 3D, Geotech & Surveying', boost: 24 },
      { id: 'pm', title: 'Estimation & Construction PM', desc: 'BOQ, Primavera, Quantity Surveying', boost: 26 },
      { id: 'starter', title: 'Core Civil Foundations', desc: 'SOM, Concrete Tech & IS Codes', boost: 16 },
    ],
    companies: ['L&T Construction', 'Tata Projects', 'AECOM', 'Shapoorji Pallonji'],
    tracks: [
      { id: 'infra_mnc', title: 'Global Infra & BIM (₹8–16 LPA)', desc: 'Structural Consulting & Smart Cities', boost: 18 },
      { id: 'site_get', title: 'Core Construction GET (₹6–11 LPA)', desc: 'Execution, Planning & QA/QC', boost: 15 },
      { id: 'psu_eng', title: 'PSU & Gov Infra (₹9–15 LPA)', desc: 'Technical Core + Aptitude', boost: 16 },
    ],
  },
];

export function AllBranchSimulator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [branchId, setBranchId] = useState<BranchKey>('ece');
  const [focusId, setFocusId] = useState<string>('vlsi');
  const [trackId, setTrackId] = useState<string>('semicon');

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

  const handleBranchSelect = (b: BranchConfig) => {
    setBranchId(b.id);
    setFocusId(b.focusOptions[0].id);
    setTrackId(b.tracks[0].id);
  };

  const readinessScore = useMemo(() => {
    const base = 46;
    return Math.min(98, base + selectedFocus.boost + selectedTrack.boost);
  }, [selectedFocus, selectedTrack]);

  const tierLabel =
    readinessScore >= 88
      ? 'Core + Tech Elite Ready'
      : readinessScore >= 76
      ? 'Interview Shortlist Ready'
      : 'Foundation Builder';

  return (
    <section className="py-16 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full">
      {/* Coffee-Themed Glassmorphic Container */}
      <div className="relative rounded-[2.25rem] overflow-hidden border border-[#D4A373]/35 dark:border-[#D4A373]/25 bg-gradient-to-br from-[#231712] via-[#2F1F18] to-[#1A110D] text-[#FAF3EB] shadow-[0_24px_70px_-15px_rgba(35,23,18,0.55)] p-6 sm:p-10 lg:p-12">
        {/* Warm Coffee & Caramel Ambient Glass Orbs */}
        <div className="absolute -top-24 -left-20 w-80 h-80 bg-[#D4A373]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 right-10 w-96 h-96 bg-[#FFE600]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#9C6644]/15 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6CCB2]/50 to-transparent pointer-events-none" />

        {/* Top Header Row */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E6CCB2]/15">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#E6CCB2]/25 text-[11px] font-black uppercase tracking-wider text-[#E6CCB2]">
              <Coffee className="h-3.5 w-3.5 text-[#D4A373]" />
              <span>All-Branch Core + IT Placement Simulator</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-black tracking-tight text-white">
              Simulate Your <span className="text-[#E6CCB2]">Core &amp; Tech</span> Readiness
            </h2>
            <p className="text-xs sm:text-sm text-[#D5C3B3] font-medium">
              Built for <strong className="text-white">CSE/IT, ECE, EEE, Mechanical &amp; Civil</strong> — pick your branch, core focus, and target track in 3 clicks.
            </p>
          </div>

          {/* 3-Step Glass Pill Switcher */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-black/30 backdrop-blur-xl border border-[#E6CCB2]/20 self-start lg:self-auto">
            {[
              { n: 1 as const, label: '1. Branch' },
              { n: 2 as const, label: '2. Core Focus' },
              { n: 3 as const, label: '3. Track' },
            ].map((s) => (
              <button
                key={s.n}
                type="button"
                onClick={() => setStep(s.n)}
                className={`px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer ${
                  step === s.n
                    ? 'bg-[#E6CCB2] text-[#231712] shadow-md'
                    : 'text-[#D5C3B3] hover:text-white hover:bg-white/10'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Simulator Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
          {/* Left Interactive Step Area */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-[#D4A373]/20 border border-[#D4A373]/30 text-[10px] font-black uppercase tracking-wider text-[#E6CCB2]">
                Step {step} of 3
              </span>
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s))}
                  className="text-xs font-black text-[#E6CCB2] hover:text-[#FFE600] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Next step</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-[#D5C3B3] hover:text-white cursor-pointer"
                >
                  Change Branch
                </button>
              )}
            </div>

            {/* STEP 1: ENGINEERING BRANCH */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-black text-white">
                  Which engineering branch are you from?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {BRANCHES.map((b) => {
                    const Icon = b.icon;
                    const active = b.id === branchId;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          handleBranchSelect(b);
                          setStep(2);
                        }}
                        className={`group text-left p-4 rounded-2xl backdrop-blur-md border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                          active
                            ? 'bg-white/15 border-[#E6CCB2] shadow-[0_8px_30px_rgba(212,163,115,0.2)]'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-[#D4A373]/50'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${b.accent} text-[#1A110D] flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-heading font-black text-sm text-white">
                              {b.label}
                            </span>
                            {active && <CheckCircle2 className="h-4 w-4 text-[#FFE600] shrink-0" />}
                          </div>
                          <p className="text-[11px] text-[#D5C3B3] mt-0.5 truncate">
                            {b.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: CORE / TECH FOCUS */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-black text-white">
                  What is your strongest <span className="text-[#E6CCB2]">{branch.label}</span> domain?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {branch.focusOptions.map((opt) => {
                    const active = opt.id === focusId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setFocusId(opt.id);
                          setStep(3);
                        }}
                        className={`text-left p-4 rounded-2xl backdrop-blur-md border transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-white/15 border-[#E6CCB2] shadow-lg'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-[#D4A373]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-heading font-black text-sm text-white">
                            {opt.title}
                          </span>
                          {active && <CheckCircle2 className="h-4 w-4 text-[#FFE600] shrink-0" />}
                        </div>
                        <p className="text-[11px] text-[#D5C3B3] mt-1 leading-relaxed">
                          {opt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: TARGET TRACK */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-black text-white">
                  Pick your target <span className="text-[#E6CCB2]">{branch.label}</span> placement track
                </h3>
                <div className="space-y-3">
                  {branch.tracks.map((tr) => {
                    const active = tr.id === trackId;
                    return (
                      <button
                        key={tr.id}
                        type="button"
                        onClick={() => setTrackId(tr.id)}
                        className={`w-full text-left p-4 rounded-2xl backdrop-blur-md border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                          active
                            ? 'bg-white/15 border-[#E6CCB2] shadow-lg'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-[#D4A373]/50'
                        }`}
                      >
                        <div>
                          <div className="font-heading font-black text-sm text-white">
                            {tr.title}
                          </div>
                          <p className="text-[11px] text-[#D5C3B3] mt-0.5">{tr.desc}</p>
                        </div>
                        {active && <CheckCircle2 className="h-5 w-5 text-[#FFE600] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom Selection Summary Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-[#B8A392] font-bold">Your profile:</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-black text-[#FFE600]">
                {branch.label}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-bold text-[#FAF3EB]">
                {selectedFocus.title}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-bold text-[#E6CCB2]">
                {selectedTrack.title.split('(')[0].trim()}
              </span>
            </div>
          </div>

          {/* Right Premium Glassmorphic Benchmark Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-[#E6CCB2]/30 p-6 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#D4A373]">
                    Live Branch Benchmark
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="font-heading text-5xl font-black text-white">
                      {readinessScore}%
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#00F5D4]/20 border border-[#00F5D4]/30 text-[#00F5D4] text-[11px] font-black">
                      {tierLabel}
                    </span>
                  </div>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shadow-lg shrink-0">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>

              {/* Top Recruiters for Selected Branch */}
              <div className="p-4 rounded-2xl bg-black/25 border border-white/10 space-y-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#E6CCB2]">
                  <Building2 className="h-3.5 w-3.5 text-[#D4A373]" />
                  <span>Top {branch.short} Recruiters</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {branch.companies.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[11px] font-bold border border-white/10"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-[#D5C3B3] leading-relaxed pt-1">
                  Tailored <strong className="text-white">{branch.label}</strong> mock interviews, ATS keyword checks &amp; core skill roadmaps ready for{' '}
                  <span className="text-[#FFE600] font-bold">{selectedFocus.title}</span>.
                </p>
              </div>

              <Link
                to="/register"
                className="w-full py-3.5 px-5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <span>Unlock {branch.short} Roadmap &amp; Mocks</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
