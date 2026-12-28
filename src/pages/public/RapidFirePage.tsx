import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  Flame,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  RAPID_FIRE_CARDS,
  type RapidFireCard,
  type RapidFireCategory,
} from '../../data/rapidFireCards';

const BEST_SCORE_KEY = 'placement_pal_rapid_fire_best';
const ROUND_SECONDS = 60;

function shuffleCards<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function RapidFirePage() {
  const [category, setCategory] = useState<RapidFireCategory>('ALL');
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [deck, setDeck] = useState<RapidFireCard[]>([]);
  const [index, setIndex] = useState(0);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);

  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem(BEST_SCORE_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  // Feedback banner for last swipe
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);

  // Drag / Swipe State
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [exitDir, setExitDir] = useState<'left' | 'right' | null>(null);
  const dragStartRef = useRef(0);

  const filteredSource = useMemo(() => {
    if (category === 'ALL') return RAPID_FIRE_CARDS;
    return RAPID_FIRE_CARDS.filter((c) => c.category === category);
  }, [category]);

  const startRound = (chosenCat: RapidFireCategory = category) => {
    setCategory(chosenCat);
    const source =
      chosenCat === 'ALL'
        ? RAPID_FIRE_CARDS
        : RAPID_FIRE_CARDS.filter((c) => c.category === chosenCat);
    setDeck(shuffleCards(source));
    setIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setTimeLeft(ROUND_SECONDS);
    setFeedback(null);
    setDragX(0);
    setExitDir(null);
    setPhase('playing');
  };

  // Finish round & persist best score
  useEffect(() => {
    if (phase === 'playing' && timeLeft <= 0) {
      setPhase('done');
      if (score > bestScore) {
        setBestScore(score);
        localStorage.setItem(BEST_SCORE_KEY, String(score));
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFE600', '#00F5D4', '#D4A36A'],
        });
      }
    }
  }, [phase, timeLeft, score, bestScore]);

  // 60s countdown
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  const currentCard = deck[index];

  const handleDecision = useCallback(
    (chooseGreen: boolean) => {
      if (phase !== 'playing' || !currentCard || exitDir) return;

      const isCorrect = chooseGreen === currentCard.isGood;
      setExitDir(chooseGreen ? 'right' : 'left');
      setAnsweredCount((c) => c + 1);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const points = 10 + Math.min(nextStreak, 5) * 2;
        setScore((s) => s + points);
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        setCorrectCount((c) => c + 1);
        setFeedback({ correct: true, message: `+${points} · ${currentCard.explanation}` });
        if (nextStreak % 5 === 0) {
          confetti({
            particleCount: 35,
            spread: 55,
            origin: { y: 0.65 },
            colors: ['#FFE600', '#00F5D4'],
          });
        }
      } else {
        setStreak(0);
        setFeedback({ correct: false, message: currentCard.explanation });
      }

      setTimeout(() => {
        setExitDir(null);
        setDragX(0);
        setIndex((prev) => {
          const next = prev + 1;
          if (next >= deck.length) {
            setDeck(shuffleCards(filteredSource));
            return 0;
          }
          return next;
        });
      }, 260);
    },
    [phase, currentCard, exitDir, streak, deck.length, filteredSource]
  );

  // Keyboard ArrowLeft / ArrowRight support
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handleDecision(false);
      if (e.key === 'ArrowRight') handleDecision(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, handleDecision]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'playing' || exitDir) return;
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragX(e.clientX - dragStartRef.current);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX > 95) {
      handleDecision(true);
    } else if (dragX < -95) {
      handleDecision(false);
    } else {
      setDragX(0);
    }
  };

  const greenStampOpacity = exitDir === 'right' ? 1 : Math.min(1, Math.max(0, dragX / 110));
  const redStampOpacity = exitDir === 'left' ? 1 : Math.min(1, Math.max(0, -dragX / 110));

  const cardTransform = exitDir
    ? `translateX(${exitDir === 'right' ? 460 : -460}px) rotate(${exitDir === 'right' ? 22 : -22}deg)`
    : `translateX(${dragX}px) rotate(${dragX * 0.06}deg)`;

  return (
    <div
      className="min-h-screen flex flex-col font-sans text-[#ebdcc5] overflow-x-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 55% at 50% 10%, #4a2d20 0%, #221611 52%, #130c09 100%)',
      }}
    >
      {/* Top Minimal Header */}
      <header className="p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <Link
            to="/"
            className="px-3.5 py-2 rounded-full bg-black/35 hover:bg-black/55 border border-[#ebdcc5]/15 text-xs font-bold text-[#ebdcc5] flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#FFE600]" />
            <span>Home</span>
          </Link>
          <Link
            to="/games"
            className="px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#ebdcc5]/15 text-xs font-bold text-[#d4a36a] hidden sm:inline-flex items-center gap-1.5"
          >
            <span>Career Aviator →</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {phase === 'playing' && (
            <>
              <div className="px-3.5 py-1.5 rounded-full bg-black/40 border border-[#ebdcc5]/15 text-xs font-black flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-[#FF9F68]" />
                <span>{streak}x</span>
              </div>
              <div
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-black flex items-center gap-1.5 ${
                  timeLeft <= 10
                    ? 'bg-[#FF3B3B] text-white animate-pulse'
                    : 'bg-[#FFE600] text-[#1A1A1A]'
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                <span>{timeLeft}s</span>
              </div>
            </>
          )}
          <div className="px-3.5 py-1.5 rounded-full bg-white/10 border border-[#ebdcc5]/15 text-xs font-black text-[#FFE600] flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5" />
            <span>Best: {bestScore}</span>
          </div>
        </div>
      </header>

      {/* Main Centered Stage */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-12 max-w-2xl mx-auto w-full">
        {/* ══════════════ IDLE SCREEN ══════════════ */}
        {phase === 'idle' && (
          <div className="w-full text-center space-y-7 py-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE600]/15 border border-[#FFE600]/35 text-[#FFE600] text-[10px] font-black uppercase tracking-[0.22em]">
                <Zap className="h-3.5 w-3.5" />
                60-Second Swipe Arcade
              </span>
              <h1
                className="font-heading font-black uppercase text-[#FFF9E9] tracking-tight leading-[0.92]"
                style={{ fontSize: 'clamp(2.6rem, 8vw, 4.8rem)' }}
              >
                RAPID FIRE
              </h1>
              <p className="text-xs sm:text-sm text-[#d5c3b3] max-w-md mx-auto leading-relaxed">
                Swipe <strong className="text-[#FF6B6B]">LEFT for Red Flag</strong> (bad answer / resume mistake) and{' '}
                <strong className="text-[#00F5D4]">RIGHT for Green Flag</strong> (strong engineering answer).
              </p>
            </div>

            {/* Category Selector */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-black/30 border border-[#ebdcc5]/15">
              {(['ALL', 'IT', 'CORE', 'HR'] as RapidFireCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-[#d4a36a] text-[#221611] shadow-sm'
                      : 'text-[#ebdcc5]/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat === 'ALL' ? 'All Mix' : cat}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => startRound(category)}
                className="px-9 py-4 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-sm shadow-[0_14px_38px_rgba(255,230,0,0.3)] inline-flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Start 60-Second Blitz</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 text-[11px] text-[#b8a392] pt-2">
              <span className="inline-flex items-center gap-1.5">
                <ThumbsDown className="h-3.5 w-3.5 text-[#FF6B6B]" /> ← Red Flag
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ThumbsUp className="h-3.5 w-3.5 text-[#00F5D4]" /> Green Flag →
              </span>
            </div>
          </div>
        )}

        {/* ══════════════ PLAYING CARD SWIPE STAGE ══════════════ */}
        {phase === 'playing' && currentCard && (
          <div className="w-full flex flex-col items-center gap-6">
            {/* Live Score Bar */}
            <div className="flex items-center gap-4 text-xs font-bold text-[#d4a36a]">
              <span>
                Score: <strong className="text-white text-base">{score}</strong>
              </span>
              <span className="opacity-35">|</span>
              <span>
                Accuracy:{' '}
                <strong className="text-[#00F5D4]">
                  {answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100}%
                </strong>
              </span>
            </div>

            {/* Interactive Swipe Card */}
            <div className="relative w-full max-w-[440px] h-[330px] sm:h-[360px] flex items-center justify-center">
              {/* Background stacked shadow card */}
              <div className="absolute inset-x-4 top-3 bottom-0 rounded-[2rem] bg-white/[0.04] border border-[#ebdcc5]/10 scale-[0.95] pointer-events-none" />

              {/* Active Draggable Card */}
              <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{
                  transform: cardTransform,
                  transition: isDragging
                    ? 'none'
                    : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms',
                }}
                className={`relative z-10 w-full h-full rounded-[2rem] bg-[#FFF9E9] text-[#221611] p-7 sm:p-8 border-2 border-[#d4a36a] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)] flex flex-col justify-between select-none touch-none ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {/* RED / GREEN STAMP OVERLAYS */}
                <div
                  className="pointer-events-none absolute top-6 left-6 px-3.5 py-1 rounded-xl border-4 border-[#00A693] text-[#00A693] font-black text-sm uppercase tracking-wider -rotate-12"
                  style={{ opacity: greenStampOpacity }}
                >
                  GREEN FLAG
                </div>
                <div
                  className="pointer-events-none absolute top-6 right-6 px-3.5 py-1 rounded-xl border-4 border-[#E63946] text-[#E63946] font-black text-sm uppercase tracking-wider rotate-12"
                  style={{ opacity: redStampOpacity }}
                >
                  RED FLAG
                </div>

                {/* Top Meta */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#221611] text-[#FFE600] text-[10px] font-black uppercase tracking-wider">
                    {currentCard.category}
                  </span>
                  <span className="text-[11px] font-bold text-[#7A6B5B]">
                    {currentCard.context}
                  </span>
                </div>

                {/* Statement */}
                <p className="text-lg sm:text-[22px] font-bold text-[#221611] leading-snug text-center my-auto px-1">
                  &ldquo;{currentCard.statement}&rdquo;
                </p>

                {/* Bottom Hint */}
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#8C7B68] pt-3 border-t border-[#221611]/10">
                  <span>← Swipe Left: Red</span>
                  <span>Swipe Right: Green →</span>
                </div>
              </div>
            </div>

            {/* Instant Feedback Strip */}
            <div className="min-h-[48px] w-full max-w-[440px] flex items-center justify-center">
              {feedback && (
                <div
                  className={`w-full px-4 py-2.5 rounded-2xl text-xs font-semibold text-center border ${
                    feedback.correct
                      ? 'bg-[#00F5D4]/15 border-[#00F5D4]/35 text-[#00F5D4]'
                      : 'bg-[#FF6B6B]/15 border-[#FF6B6B]/35 text-[#FF9B9B]'
                  }`}
                >
                  {feedback.message}
                </div>
              )}
            </div>

            {/* Tactile Action Buttons (Click/Tap fallback) */}
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => handleDecision(false)}
                aria-label="Red Flag"
                className="w-16 h-16 rounded-full bg-[#2c1d16] hover:bg-[#E63946] text-[#FF6B6B] hover:text-white border-2 border-[#FF6B6B]/60 shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
              >
                <ThumbsDown className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={() => handleDecision(true)}
                aria-label="Green Flag"
                className="w-16 h-16 rounded-full bg-[#2c1d16] hover:bg-[#00A693] text-[#00F5D4] hover:text-white border-2 border-[#00F5D4]/60 shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
              >
                <ThumbsUp className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}

        {/* ══════════════ DONE SUMMARY ══════════════ */}
        {phase === 'done' && (
          <div className="w-full max-w-md rounded-[2rem] bg-[#FFF9E9] text-[#221611] p-7 sm:p-9 border-2 border-[#FFE600] shadow-2xl text-center space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FFE600] text-[#1A1A1A] mx-auto flex items-center justify-center shadow-md">
              <ShieldCheck className="h-7 w-7" />
            </div>

            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#8D462B]">
                60 Seconds Complete
              </p>
              <div className="font-heading text-5xl font-black text-[#221611] mt-1">
                {score} pts
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-[#FAF3DF] border border-[#221611]/10">
                <div className="text-[10px] font-bold text-[#7A6B5B]">Correct</div>
                <div className="font-heading text-lg font-black text-[#006B5B]">
                  {correctCount}/{answeredCount}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF3DF] border border-[#221611]/10">
                <div className="text-[10px] font-bold text-[#7A6B5B]">Best Streak</div>
                <div className="font-heading text-lg font-black text-[#8D462B]">
                  {bestStreak}x
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#FAF3DF] border border-[#221611]/10">
                <div className="text-[10px] font-bold text-[#7A6B5B]">All-Time</div>
                <div className="font-heading text-lg font-black text-[#221611]">
                  {bestScore}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => startRound(category)}
                className="flex-1 py-3.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Play Again</span>
              </button>
              <Link
                to="/games"
                className="flex-1 py-3.5 rounded-full bg-[#221611] hover:bg-black text-[#ebdcc5] font-bold text-sm flex items-center justify-center"
              >
                All Games
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
