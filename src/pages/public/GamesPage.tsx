import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BatteryCharging,
  BrainCircuit,
  CheckCircle2,
  Coins,
  Flame,
  Gamepad2,
  Plane,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  CareerAviatorCanvas,
  type AviatorStats,
  type GameMode,
  type GameStatus,
} from '../../components/games/CareerAviatorCanvas';
import {
  AVIATOR_REVIVE_QUESTIONS,
  type ReviveQuestion,
} from '../../data/aviatorQuestions';

const BEST_INCOME_KEY = 'placement_pal_aviator_best_income';
const RAPID_FIRE_BEST_KEY = 'placement_pal_rapid_fire_best';
const QUIZ_SECONDS = 15;

const ROUND_LABELS = [
  'Round 1 · Aptitude Sky',
  'Round 2 · DSA Storm',
  'Round 3 · System Design Night',
  'Round 4 · Final Offer Horizon',
];

export default function GamesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode: GameMode = searchParams.get('mode') === 'chill' ? 'chill' : 'blitz';
  const [mode, setMode] = useState<GameMode>(initialMode);
  const [status, setStatus] = useState<GameStatus>(
    searchParams.get('mode') ? 'playing' : 'idle'
  );
  const [reviveSignal, setReviveSignal] = useState(0);
  const [restartSignal, setRestartSignal] = useState(0);

  const [stats, setStats] = useState<AviatorStats>({
    distance: 0,
    energy: 100,
    income: 0,
    round: 1,
    orbs: 0,
    shieldActive: false,
  });

  const [bestIncome, setBestIncome] = useState<number>(() => {
    const saved = localStorage.getItem(BEST_INCOME_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });
  const [rapidBest] = useState<number>(() => {
    const saved = localStorage.getItem(RAPID_FIRE_BEST_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isNewRecord, setIsNewRecord] = useState(false);

  // Revive Quiz state
  const [crashReason, setCrashReason] = useState<'obstacle' | 'energy'>('obstacle');
  const [revivesUsed, setRevivesUsed] = useState(0);
  const [usedQuestionIds, setUsedQuestionIds] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<ReviveQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizResult, setQuizResult] = useState<'pending' | 'correct' | 'wrong' | 'timeout'>('pending');
  const [timeLeft, setTimeLeft] = useState(QUIZ_SECONDS);

  const roundLabel = useMemo(() => {
    const idx = Math.min(stats.round - 1, ROUND_LABELS.length - 1);
    return ROUND_LABELS[idx];
  }, [stats.round]);

  const updateBestScore = useCallback(
    (income: number) => {
      if (income > bestIncome) {
        setBestIncome(income);
        setIsNewRecord(true);
        localStorage.setItem(BEST_INCOME_KEY, String(income));
      }
    },
    [bestIncome]
  );

  const pickNextQuestion = useCallback((): ReviveQuestion => {
    const pool = AVIATOR_REVIVE_QUESTIONS.filter(
      (q) => !usedQuestionIds.includes(q.id)
    );
    const source = pool.length > 0 ? pool : AVIATOR_REVIVE_QUESTIONS;
    const picked = source[Math.floor(Math.random() * source.length)];
    setUsedQuestionIds((prev) =>
      pool.length > 0 ? [...prev, picked.id] : [picked.id]
    );
    return picked;
  }, [usedQuestionIds]);

  const handleStart = (chosenMode: GameMode) => {
    setMode(chosenMode);
    setRevivesUsed(0);
    setIsNewRecord(false);
    setRestartSignal((s) => s + 1);
    setStats({
      distance: 0,
      energy: 100,
      income: 0,
      round: 1,
      orbs: 0,
      shieldActive: false,
    });
    setStatus('playing');
  };

  const handleBackToHub = () => {
    setSearchParams({});
    setStatus('idle');
  };

  const handleCrash = useCallback(
    (reason: 'obstacle' | 'energy', finalStats: AviatorStats) => {
      updateBestScore(finalStats.income);
      setCrashReason(reason);
      setActiveQuestion(pickNextQuestion());
      setSelectedOption(null);
      setQuizResult('pending');
      setTimeLeft(QUIZ_SECONDS);
      setStatus('paused_quiz');
    },
    [pickNextQuestion, updateBestScore]
  );

  // Countdown timer during Revive Quiz
  useEffect(() => {
    if (status !== 'paused_quiz' || quizResult !== 'pending') return;
    if (timeLeft <= 0) {
      setQuizResult('timeout');
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [status, quizResult, timeLeft]);

  const handleAnswerOption = (idx: number) => {
    if (!activeQuestion || quizResult !== 'pending') return;
    setSelectedOption(idx);
    if (idx === activeQuestion.correctIndex) {
      setQuizResult('correct');
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#FFE600', '#00F5D4', '#9B5DE5'],
      });
    } else {
      setQuizResult('wrong');
    }
  };

  const handleRevivePlane = () => {
    setRevivesUsed((r) => r + 1);
    setReviveSignal((s) => s + 1);
    setStatus('playing');
  };

  const handleFinishRun = () => {
    updateBestScore(stats.income);
    setStatus('gameover');
  };

  const energyColor =
    stats.energy > 55
      ? 'bg-[#00F5D4]'
      : stats.energy > 25
      ? 'bg-[#FFE600]'
      : 'bg-[#FF3B3B]';

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0B0D12] font-sans select-none">
      {/* 3D Three.js Canvas (live animated backdrop behind hub & active during play) */}
      <CareerAviatorCanvas
        mode={mode}
        status={status}
        reviveSignal={reviveSignal}
        restartSignal={restartSignal}
        onStatsUpdate={setStats}
        onCrash={handleCrash}
      />

      {/* ══════════════ UNIQUE 2-GAME ARCADE HUB (status === 'idle') ══════════════ */}
      {status === 'idle' && (
        <div
          className="absolute inset-0 z-30 overflow-y-auto flex flex-col"
          style={{
            background:
              'radial-gradient(ellipse 85% 60% at 50% 18%, rgba(74,45,32,0.88) 0%, rgba(34,22,17,0.94) 55%, rgba(16,10,7,0.97) 100%)',
          }}
        >
          {/* Ambient Glows */}
          <div className="pointer-events-none fixed -top-24 left-1/4 w-96 h-96 rounded-full bg-[#FFE600]/10 blur-[130px]" />
          <div className="pointer-events-none fixed -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#00F5D4]/10 blur-[130px]" />

          {/* Top Bar */}
          <header className="relative z-10 flex items-center justify-between px-4 sm:px-8 pt-5 sm:pt-7 max-w-6xl mx-auto w-full">
            <Link
              to="/"
              className="px-4 py-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-[#ebdcc5]/15 text-xs font-bold text-[#ebdcc5] inline-flex items-center gap-2 transition-transform active:scale-95"
            >
              <ArrowLeft className="h-4 w-4 text-[#FFE600]" />
              <span>Back to Home</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600]/15 border border-[#FFE600]/30 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-[#FFE600]">
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>2 Games Available</span>
            </div>
          </header>

          {/* Main Hub Stage */}
          <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-10 max-w-6xl mx-auto w-full">
            {/* Giant Aviator-Style Background Heading */}
            <div className="text-center mb-8 sm:mb-11 relative select-none">
              <span className="font-heading text-[11px] sm:text-xs font-black uppercase tracking-[0.42em] text-[#d4a36a] block mb-1">
                Placement Pal
              </span>
              <h1
                className="font-heading font-black uppercase text-[#FFF9E9] tracking-[0.04em] leading-[0.86] drop-shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
                style={{ fontSize: 'clamp(3.2rem, 11vw, 7.2rem)' }}
              >
                ARCADE
              </h1>
              <p className="mt-3 text-xs sm:text-sm text-[#ebdcc5]/75 max-w-md mx-auto font-normal">
                Choose your challenge — fly through placement skies or swipe through rapid-fire interview flags.
              </p>
            </div>

            {/* 2 Premium Interactive Game Selector Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7 w-full">
              {/* ── GAME 01: CAREER AVIATOR 3D ── */}
              <div className="group relative rounded-[2.25rem] p-6 sm:p-8 border border-[#FFE600]/35 bg-gradient-to-br from-[#2c1d16]/90 via-[#1f1410]/92 to-[#140d0a]/95 backdrop-blur-2xl shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)] flex flex-col justify-between gap-6 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-[#FFE600]/80 hover:shadow-[0_32px_90px_-18px_rgba(255,230,0,0.2)]">
                {/* Glow & Watermark */}
                <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#FFE600]/15 blur-3xl group-hover:bg-[#FFE600]/25 transition-colors duration-500" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 right-5 font-heading font-black text-[7rem] leading-none text-[#FFE600]/[0.06] select-none"
                >
                  01
                </span>

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shadow-[0_12px_28px_rgba(255,230,0,0.3)] -rotate-3 group-hover:rotate-3 group-hover:scale-105 transition-transform duration-300">
                    <Plane className="h-7 w-7" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/10 text-[10px] font-black uppercase tracking-wider text-[#00F5D4]">
                      3D Flight
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FFE600]/15 border border-[#FFE600]/30 text-[10px] font-black text-[#FFE600] flex items-center gap-1">
                      <Award className="h-3 w-3" />
                      Best: ₹{bestIncome}
                    </span>
                  </div>
                </div>

                {/* Copy & Feature Chips */}
                <div className="relative z-10 space-y-3">
                  <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#FFF9E9] tracking-tight">
                    Career Aviator
                  </h2>
                  <p className="text-xs sm:text-sm text-[#d5c3b3] leading-relaxed font-normal max-w-md">
                    Pilot your sculpted 3D jet across Aptitude, DSA &amp; System Design skies. Collect Skill Orbs for{' '}
                    <strong className="text-[#FFE600]">₹25 income each</strong> and answer quick quizzes to revive mid-flight!
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-[#ebdcc5]">
                      <Coins className="h-3.5 w-3.5 text-[#FFE600]" />
                      ₹25 / Orb
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-[#ebdcc5]">
                      <BrainCircuit className="h-3.5 w-3.5 text-[#00F5D4]" />
                      Quiz-to-Revive
                    </span>
                  </div>
                </div>

                {/* Dual Mode Launch Buttons */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleStart('blitz')}
                    className="py-3.5 px-5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-xs sm:text-sm shadow-[0_12px_30px_rgba(255,230,0,0.28)] flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Flame className="h-4 w-4" />
                    <span>Play Blitz Mode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStart('chill')}
                    className="py-3.5 px-5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-[#FFF9E9] border border-[#ebdcc5]/20 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 text-[#00F5D4]" />
                    <span>Chill Flight</span>
                  </button>
                </div>
              </div>

              {/* ── GAME 02: 60-SECOND RAPID-FIRE SWIPE ── */}
              <Link
                to="/rapid-fire"
                className="group relative rounded-[2.25rem] p-6 sm:p-8 border border-[#00F5D4]/30 bg-gradient-to-br from-[#0e2a26]/90 via-[#15201e]/92 to-[#140d0a]/95 backdrop-blur-2xl shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)] flex flex-col justify-between gap-6 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-[#00F5D4]/80 hover:shadow-[0_32px_90px_-18px_rgba(0,245,212,0.2)]"
              >
                {/* Glow & Watermark */}
                <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#00F5D4]/15 blur-3xl group-hover:bg-[#00F5D4]/25 transition-colors duration-500" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 right-5 font-heading font-black text-[7rem] leading-none text-[#00F5D4]/[0.06] select-none"
                >
                  02
                </span>

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#00F5D4] text-[#053B34] flex items-center justify-center shadow-[0_12px_28px_rgba(0,245,212,0.28)] rotate-3 group-hover:-rotate-3 group-hover:scale-105 transition-transform duration-300">
                    <Zap className="h-7 w-7 fill-current" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/[0.08] border border-white/10 text-[10px] font-black uppercase tracking-wider text-[#FFE600]">
                      60s Blitz
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/30 text-[10px] font-black text-[#00F5D4] flex items-center gap-1">
                      <Trophy className="h-3 w-3" />
                      Best: {rapidBest}
                    </span>
                  </div>
                </div>

                {/* Copy & Feature Chips */}
                <div className="relative z-10 space-y-3">
                  <h2 className="font-heading text-2xl sm:text-3xl font-black text-[#FFF9E9] tracking-tight">
                    Rapid-Fire Swipe
                  </h2>
                  <p className="text-xs sm:text-sm text-[#c8dbd7] leading-relaxed font-normal max-w-md">
                    Tinder-style interview speed test! Swipe{' '}
                    <strong className="text-[#FF7E7E]">Left for Red Flags</strong> and{' '}
                    <strong className="text-[#00F5D4]">Right for Green Flags</strong> across IT, Core &amp; HR cards in 60 seconds.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-[#ebdcc5]">
                      <ThumbsDown className="h-3.5 w-3.5 text-[#FF6B6B]" />
                      Red Flag
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-[#ebdcc5]">
                      <ThumbsUp className="h-3.5 w-3.5 text-[#00F5D4]" />
                      Green Flag
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-[#FFE600]">
                      IT · CORE · HR
                    </span>
                  </div>
                </div>

                {/* Launch Button */}
                <div className="relative z-10 pt-1">
                  <div className="w-full py-3.5 px-6 rounded-full bg-[#00F5D4] group-hover:bg-[#00d9bc] text-[#053B34] font-black text-xs sm:text-sm shadow-[0_12px_30px_rgba(0,245,212,0.28)] flex items-center justify-center gap-2 transition-all">
                    <span>Start 60s Swipe Challenge</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </div>
          </main>
        </div>
      )}

      {/* ══════════════ ACTIVE GAME HUD (when playing Career Aviator) ══════════════ */}
      {status !== 'idle' && (
        <header className="absolute top-0 inset-x-0 z-20 p-3 sm:p-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-none">
          <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={handleBackToHub}
              className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#1A1A1A]/85 hover:bg-[#1A1A1A] text-white text-xs font-bold backdrop-blur-md border border-white/15 flex items-center gap-1.5 sm:gap-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-[#FFE600]" />
              <span>All Games</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 dark:bg-[#141822]/85 backdrop-blur-md border border-[#CDC7AA]/50 dark:border-white/15 shadow-md">
              <Plane className="h-4 w-4 text-[#9B5DE5]" />
              <span className="text-xs font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                {roundLabel}
              </span>
            </div>
          </div>

          {/* Live Stats Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pointer-events-auto">
            <div className="px-4 py-2 rounded-2xl bg-[#1A1A1A]/90 text-white backdrop-blur-md border border-[#FFE600]/40 shadow-lg flex items-center gap-2.5">
              <Trophy className="h-4 w-4 text-[#FFE600]" />
              <div>
                <span className="block text-[9px] uppercase tracking-wider text-[#CDC7AA] font-bold">
                  Income (₹25/orb)
                </span>
                <span className="font-heading text-sm sm:text-base font-black text-[#FFE600]">
                  ₹{stats.income}
                </span>
              </div>
            </div>

            <div className="px-4 py-2 rounded-2xl bg-white/90 dark:bg-[#141822]/90 backdrop-blur-md border border-[#CDC7AA]/50 dark:border-white/15 shadow-lg min-w-[140px] sm:min-w-[170px]">
              <div className="flex items-center justify-between text-[10px] font-black text-[#1E1C10] dark:text-[#F5F0E1] mb-1">
                <span className="flex items-center gap-1">
                  <BatteryCharging className="h-3.5 w-3.5 text-[#00BFA5]" />
                  ENERGY
                </span>
                <span>{stats.energy}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-150 ${energyColor}`}
                  style={{ width: `${stats.energy}%` }}
                />
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#141822]/90 backdrop-blur-md border border-[#CDC7AA]/50 dark:border-white/15 shadow-lg">
              <Sparkles className="h-4 w-4 text-[#9B5DE5]" />
              <span className="text-xs font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                {stats.orbs} Skills
              </span>
              {stats.shieldActive && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-[#00F5D4]/20 text-[#006B5B] dark:text-[#00F5D4] text-[10px] font-black flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Shield
                </span>
              )}
            </div>

            <div className="px-3.5 py-2 rounded-2xl bg-[#FFE600] text-[#1A1A1A] shadow-lg border border-[#1A1A1A]/10 flex items-center gap-1.5">
              <Award className="h-4 w-4" />
              <span className="text-xs font-black">Best: ₹{bestIncome}</span>
            </div>
          </div>
        </header>
      )}

      {/* ══════════════ REVIVE QUIZ MODAL ══════════════ */}
      {status === 'paused_quiz' && activeQuestion && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
          <div className="max-w-lg w-full my-auto bg-[#FFF9E9] dark:bg-[#141822] rounded-3xl p-5 sm:p-8 shadow-2xl border-2 border-[#FFE600] space-y-4 sm:space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-[#FF3B3B]/15 text-[#FF3B3B] flex items-center justify-center">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-black uppercase tracking-wider text-[#FF3B3B]">
                    {crashReason === 'obstacle' ? 'Obstacle Hit!' : 'Energy Depleted!'}
                  </span>
                  <h2 className="font-heading text-lg sm:text-xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                    Answer to Revive Your Flight!
                  </h2>
                </div>
              </div>

              {quizResult === 'pending' && (
                <div
                  className={`px-3 py-1.5 rounded-full font-mono text-xs font-black flex items-center gap-1.5 ${
                    timeLeft <= 5
                      ? 'bg-[#FF3B3B] text-white animate-pulse'
                      : 'bg-[#1A1A1A] text-[#FFE600]'
                  }`}
                >
                  <Timer className="h-3.5 w-3.5" />
                  <span>{timeLeft}s</span>
                </div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#1E2332] border border-[#CDC7AA]/50 dark:border-white/10 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#9B5DE5]/15 text-[#9B5DE5] text-[10px] font-black uppercase">
                {activeQuestion.category}
              </span>
              <p className="text-sm sm:text-base font-bold text-[#1E1C10] dark:text-[#F5F0E1] leading-snug">
                {activeQuestion.question}
              </p>
            </div>

            <div className="space-y-2.5">
              {activeQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === activeQuestion.correctIndex;
                let style =
                  'bg-white dark:bg-[#1E2332] border-[#CDC7AA]/60 dark:border-white/10 hover:border-[#FFE600] text-[#1E1C10] dark:text-[#F5F0E1]';

                if (quizResult !== 'pending') {
                  if (isCorrect) {
                    style =
                      'bg-[#00F5D4]/20 border-[#00BFA5] text-[#00594C] dark:text-[#00F5D4]';
                  } else if (isSelected && !isCorrect) {
                    style =
                      'bg-[#FF3B3B]/15 border-[#FF3B3B] text-[#BA1A1A] dark:text-[#FF8A8A]';
                  } else {
                    style =
                      'bg-white/50 dark:bg-[#1E2332]/50 border-transparent opacity-60 text-[#7C775F]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={quizResult !== 'pending'}
                    onClick={() => handleAnswerOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border-2 text-xs sm:text-sm font-bold transition-all flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <span>
                      <span className="inline-block w-5 font-black opacity-60">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </span>
                    {quizResult !== 'pending' && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 text-[#00BFA5] shrink-0" />
                    )}
                    {quizResult !== 'pending' && isSelected && !isCorrect && (
                      <XCircle className="h-4 w-4 text-[#FF3B3B] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {quizResult !== 'pending' && (
              <div className="space-y-3 pt-1">
                <div
                  className={`p-3.5 rounded-2xl text-xs font-semibold leading-relaxed ${
                    quizResult === 'correct'
                      ? 'bg-[#00F5D4]/15 text-[#006B5B] dark:text-[#00F5D4]'
                      : 'bg-[#FF3B3B]/10 text-[#BA1A1A] dark:text-[#FF8A8A]'
                  }`}
                >
                  {quizResult === 'correct'
                    ? `Correct! ${activeQuestion.explanation}`
                    : quizResult === 'timeout'
                    ? `Time's up! ${activeQuestion.explanation}`
                    : `Not quite! ${activeQuestion.explanation}`}
                </div>

                {quizResult === 'correct' ? (
                  <button
                    type="button"
                    onClick={handleRevivePlane}
                    className="w-full py-3.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Revive with 75% Energy &amp; Shield!</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishRun}
                    className="w-full py-3.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-black text-sm shadow-lg transition-transform active:scale-95 cursor-pointer"
                  >
                    View Final Income Summary
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══════════════ GAME OVER SUMMARY ══════════════ */}
      {status === 'gameover' && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/55 backdrop-blur-md">
          <div className="max-w-md w-full bg-[#FFF9E9] dark:bg-[#141822] rounded-3xl p-7 sm:p-8 shadow-2xl border-2 border-[#FFE600] text-center space-y-5">
            {isNewRecord && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#1A1A1A] text-[11px] font-black uppercase tracking-wider shadow-sm">
                <Trophy className="h-3.5 w-3.5" /> New Personal Best!
              </span>
            )}

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#7C775F] dark:text-[#8F8875]">
                Total Income Earned
              </p>
              <div className="font-heading text-4xl sm:text-5xl font-black text-[#1E1C10] dark:text-[#FFE600] mt-1">
                ₹{stats.income}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-white dark:bg-[#1E2332] border border-[#CDC7AA]/40 dark:border-white/10">
                <div className="text-[10px] font-bold text-[#7C775F] dark:text-[#8F8875]">
                  Distance
                </div>
                <div className="font-heading text-base font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                  {stats.distance}m
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-[#1E2332] border border-[#CDC7AA]/40 dark:border-white/10">
                <div className="text-[10px] font-bold text-[#7C775F] dark:text-[#8F8875]">
                  Skills
                </div>
                <div className="font-heading text-base font-black text-[#00BFA5]">
                  {stats.orbs}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-[#1E2332] border border-[#CDC7AA]/40 dark:border-white/10">
                <div className="text-[10px] font-bold text-[#7C775F] dark:text-[#8F8875]">
                  Revives
                </div>
                <div className="font-heading text-base font-black text-[#9B5DE5]">
                  {revivesUsed}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleStart(mode)}
                className="flex-1 py-3.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Fly Again</span>
              </button>
              <button
                type="button"
                onClick={handleBackToHub}
                className="flex-1 py-3.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
              >
                <span>All Games</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
