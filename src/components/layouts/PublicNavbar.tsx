import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SmartToy } from '../icons/StitchIcons';
import { ArrowRight, Menu, Moon, Sun, X as XIcon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Journey', to: '/journey' },
  { label: 'Games', to: '/games' },
  { label: 'About', to: '/about' },
  { label: 'Features', to: '/features' },
  { label: 'Contact', to: '/contact' },
];

export function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF9E9]/90 dark:bg-[#0B0D12]/90 backdrop-blur-md border-b border-[#CDC7AA]/40 dark:border-white/10 transition-all">
      <div className="flex items-center justify-between px-4 sm:px-8 lg:px-12 xl:px-16 py-3.5 max-w-[1600px] mx-auto w-full">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <div className="w-10 h-10 bg-[#FFE600] rounded-2xl flex items-center justify-center shadow-md border border-[#CDC7AA]/40 dark:border-white/10 text-[#1A1A1A] group-hover:scale-105 transition-transform">
            <SmartToy className="h-6 w-6 text-[#1A1A1A]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-black font-heading text-[#1E1C10] dark:text-[#F5F0E1] tracking-tight block leading-tight">
                Placement Pal
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#00F5D4]/40 dark:bg-[#00F5D4]/20 text-[#006B5B] dark:text-[#00F5D4] font-bold text-[10px]">
                AI
              </span>
            </div>
            <span className="block text-[10px] text-[#6A5F00] dark:text-[#FFE600] font-bold uppercase tracking-wider">
              Placement Intelligence Engine
            </span>
          </div>
        </div>

        {/* Nav Pills */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#FAF3DF] dark:bg-[#141822] p-1.5 rounded-full border border-[#CDC7AA]/40 dark:border-white/10 shadow-xs">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1A1A1A] dark:bg-[#FFE600] text-white dark:text-[#1A1A1A] shadow-sm'
                    : 'text-[#4B4731] dark:text-[#C4BDA8] hover:text-[#1E1C10] dark:hover:text-white hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA Buttons + Theme Toggle */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 rounded-full bg-[#FAF3DF] dark:bg-[#141822] border border-[#CDC7AA]/50 dark:border-white/15 flex items-center justify-center text-[#1E1C10] dark:text-[#FFE600] hover:bg-white dark:hover:bg-[#1E2332] transition-all cursor-pointer shadow-xs"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/login"
            className="px-4 py-2 rounded-full font-bold text-xs text-[#1E1C10] dark:text-[#F5F0E1] hover:bg-[#FAF3DF] dark:hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-5 py-2.5 rounded-full bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-extrabold text-xs shadow-md flex items-center gap-1.5 transition-transform active:scale-95 border border-[#CDC7AA]/40 whitespace-nowrap"
          >
            <span>Get Started Free</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2 rounded-2xl border border-[#CDC7AA]/40 dark:border-white/15 bg-white dark:bg-[#141822] text-[#1E1C10] dark:text-[#FFE600] hover:bg-[#FAF3DF] dark:hover:bg-[#1E2332]"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            className="p-2 rounded-2xl border border-[#CDC7AA]/40 dark:border-white/15 bg-white dark:bg-[#141822] text-[#1E1C10] dark:text-[#F5F0E1] hover:bg-[#FAF3DF] dark:hover:bg-[#1E2332]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <XIcon className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 py-4 space-y-2 border-t border-[#CDC7AA]/40 dark:border-white/10 bg-[#FFF9E9]/98 dark:bg-[#0B0D12]/98 backdrop-blur-xl">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm text-[#1E1C10] dark:text-[#F5F0E1] hover:bg-[#FFE600]/20 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2.5 pt-3 border-t border-[#CDC7AA]/30 dark:border-white/10">
            <Link
              to="/login"
              className="flex-1 py-2 rounded-full text-center bg-[#FAF3DF] dark:bg-[#141822] text-[#1E1C10] dark:text-[#F5F0E1] font-bold text-xs border border-[#CDC7AA]/40 dark:border-white/15"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="flex-1 py-2 rounded-full text-center bg-[#FFE600] text-[#1A1A1A] font-extrabold text-xs shadow-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
