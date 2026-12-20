import { Menu, Bell, Search, LogOut, GraduationCap, ChevronDown, Sun, Moon } from 'lucide-react';
import { mockNotifications } from '../../data/mockData';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

interface HeaderProps {
  onMenuClick: () => void;
}

const BRANCH_OPTIONS = [
  { id: 'CSE', label: 'CSE / IT', icon: '💻' },
  { id: 'ECE', label: 'Electronics (ECE)', icon: '⚡' },
  { id: 'EEE', label: 'Electrical (EEE)', icon: '🔌' },
  { id: 'MECH', label: 'Mechanical (MECH)', icon: '⚙️' },
  { id: 'CIVIL', label: 'Civil (CIVIL)', icon: '🏗️' },
];

export function Header({ onMenuClick }: HeaderProps) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showBranchMenu, setShowBranchMenu] = useState(false);
  const { user, isFaculty, logout, studentBranch, setStudentBranch } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const unreadCount = mockNotifications.length;

  const currentBranchObj = BRANCH_OPTIONS.find((b) => b.id === studentBranch) || BRANCH_OPTIONS[0];

  const handleLogout = () => {
    const wasFaculty = isFaculty;
    logout();
    setShowProfileMenu(false);
    navigate(wasFaculty ? '/tpo-login' : '/login');
  };

  return (
    <header
      className="h-[68px] flex items-center justify-between px-4 lg:px-6 flex-shrink-0 sticky top-0 z-20 bg-white/60 dark:bg-[#141822]/80 backdrop-blur-xl border border-[#CDC7AA]/40 dark:border-white/10 shadow-sm rounded-3xl transition-colors"
    >
      {/* Left: Mobile Toggle & Stitch Search bar */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl bg-[#F4EEDA] dark:bg-[#1E2332] text-[#4B4731] dark:text-[#C4BDA8] hover:text-[#1E1C10] dark:hover:text-white hover:bg-[#EEE8D4] dark:hover:bg-[#262C3F] transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search matching Stitch rounded-full design */}
        <div
          className="hidden sm:flex items-center gap-2.5 bg-[#F4EEDA] dark:bg-[#181C28] border-2 border-[#CDC7AA]/60 dark:border-white/10 rounded-full px-4 py-1.5 w-64 lg:w-80 focus-within:border-[#6A5F00] dark:focus-within:border-[#FFE600] focus-within:bg-white dark:focus-within:bg-[#1E2332] transition-all shadow-inner"
        >
          <Search className="h-4 w-4 text-[#7C775F] dark:text-[#8F8875] flex-shrink-0" />
          <input
            type="text"
            placeholder="Search paths, skills... (⌘K)"
            className="bg-transparent text-xs text-[#1E1C10] dark:text-[#F5F0E1] placeholder:text-[#7C775F] dark:placeholder:text-[#8F8875] font-medium focus:outline-none w-full"
          />
        </div>
      </div>

      {/* Right: Theme Toggle, Branch Selector, Role indicator, Notifications & User Profile */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="w-9 h-9 rounded-full bg-[#FAF3DF] dark:bg-[#181C28] hover:bg-[#F4EEDA] dark:hover:bg-[#1E2332] border border-[#CDC7AA]/60 dark:border-white/10 flex items-center justify-center text-[#1E1C10] dark:text-[#FFE600] transition-all shadow-sm cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Branch Switcher Pill for Students */}
        {!isFaculty && (
          <div className="relative">
            <button
              onClick={() => setShowBranchMenu(!showBranchMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF3DF] dark:bg-[#181C28] hover:bg-[#F4EEDA] dark:hover:bg-[#1E2332] border border-[#CDC7AA]/60 dark:border-white/10 text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1] transition-all shadow-sm cursor-pointer"
              title="Change your engineering branch"
            >
              <span>{currentBranchObj.icon}</span>
              <span className="hidden md:inline">{currentBranchObj.id}</span>
              <ChevronDown className="h-3 w-3 text-[#7C775F] dark:text-[#8F8875]" />
            </button>

            {showBranchMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowBranchMenu(false)} />
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-[#141822] border border-[#CDC7AA] dark:border-white/15 rounded-2xl z-20 overflow-hidden shadow-2xl p-1.5 animate-in fade-in zoom-in duration-150 text-xs">
                  <div className="p-2 border-b border-[#CDC7AA]/30 dark:border-white/10 text-[10px] font-bold text-[#7C775F] dark:text-[#8F8875] uppercase">
                    Select Your Branch
                  </div>
                  <div className="py-1 space-y-0.5">
                    {BRANCH_OPTIONS.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => {
                          setStudentBranch(b.id);
                          setShowBranchMenu(false);
                        }}
                        className={`w-full px-3 py-2 text-left rounded-xl font-bold flex items-center justify-between transition-colors cursor-pointer ${
                          studentBranch === b.id
                            ? 'bg-[#FFE600] text-[#1E1C10]'
                            : 'hover:bg-[#FAF3DF] dark:hover:bg-white/10 text-[#1E1C10] dark:text-[#F5F0E1]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{b.icon}</span>
                          <span>{b.label}</span>
                        </span>
                        {studentBranch === b.id && <span className="text-xs">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Role Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF3DF] dark:bg-[#181C28] border border-[#CDC7AA]/50 dark:border-white/10 text-xs font-bold">
          {isFaculty ? (
            <>
              <GraduationCap className="h-3.5 w-3.5 text-[#726600] dark:text-[#FFE600]" />
              <span className="text-[#726600] dark:text-[#FFE600]">TPO Officer</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[#4B4731] dark:text-[#C4BDA8]">Student</span>
            </>
          )}
        </div>

        {/* Notifications (Students only — avoid hardcoded mock alerts in Admin mode) */}
        {!isFaculty && (
          <div className="relative">
            <button
              onClick={() => setShowNotif(!showNotif)}
              className="relative w-10 h-10 rounded-full bg-[#F4EEDA] dark:bg-[#181C28] border border-[#CDC7AA]/50 dark:border-white/10 flex items-center justify-center text-[#1E1C10] dark:text-[#F5F0E1] hover:bg-[#EEE8D4] dark:hover:bg-[#1E2332] transition-colors cursor-pointer"
              aria-label="Toggle notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-[#FF6B6B] rounded-full border-2 border-[#FFF9E9] dark:border-[#181C28]" />
              )}
            </button>

            {showNotif && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowNotif(false)} />
                <div
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#141822] border border-[#CDC7AA] dark:border-white/15 rounded-2xl z-20 overflow-hidden shadow-2xl p-2 animate-in fade-in zoom-in duration-150"
                >
                  <div className="p-3 border-b border-[#CDC7AA]/30 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1E1C10] dark:text-[#F5F0E1]">Notifications</span>
                    <span className="text-[10px] bg-[#FFE600] text-[#726600] font-bold px-2 py-0.5 rounded-full">
                      {unreadCount} new
                    </span>
                  </div>
                  <div className="max-h-60 overflow-y-auto p-1 space-y-1">
                    {mockNotifications.map((n) => (
                      <div
                        key={n.id}
                        className="p-2.5 rounded-xl hover:bg-[#FAF3DF] dark:hover:bg-white/5 transition-colors text-xs space-y-0.5"
                      >
                        <p className="text-[11px] text-[#1E1C10] dark:text-[#F5F0E1] leading-snug font-semibold">{n.message}</p>
                        <span className="text-[9px] text-[#7C775F] dark:text-[#8F8875]">{n.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* User avatar menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-10 h-10 rounded-full bg-[#FFE600] border border-[#CDC7AA] dark:border-white/20 flex items-center justify-center shadow-sm text-[#726600] font-bold text-xs hover:scale-105 transition-transform"
            aria-label="User account"
          >
            {user.initials}
          </button>

          {showProfileMenu && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#141822] border border-[#CDC7AA] dark:border-white/15 rounded-2xl z-20 overflow-hidden shadow-2xl p-2 animate-in fade-in zoom-in duration-150 text-xs">
                <div className="p-2.5 border-b border-[#CDC7AA]/30 dark:border-white/10">
                  <p className="font-bold text-[#1E1C10] dark:text-[#F5F0E1]">{user.name}</p>
                  <p className="text-[11px] text-[#726600] dark:text-[#FFE600] font-semibold">{user.track}</p>
                  <p className="text-[10px] text-[#7C775F] dark:text-[#8F8875] truncate">{user.email}</p>
                </div>

                <div className="py-1 space-y-0.5">
                  <button
                    onClick={handleLogout}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400 font-medium flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
