import { useEffect, useRef, useState } from 'react';
import {
  CloudRain,
  Coffee,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

type AmbientMode = 'off' | 'coffee' | 'rain' | 'lofi';

const POMODORO_DEFAULT = 25 * 60;

export function FocusSoundWidget() {
  const [expanded, setExpanded] = useState(false);
  const [ambient, setAmbient] = useState<AmbientMode>('off');
  const [volume, setVolume] = useState(0.35);

  const [secondsLeft, setSecondsLeft] = useState(POMODORO_DEFAULT);
  const [timerRunning, setTimerRunning] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  // Stop any active generated soundscape
  const stopAudio = () => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
  };

  // Start procedural Web Audio API soundscape (zero external MP3s!)
  useEffect(() => {
    stopAudio();
    if (ambient === 'off') return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = audioCtxRef.current ?? new AudioCtx();
    audioCtxRef.current = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = volume * 0.4;
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    const stoppers: (() => void)[] = [];

    // Helper: create looping filtered noise buffer
    const createNoiseLayer = (type: 'pink' | 'brown', freq: number, q: number, gainVal: number) => {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        if (type === 'brown') {
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 3.2;
        } else {
          data[i] = (lastOut + 0.08 * white) / 1.08;
          lastOut = data[i];
          data[i] *= 1.8;
        }
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = freq;
      filter.Q.value = q;

      const g = ctx.createGain();
      g.gain.value = gainVal;

      src.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      src.start();

      stoppers.push(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // ignore
        }
      });
    };

    if (ambient === 'rain') {
      createNoiseLayer('pink', 1100, 0.7, 0.55);
      createNoiseLayer('brown', 260, 0.6, 0.35);
    } else if (ambient === 'coffee') {
      // Warm cozy coffee-shop murmur + low espresso hum
      createNoiseLayer('brown', 420, 0.9, 0.75);
      createNoiseLayer('pink', 820, 1.4, 0.18);
    } else if (ambient === 'lofi') {
      // Soft warm lo-fi chord drone + subtle vinyl warmth
      createNoiseLayer('brown', 280, 0.5, 0.14);
      const freqs = [220, 261.63, 329.63, 392.0]; // A minor 7 warm pad
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 520;

        const g = ctx.createGain();
        g.gain.value = 0.045;

        osc.connect(filter);
        filter.connect(g);
        g.connect(masterGain);
        osc.start();

        stoppers.push(() => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore
          }
        });
      });
    }

    cleanupRef.current = () => {
      stoppers.forEach((fn) => fn());
      masterGain.disconnect();
    };

    return () => {
      stopAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ambient]);

  // Smooth volume update
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        volume * 0.4,
        audioCtxRef.current.currentTime,
        0.05
      );
    }
  }, [volume]);

  // Pomodoro countdown
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const isPlaying = ambient !== 'off';

  return (
    <div className="fixed bottom-4 left-4 z-40 font-sans">
      {/* Collapsed Floating Mini Pill */}
      {!expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Open Focus Soundscape and Pomodoro Timer"
          className="group flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-[#221611]/95 hover:bg-[#2c1d16] text-[#ebdcc5] border border-[#d4a36a]/40 shadow-[0_14px_38px_rgba(12,7,5,0.55)] backdrop-blur-xl transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center ${
              isPlaying || timerRunning
                ? 'bg-[#FFE600] text-[#1A1A1A]'
                : 'bg-[#d4a36a]/20 text-[#d4a36a]'
            }`}
          >
            <Headphones className={`h-3.5 w-3.5 ${isPlaying ? 'animate-pulse' : ''}`} />
          </span>
          <span className="text-[11px] font-bold tracking-wide">
            {timerRunning ? `${mm}:${ss}` : isPlaying ? ambient.toUpperCase() : 'Focus Mode'}
          </span>
        </button>
      )}

      {/* Expanded Mini-Player Card */}
      {expanded && (
        <div className="w-[272px] rounded-3xl bg-[#1b110d]/95 text-[#ebdcc5] border border-[#d4a36a]/35 shadow-[0_24px_65px_rgba(12,7,5,0.75)] backdrop-blur-2xl p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center">
                <Headphones className="h-3.5 w-3.5" />
              </span>
              <div>
                <div className="text-xs font-extrabold text-white leading-tight">
                  Focus Soundscape
                </div>
                <div className="text-[9px] uppercase tracking-wider text-[#d4a36a] font-bold">
                  Study · Calm · Prep
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Minimize Focus Player"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#ebdcc5] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Ambient Mode Selector */}
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'coffee' as const, label: 'Cafe', icon: Coffee },
              { id: 'rain' as const, label: 'Rain', icon: CloudRain },
              { id: 'lofi' as const, label: 'Lo-Fi', icon: Headphones },
            ].map((item) => {
              const Icon = item.icon;
              const active = ambient === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAmbient(active ? 'off' : item.id)}
                  className={`py-2 px-2 rounded-2xl border text-[10px] font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#d4a36a] text-[#221611] border-[#d4a36a] shadow-sm'
                      : 'bg-white/[0.05] text-[#ebdcc5]/80 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Volume Slider */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAmbient(isPlaying ? 'off' : 'coffee')}
              className="text-[#d4a36a] hover:text-[#FFE600] cursor-pointer"
              aria-label={isPlaying ? 'Mute ambient sound' : 'Play ambient sound'}
            >
              {isPlaying && volume > 0 ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="flex-1 accent-[#FFE600] cursor-pointer h-1"
            />
          </div>

          {/* 25-Min Pomodoro Timer */}
          <div className="pt-3 border-t border-[#ebdcc5]/15 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-[#00F5D4]" />
              <span className="font-mono text-lg font-black text-white tracking-wider">
                {mm}:{ss}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="px-3 py-1.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] text-[10px] font-black flex items-center gap-1 cursor-pointer"
              >
                {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{timerRunning ? 'Pause' : 'Start'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(POMODORO_DEFAULT);
                }}
                aria-label="Reset Pomodoro Timer"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#ebdcc5] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
