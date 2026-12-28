import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft, Fingerprint, PanelLeftClose } from 'lucide-react';
import { SmartToy } from '../components/icons/StitchIcons';

function SilkFluidArtPanel({ idSuffix }: { idSuffix: string }) {
  const gGold = `foldGold-${idSuffix}`;
  const gTeal = `foldTeal-${idSuffix}`;
  const gRibbonMain = `ribbonMain-${idSuffix}`;
  const gRibbonDark = `ribbonDark-${idSuffix}`;
  const gRim = `rimHighlight-${idSuffix}`;
  const fGlow = `softGlow-${idSuffix}`;
  const fEdge = `crispEdgeBlur-${idSuffix}`;

  return (
    <div
      className="relative w-full h-full rounded-[2rem] sm:rounded-[2.35rem] overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(155deg, #062C27 0%, #0A3F38 30%, #041A17 70%, #020E0C 100%)',
      }}
    >
      <svg
        viewBox="0 0 600 760"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={gGold} cx="28%" cy="22%" r="65%">
            <stop offset="0%" stopColor="#FFF6C9" />
            <stop offset="28%" stopColor="#FFE600" />
            <stop offset="68%" stopColor="#D97B29" />
            <stop offset="100%" stopColor="#1B3A35" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={gTeal} cx="72%" cy="62%" r="60%">
            <stop offset="0%" stopColor="#99FFF0" />
            <stop offset="30%" stopColor="#00F5D4" />
            <stop offset="65%" stopColor="#007A68" />
            <stop offset="100%" stopColor="#041F1C" stopOpacity="0.15" />
          </radialGradient>

          <linearGradient id={gRibbonMain} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9E9" stopOpacity="0.92" />
            <stop offset="18%" stopColor="#FFE600" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#FF7E5F" stopOpacity="0.88" />
            <stop offset="82%" stopColor="#0E4A42" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#041A17" />
          </linearGradient>

          <linearGradient id={gRibbonDark} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#031714" />
            <stop offset="45%" stopColor="#093B34" />
            <stop offset="78%" stopColor="#00C9B1" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFE600" stopOpacity="0.82" />
          </linearGradient>

          <linearGradient id={gRim} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FFF9E9" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#00F5D4" stopOpacity="0" />
          </linearGradient>

          <filter id={fGlow} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
          <filter id={fEdge} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <circle cx="150" cy="140" r="240" fill={`url(#${gGold})`} filter={`url(#${fGlow})`} />
        <circle cx="470" cy="560" r="260" fill={`url(#${gTeal})`} filter={`url(#${fGlow})`} />

        <path
          d="M -60 -40 L 290 -40 C 310 140, 210 290, 95 400 C 10 480, -30 560, -60 620 Z"
          fill={`url(#${gRibbonMain})`}
        />
        <path
          d="M 278 -40 C 296 140, 198 286, 86 394 C 24 452, -20 518, -50 572"
          fill="none"
          stroke={`url(#${gRim})`}
          strokeWidth="12"
          filter={`url(#${fEdge})`}
          opacity="0.7"
        />

        <path
          d="M -40 790 L -40 520 C 80 410, 240 370, 355 470 C 460 560, 560 440, 640 360 L 640 790 Z"
          fill={`url(#${gRibbonDark})`}
        />

        <path
          d="M -40 790 C 90 660, 210 610, 360 640 C 495 668, 560 590, 640 500 L 640 790 Z"
          fill={`url(#${gTeal})`}
          opacity="0.88"
        />

        <path
          d="M 40 760 C 165 650, 285 620, 415 645 C 510 663, 575 612, 625 552"
          fill="none"
          stroke="#FFF9E9"
          strokeWidth="3.5"
          opacity="0.45"
        />

        <path
          d="M 410 -40 L 640 -40 L 640 260 C 565 210, 495 155, 455 75 C 435 35, 420 -5, 410 -40 Z"
          fill={`url(#${gGold})`}
          opacity="0.42"
          filter={`url(#${fGlow})`}
        />
      </svg>

      {/* Subtle fine grain for tactile wallpaper depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.8) 0.7px, transparent 0.7px)',
          backgroundSize: '4px 4px',
        }}
      />
    </div>
  );
}

export function AuthLayout() {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const actionLabel =
    pathname === '/register'
      ? 'Sign Up'
      : pathname === '/tpo-login'
      ? 'Faculty Login'
      : 'Sign In';

  // Keyboard shortcut: press Enter or Space when closed to unfold the Duo
  useEffect(() => {
    if (isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <div
      className="relative min-h-screen lg:h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans overflow-x-hidden lg:overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 18% 20%, #0D443C 0%, #062521 48%, #041614 100%)',
      }}
    >
      {/* Subtle Ambient Rim behind Closed Duo */}
      <div
        className={`pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-all duration-1000 ${
          isOpen
            ? 'w-[760px] h-[420px] bg-[#00F5D4]/10'
            : 'w-[420px] h-[480px] bg-[#FFE600]/14'
        }`}
      />

      {/* ══════════════ DESKTOP 3D FOLDABLE DUO STAGE ══════════════ */}
      <div
        className="hidden lg:flex relative z-10 items-center justify-center w-full"
        style={{ perspective: '2400px' }}
      >
        {/* Duo Pivot Wrapper: shifts from centered single half (-245px) to centered open spread (0px) */}
        <div
          className="relative w-[980px] h-[min(640px,calc(100vh-4rem))]"
          style={{
            transformStyle: 'preserve-3d',
            transform: isOpen ? 'translateX(0px)' : 'translateX(-245px)',
            transition: 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* RIGHT STATIONARY INNER PANEL (Silk Fluid Art inside white frame) */}
          <div
            className={`absolute top-0 right-0 w-[490px] h-full bg-white p-3.5 shadow-[0_38px_100px_-22px_rgba(0,0,0,0.72)] transition-[border-radius] duration-700 ${
              isOpen
                ? 'rounded-r-[2.85rem] rounded-l-none'
                : 'rounded-[2.85rem]'
            }`}
          >
            <SilkFluidArtPanel idSuffix="inner" />

            {/* Subtle left hinge crease shadow when open */}
            <div
              className={`pointer-events-none absolute inset-y-3 left-0 w-10 bg-gradient-to-r from-black/15 to-transparent transition-opacity duration-700 ${
                isOpen ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          {/* CENTER METALLIC DUO HINGE SPINE */}
          <div
            className={`pointer-events-none absolute top-7 bottom-7 left-1/2 -translate-x-1/2 w-[3px] rounded-full z-40 transition-all duration-700 ${
              isOpen
                ? 'bg-gradient-to-b from-transparent via-neutral-300/80 to-transparent opacity-100'
                : 'opacity-0'
            }`}
          />

          {/* LEFT-SWINGING 3D DUO FLAP (Closed Front Cover ↔ Open Left White Form) */}
          <div
            className="absolute top-0 right-0 w-[490px] h-full z-30"
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              transform: isOpen ? 'rotateY(-180deg)' : 'rotateY(0deg)',
              transition: 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* FRONT FACE (Visible when Closed: Sleek Duo Cover) */}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`Open ${actionLabel} panel`}
              className={`group absolute inset-0 w-full h-full bg-white p-3.5 rounded-[2.85rem] shadow-[0_38px_100px_-22px_rgba(0,0,0,0.72)] text-left cursor-pointer ${
                isOpen ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <div className="relative w-full h-full rounded-[2.35rem] overflow-hidden">
                <SilkFluidArtPanel idSuffix="cover" />

                {/* Left hinge metallic bezel line */}
                <div className="pointer-events-none absolute inset-y-8 left-0 w-[4px] bg-gradient-to-b from-white/10 via-white/50 to-white/10" />

                {/* Dark translucent vignette so cover typography feels Apple-level calm */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/25" />

                {/* Minimal Cover Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-between py-10 px-8 text-center">
                  {/* Top minimal brand pill */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/30 backdrop-blur-xl border border-white/20">
                    <span className="w-6 h-6 rounded-lg bg-[#FFE600] flex items-center justify-center">
                      <SmartToy className="h-3.5 w-3.5 text-[#1A1A1A]" />
                    </span>
                    <span className="text-xs font-semibold text-white tracking-wide">
                      Placement Pal
                    </span>
                  </div>

                  {/* Center minimalist heading */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#FFE600]/90">
                      Ready to begin
                    </div>
                    <h2 className="text-4xl font-bold text-white tracking-tight drop-shadow-md">
                      {actionLabel}
                    </h2>
                  </div>

                  {/* Bottom interactive unfold trigger pill */}
                  <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#062521] font-semibold text-xs tracking-wide shadow-[0_14px_38px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                    <Fingerprint className="h-4 w-4 text-[#0A3D36]" />
                    <span>Tap to unfold &amp; {actionLabel.toLowerCase()}</span>
                  </div>
                </div>
              </div>
            </button>

            {/* BACK FACE (Visible when Unfolded Open: Crisp White Form Card) */}
            <div
              className={`absolute inset-0 w-full h-full bg-white text-[#1E1C10] rounded-l-[2.85rem] rounded-r-none px-10 py-6 flex flex-col items-center justify-center shadow-[0_38px_100px_-22px_rgba(0,0,0,0.55)] ${
                isOpen ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              {/* Subtle Top Controls inside Open White Side */}
              <div className="w-full absolute top-5 inset-x-6 flex items-center justify-between">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-400 hover:text-[#0A3D36] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Home</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Fold closed"
                  aria-label="Fold closed"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400 hover:text-[#0A3D36] transition-colors cursor-pointer"
                >
                  <PanelLeftClose className="h-3.5 w-3.5" />
                  <span>Fold</span>
                </button>
              </div>

              <div className="w-full max-w-[360px]">
                <Outlet />
              </div>

              {/* Subtle right hinge crease shadow when open */}
              <div className="pointer-events-none absolute inset-y-4 right-0 w-6 bg-gradient-to-l from-black/[0.06] to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════ MOBILE / TABLET CLEAN FALLBACK ══════════════ */}
      <div className="lg:hidden relative z-10 w-full max-w-[440px] rounded-[2.25rem] bg-white text-[#1E1C10] px-6 sm:px-9 py-9 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-400 hover:text-[#0A3D36] transition-colors mb-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>
        <Outlet />
      </div>
    </div>
  );
}
