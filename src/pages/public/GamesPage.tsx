import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  Award,
  BatteryCharging,
  BrainCircuit,
  CheckCircle2,
  Flame,
  Plane,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  XCircle,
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
const QUIZ_SECONDS = 15;

const ROUND_LABELS = [
  'Round 1 · Aptitude Sky',
  'Round 2 · DSA Storm',
  'Round 3 · System Design Night',
  'Round 4 · Final Offer Horizon',
];

export default function GamesPage() {
  const [searchParams] = useSearchParams();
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
      {/* 3D Three.js Canvas */}
      <CareerAviatorCanvas
        mode={mode}
        status={status}
        reviveSignal={reviveSignal}
        restartSignal={restartSignal}
        onStatsUpdate={setStats}
        onCrash={handleCrash}
      />

      {/* Top HUD Bar */}
      <header className="absolute top-0 inset-x-0 z-20 p-3 sm:p-6 flex flex-wrap items-center justify-between gap-2 sm:gap-3 pointer-events-none">
        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
          <Link
            to="/"
            className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#1A1A1A]/85 hover:bg-[#1A1A1A] text-white text-xs font-bold backdrop-blur-md border border-white/15 flex items-center gap-1.5 sm:gap-2 shadow-lg transition-transform active:scale-95"
          >
            <ArrowLeft className="h-4 w-4 text-[#FFE600]" />
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Home</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 dark:bg-[#141822]/85 backdrop-blur-md border border-[#CDC7AA]/50 dark:border-white/15 shadow-md">
            <Plane className="h-4 w-4 text-[#9B5DE5]" />
            <span className="text-xs font-black text-[#1E1C10] dark:text-[#F5F0E1]">
              {roundLabel}
            </span>
          </div>
        </div>

        {/* Live Stats Pills */}
        <div className="flex flex-wrap items-center gap-2.5 pointer-events-auto">
          {/* Income Meter */}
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

          {/* Energy Bar */}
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

          {/* Orbs & Shield */}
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

          {/* Best Score */}
          <div className="px-3.5 py-2 rounded-2xl bg-[#FFE600] text-[#1A1A1A] shadow-lg border border-[#1A1A1A]/10 flex items-center gap-1.5">
            <Award className="h-4 w-4" />
            <span className="text-xs font-black">Best: ₹{bestIncome}</span>
          </div>
        </div>
      </header>

      {/* ══════════════ IDLE / START OVERLAY ══════════════ */}
      {status === 'idle' && (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[3px] overflow-y-auto">
          <div className="max-w-lg w-full my-auto bg-[#FFF9E9] dark:bg-[#141822] rounded-3xl p-6 sm:p-9 shadow-2xl border-2 border-[#FFE600] text-center space-y-5 sm:space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-[#FFE600] text-[#1A1A1A] mx-auto flex items-center justify-center shadow-lg -rotate-6">
              <Plane className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00F5D4]/25 text-[#006B5B] dark:text-[#00F5D4] text-[11px] font-black uppercase tracking-wider">
                Placement Pal Arcade
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                Career Aviator
              </h1>
              <p className="text-xs sm:text-sm text-[#5C563F] dark:text-[#C4BDA8] font-medium leading-relaxed">
                Fly your Placement Jet across Aptitude, DSA &amp; System Design skies! Collect Skill Orbs to earn{' '}
                <strong className="text-[#1E1C10] dark:text-[#FFE600]">₹25 income per orb</strong>, dodge red Bugs &amp; TLE obstacles, and{' '}
                <strong className="text-[#1E1C10] dark:text-[#FFE600]">
                  answer a quick placement question to revive
                </strong>{' '}
                if you crash!
              </p>
            </div>

            {/* Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <button
                type="button"
                onClick={() => handleStart('blitz')}
                className="group p-4 rounded-2xl bg-[#1A1A1A] text-white border-2 border-[#FFE600] hover:scale-[1.02] transition-all shadow-lg cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Flame className="h-5 w-5 text-[#FFE600]" />
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FFE600] text-[#1A1A1A]">
                    QUIZ REVIVE
                  </span>
                </div>
                <div className="font-heading font-black text-sm">Placement Blitz</div>
                <p className="text-[11px] text-[#CDC7AA] mt-1">
                  Obstacles, energy drain &amp; question-based revives.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleStart('chill')}
                className="group p-4 rounded-2xl bg-white dark:bg-[#1E2332] text-[#1E1C10] dark:text-[#F5F0E1] border border-[#CDC7AA]/60 dark:border-white/15 hover:border-[#00F5D4] hover:scale-[1.02] transition-all shadow-md cursor-pointer"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Sparkles className="h-5 w-5 text-[#00BFA5]" />
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#00F5D4]/20 text-[#006B5B] dark:text-[#00F5D4]">
                    RELAX
                  </span>
                </div>
                <div className="font-heading font-black text-sm">Chill Flight</div>
                <p className="text-[11px] text-[#7C775F] dark:text-[#8F8875] mt-1">
                  No obstacles — just cruise &amp; collect Skill Orbs.
                </p>
              </button>
            </div>

            <div className="text-[11px] text-[#7C775F] dark:text-[#8F8875] font-semibold">
              Controls: Move mouse / touch anywhere, or use <kbd className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10">W</kbd> <kbd className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10">S</kbd> / Arrow Keys
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ REVIVE QUIZ MODAL ══════════════ */}
      {status === 'paused_quiz' && activeQuestion && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
          <div className="max-w-lg w-full my-auto bg-[#FFF9E9] dark:bg-[#141822] rounded-3xl p-5 sm:p-8 shadow-2xl border-2 border-[#FFE600] space-y-4 sm:space-y-5">
            {/* Header */}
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

            {/* Question Card */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#1E2332] border border-[#CDC7AA]/50 dark:border-white/10 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#9B5DE5]/15 text-[#9B5DE5] text-[10px] font-black uppercase">
                {activeQuestion.category}
              </span>
              <p className="text-sm sm:text-base font-bold text-[#1E1C10] dark:text-[#F5F0E1] leading-snug">
                {activeQuestion.question}
              </p>
            </div>

            {/* Options */}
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

            {/* Result & Action */}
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
                    View Final Offer Summary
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
              <Link
                to="/"
                className="flex-1 py-3.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <span>Back Home</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
