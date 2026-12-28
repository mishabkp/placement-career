import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const BRANCHES = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL'];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('CSE');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const { register, isLoading, authError, clearAuthError } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearAuthError();

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setLocalError('Passwords do not match.');
      return;
    }

    try {
      await register(name, email, password, 'student', college, branch);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed.';
      setLocalError(msg);
    }
  };

  const displayError = localError || authError;
  const lenOk = password.length >= 6;
  const matchOk = password === confirm && confirm.length > 0;

  return (
    <div className="w-full space-y-4">
      {/* Compact Heading */}
      <div className="space-y-0.5">
        <h2 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
          Create student account
        </h2>
        <p className="text-xs text-[#9A9484]">
          Get your personalized roadmap, ATS checks &amp; AI mocks — all on one screen.
        </p>
      </div>

      {/* Error */}
      {displayError && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{displayError}</span>
        </div>
      )}

      {/* Compact 2-Column Zero-Scroll Form */}
      <form className="space-y-3" onSubmit={handleRegister}>
        {/* Row 1: Name | Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-[#CFC8B6]">
              Full Name
            </label>
            <div className="relative">
              <User className="h-3.5 w-3.5 text-[#7D7768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Arjun Menon"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-[#CFC8B6]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="h-3.5 w-3.5 text-[#7D7768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                placeholder="arjun@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Row 2: College Name */}
        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-[#CFC8B6]">
            College Name
          </label>
          <div className="relative">
            <Building2 className="h-3.5 w-3.5 text-[#7D7768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="MGM College of Engineering"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
            />
          </div>
        </div>

        {/* Row 3: Branch Selector */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-medium text-[#CFC8B6]">
            Engineering Branch
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {BRANCHES.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={`py-1.5 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                  branch === b
                    ? 'bg-[#FFE600] text-[#1A1A1A] border-[#FFE600] shadow-sm'
                    : 'bg-white/[0.03] border-white/10 text-[#9A9484] hover:border-[#FFE600]/40 hover:text-white'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* Row 4: Password | Confirm Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-[#CFC8B6]">
              Password
            </label>
            <div className="relative">
              <Lock className="h-3.5 w-3.5 text-[#7D7768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Min. 6 chars"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-9 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7D7768] hover:text-[#FFE600] cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-[#CFC8B6]">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="h-3.5 w-3.5 text-[#7D7768] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showConfirm ? 'text' : 'password'}
                placeholder="Re-enter password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                className="w-full pl-9 pr-9 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7D7768] hover:text-[#FFE600] cursor-pointer"
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirm ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Slim Password Validation Strip */}
        <div className="flex flex-wrap items-center gap-4 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
              lenOk ? 'text-[#00F5D4]' : 'text-[#8F8978]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>6+ characters</span>
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
              matchOk ? 'text-[#00F5D4]' : 'text-[#8F8978]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Passwords match</span>
          </span>
        </div>

        {/* Primary CTA */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 sm:py-3 rounded-xl bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-semibold text-sm shadow-[0_10px_30px_rgba(255,230,0,0.22)] flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Creating account...</span>
            </>
          ) : (
            <>
              <span>Create Free Account</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Bottom Switch */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9A9484]">
        <span>
          Already have an account?{' '}
          <Link to="/login" className="text-[#FFE600] font-medium hover:underline">
            Sign in here
          </Link>
        </span>
        <span className="text-[10px] text-[#7D7768]">No credit card required</span>
      </div>
    </div>
  );
}
