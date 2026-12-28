import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../../components/layouts/PublicNavbar';
import { PublicFooter } from '../../components/layouts/PublicFooter';
import { HeroScrollAnimation } from '../../components/sections/HeroScrollAnimation';
import { AllBranchSimulator } from '../../components/sections/AllBranchSimulator';
import { AviatorShowcaseCard } from '../../components/sections/AviatorShowcaseCard';
import { CampusToppersShowcase } from '../../components/sections/CampusToppersShowcase';
import { FocusSoundWidget } from '../../components/ui/FocusSoundWidget';
import { SmartToy } from '../../components/icons/StitchIcons';
import {
  ArrowRight,
  Building2,
} from 'lucide-react';

function useCounter(end: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
}

const RECRUITER_DRIVES = [
  { name: 'Atlassian', ctc: '₹28 LPA', tag: 'Product SDE', bg: 'bg-[#FFE600]', text: 'text-[#1A1A1A]' },
  { name: 'Google India', ctc: '₹34 LPA', tag: 'Software Engineer', bg: 'bg-[#00F5D4]', text: 'text-[#006B5B]' },
  { name: 'PhonePe', ctc: '₹22 LPA', tag: 'Campus Blitz', bg: 'bg-[#FAF3DF]', text: 'text-[#1E1C10]' },
  { name: 'Razorpay', ctc: '₹20 LPA', tag: 'Fullstack Dev', bg: 'bg-[#FFE600]', text: 'text-[#1A1A1A]' },
  { name: 'Cisco Systems', ctc: '₹16 LPA', tag: 'Core Network', bg: 'bg-[#9B5DE5]', text: 'text-white' },
  { name: 'Zoho Corp', ctc: '₹12 LPA', tag: 'App Engineer', bg: 'bg-[#FAF3DF]', text: 'text-[#1E1C10]' },
];

export default function LandingPage() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const studentsCount = useCounter(1248, 1800, statsVisible);
  const placementRate = useCounter(94, 1600, statsVisible);
  const auditsCount = useCounter(3820, 2000, statsVisible);
  const avgCtc = useCounter(15, 1500, statsVisible);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FFF9E9] dark:bg-[#0B0D12] text-[#1E1C10] dark:text-[#F5F0E1] selection:bg-[#FFE600] selection:text-[#1A1A1A] transition-colors">
      <PublicNavbar />

      {/* ══════════════ 1. HERO SCROLL ANIMATION SECTION ══════════════ */}
      <HeroScrollAnimation />

      {/* ══════════════ 2. TOP CAMPUS RECRUITERS TICKER ══════════════ */}
      <section className="py-8 bg-[#FAF3DF]/80 dark:bg-[#12151E]/90 border-y border-[#CDC7AA]/40 dark:border-white/10 overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="shrink-0 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#6A5F00] dark:text-[#FFE600]" />
              <span className="font-heading text-xs font-black uppercase tracking-wider text-[#1E1C10] dark:text-[#F5F0E1]">
                Active Recruiter Drives:
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 justify-center md:justify-end">
              {RECRUITER_DRIVES.map((d) => (
                <div
                  key={d.name}
                  className="px-4 py-2 rounded-full bg-white dark:bg-[#181C28] border border-[#CDC7AA]/40 dark:border-white/10 shadow-xs flex items-center gap-2.5 transition-transform hover:scale-105"
                >
                  <span className="font-black text-xs text-[#1E1C10] dark:text-[#F5F0E1]">{d.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${d.bg} ${d.text}`}>
                    {d.ctc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. COFFEE-THEMED ALL-BRANCH CORE + IT SIMULATOR ══════════════ */}
      <AllBranchSimulator />

      {/* ══════════════ 4. 3D CAREER AVIATOR ARCADE SHOWCASE ══════════════ */}
      <AviatorShowcaseCard />

      {/* ══════════════ 5. LIVE TELEMETRY COUNTERS ══════════════ */}
      <section ref={statsRef} className="py-16 bg-white dark:bg-[#12151E] border-y border-[#CDC7AA]/40 dark:border-white/10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-heading text-4xl sm:text-5xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                {studentsCount}+
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#7C775F] dark:text-[#8F8875] uppercase tracking-wider mt-1">
                Students Coached
              </p>
            </div>
            <div>
              <div className="font-heading text-4xl sm:text-5xl font-black text-[#006B5B] dark:text-[#00F5D4]">
                {placementRate}%
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#7C775F] dark:text-[#8F8875] uppercase tracking-wider mt-1">
                Placement Conversion
              </p>
            </div>
            <div>
              <div className="font-heading text-4xl sm:text-5xl font-black text-[#6A5F00] dark:text-[#FFE600]">
                {auditsCount}+
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#7C775F] dark:text-[#8F8875] uppercase tracking-wider mt-1">
                AI Audits Completed
              </p>
            </div>
            <div>
              <div className="font-heading text-4xl sm:text-5xl font-black text-[#1E1C10] dark:text-[#F5F0E1]">
                ₹{avgCtc} LPA
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#7C775F] dark:text-[#8F8875] uppercase tracking-wider mt-1">
                Average Offer CTC
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 6. INTERACTIVE ALL-BRANCH STUDENT SUCCESS DECK ══════════════ */}
      <CampusToppersShowcase />

      {/* ══════════════ 7. FINAL HIGH-ENERGY CALL TO ACTION ══════════════ */}
      <section className="py-16 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1600px] mx-auto w-full">
        <div className="bg-[#1A1A1A] text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden border-2 border-[#FFE600]/40 flex flex-col items-center text-center">
          {/* Glowing Ambient Halo */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FFE600]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-[#FFE600] text-[#1A1A1A] mx-auto flex items-center justify-center shadow-lg border-2 border-white">
              <SmartToy className="h-9 w-9 text-[#1A1A1A]" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Ready to Land Your Dream Campus Offer?
            </h2>

            <p className="text-xs sm:text-sm text-[#CDC7AA] font-medium leading-relaxed max-w-xl mx-auto">
              Join 1,200+ students from top engineering universities preparing with Pal-Bot. Take your free readiness audit in 60 seconds.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="px-8 py-4 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-black text-sm shadow-lg transition-transform active:scale-95 flex items-center gap-2"
              >
                <span>Get Started Free — No Credit Card</span>
                <ArrowRight className="h-4 w-4 text-[#1A1A1A]" />
              </Link>
              <Link
                to="/about"
                className="px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border border-white/10"
              >
                Learn More About The Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
      <FocusSoundWidget />
    </div>
  );
}
