import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  FileCheck2,
  Mic,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { SmartToy } from '../components/icons/StitchIcons';

const BRANCH_TAGS = ['CSE / IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

export function AuthLayout() {
  const { pathname } = useLocation();
  const isLogin = pathname === '/login';
  const isRegister = pathname === '/register';
  const isFaculty = pathname === '/tpo-login';

  return (
    <div className="relative min-h-screen lg:h-screen w-full bg-[#090B0E] text-[#F5F0E1] font-sans overflow-x-hidden lg:overflow-hidden flex items-center justify-center p-3 sm:p-5 lg:p-6">
      {/* Subtle Ambient Light Pools */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#FFE600]/[0.09] blur-[130px]" />
        <div className="absolute -bottom-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#00F5D4]/[0.09] blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[360px] rounded-full bg-[#9B5DE5]/[0.06] blur-[140px]" />
        {/* Fine architectural grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #FFF9E9 1px, transparent 1px), linear-gradient(to bottom, #FFF9E9 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>

      {/* Main Single-Viewport Elevated Split Card */}
      <div className="relative z-10 w-full max-w-[1080px] lg:max-h-[calc(100vh-3rem)] rounded-[2rem] overflow-hidden border border-white/10 bg-[#0F1218]/85 backdrop-blur-2xl shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] grid grid-cols-1 lg:grid-cols-12">
        {/* Top Highlight Hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFE600]/45 to-transparent z-30" />

        {/* ══════════════ LEFT EDITORIAL VISUAL PANEL ══════════════ */}
        <aside
          className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-8 xl:p-9 overflow-hidden border-r border-white/10"
          style={{
            background:
              'radial-gradient(ellipse 90% 70% at 15% 15%, rgba(255,230,0,0.14) 0%, rgba(16,28,26,0.95) 48%, #0E1014 100%)',
          }}
        >
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -bottom-20 -right-16 w-64 h-64 rounded-full bg-[#00F5D4]/15 blur-3xl" />

          {/* Top Bar: Back + Brand */}
          <div className="relative z-10 space-y-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#BDB6A3] hover:text-[#FFE600] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shadow-[0_8px_24px_rgba(255,230,0,0.28)]">
                <SmartToy className="h-5 w-5 text-[#1A1A1A]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-bold text-white tracking-tight">
                    Placement Pal
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#00F5D4]/15 text-[#00F5D4] text-[9px] font-semibold tracking-wider">
                    AI
                  </span>
                </div>
                <span className="block text-[10px] text-[#FFE600]/85 uppercase tracking-[0.16em] font-medium">
                  All-Branch Career Engine
                </span>
              </div>
            </div>
          </div>

          {/* Middle Value Pitch */}
          <div className="relative z-10 space-y-5 my-4">
            <div className="space-y-2.5">
              <h1 className="text-2xl xl:text-[28px] font-semibold tracking-tight text-white leading-[1.2]">
                Land your dream{' '}
                <span className="text-[#FFE600]">core or tech</span> offer in one
                calm workspace.
              </h1>
              <p className="text-xs text-[#B6B09E] leading-relaxed font-normal">
                Built for every engineering student — tailored ATS audits, panel mocks, and interactive quiz prep without the clutter.
              </p>
            </div>

            {/* All-Branch Tags */}
            <div className="flex flex-wrap gap-1.5">
              {BRANCH_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-medium text-[#E8E2D0] tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 3 Minimal Glass Feature Rows */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07]">
                <div className="w-8 h-8 rounded-xl bg-[#FFE600]/15 text-[#FFE600] flex items-center justify-center shrink-0">
                  <FileCheck2 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-white">ATS &amp; Core Resume Audit</div>
                  <div className="text-[10px] text-[#9A9484] truncate">
                    VLSI, PLC, CAD, BIM, Cloud &amp; DSA keywords
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07]">
                <div className="w-8 h-8 rounded-xl bg-[#00F5D4]/15 text-[#00F5D4] flex items-center justify-center shrink-0">
                  <Mic className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-white">AI Voice &amp; Panel Mocks</div>
                  <div className="text-[10px] text-[#9A9484] truncate">
                    Realistic HR, core technical &amp; system rounds
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07]">
                <div className="w-8 h-8 rounded-xl bg-[#9B5DE5]/20 text-[#C4A1FF] flex items-center justify-center shrink-0">
                  <Plane className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-white">Career Aviator Arcade</div>
                  <div className="text-[10px] text-[#9A9484] truncate">
                    Learn while you fly &amp; revive with quick quizzes
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Micro Social Proof */}
          <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                {['MK', 'AM', 'DS'].map((init, i) => (
                  <span
                    key={init}
                    className={`w-7 h-7 rounded-full border-2 border-[#12151B] flex items-center justify-center text-[9px] font-bold ${
                      i === 0
                        ? 'bg-[#FFE600] text-[#1A1A1A]'
                        : i === 1
                        ? 'bg-[#00F5D4] text-[#004D43]'
                        : 'bg-[#9B5DE5] text-white'
                    }`}
                  >
                    {init}
                  </span>
                ))}
              </div>
              <div className="leading-tight">
                <div className="text-[11px] font-medium text-white flex items-center gap-1">
                  <span>1,248+ students</span>
                  <BadgeCheck className="h-3.5 w-3.5 text-[#00F5D4]" />
                </div>
                <div className="text-[10px] text-[#8F8978]">94% shortlist rate</div>
              </div>
            </div>
            <div className="text-[10px] text-[#8F8978] flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00F5D4]" />
              <span>Free access</span>
            </div>
          </div>
        </aside>

        {/* ══════════════ RIGHT COMPACT FORM STAGE ══════════════ */}
        <main className="lg:col-span-7 flex flex-col justify-center p-5 sm:p-8 lg:px-10 lg:py-7 overflow-y-auto lg:overflow-hidden">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center justify-between mb-5 pb-4 border-b border-white/10">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center">
                <SmartToy className="h-4 w-4 text-[#1A1A1A]" />
              </div>
              <span className="text-sm font-bold text-white">Placement Pal</span>
            </Link>
            <Link
              to="/"
              className="text-[11px] text-[#BDB6A3] hover:text-[#FFE600] flex items-center gap-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
          </div>

          {/* Sleek Mode Switcher Pill (Login | Register) */}
          {(isLogin || isRegister) && (
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="inline-flex p-1 rounded-full bg-white/[0.05] border border-white/10">
                <Link
                  to="/login"
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isLogin
                      ? 'bg-[#FFE600] text-[#1A1A1A] shadow-sm font-semibold'
                      : 'text-[#A8A291] hover:text-white'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isRegister
                      ? 'bg-[#FFE600] text-[#1A1A1A] shadow-sm font-semibold'
                      : 'text-[#A8A291] hover:text-white'
                  }`}
                >
                  Create Account
                </Link>
              </div>

              <Link
                to="/tpo-login"
                className="text-[11px] font-medium text-[#8F8978] hover:text-[#00F5D4] transition-colors hidden sm:inline"
              >
                Faculty / TPO Portal →
              </Link>
            </div>
          )}

          {isFaculty && (
            <div className="mb-4 inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-[#00F5D4]/15 border border-[#00F5D4]/30 text-[#00F5D4] text-[10px] font-semibold uppercase tracking-widest">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Faculty / TPO Access</span>
            </div>
          )}

          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
