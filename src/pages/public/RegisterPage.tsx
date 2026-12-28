import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Building2,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SmartToy } from '../../components/icons/StitchIcons';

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

  return (
    <div className="w-full flex flex-col items-center text-center">
      {/* Minimal Emblem */}
      <div className="w-10 h-10 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shadow-sm mb-3">
        <SmartToy className="h-5 w-5 text-[#1A1A1A]" />
      </div>

      <h1 className="text-[25px] sm:text-[28px] font-bold tracking-tight text-[#1E1C10] leading-tight">
        Create account
      </h1>
      <p className="text-xs text-neutral-500 mt-1 mb-5">
        Start your placement journey in seconds.
      </p>

      {/* Error */}
      {displayError && (
        <div className="w-full mb-3 flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-[11px] font-medium text-left">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{displayError}</span>
        </div>
      )}

      {/* Zero-Scroll Minimal Pill Form */}
      <form className="w-full space-y-2.5" onSubmit={handleRegister}>
        {/* Full Name */}
        <div className="relative">
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full pl-5 pr-10 py-2.5 rounded-full bg-white border border-neutral-200 text-xs sm:text-[13px] text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
          />
          <User className="h-4 w-4 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Email */}
        <div className="relative">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full pl-5 pr-10 py-2.5 rounded-full bg-white border border-neutral-200 text-xs sm:text-[13px] text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
          />
          <Mail className="h-4 w-4 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* College */}
        <div className="relative">
          <input
            type="text"
            placeholder="College name"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            className="w-full pl-5 pr-10 py-2.5 rounded-full bg-white border border-neutral-200 text-xs sm:text-[13px] text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
          />
          <Building2 className="h-4 w-4 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Compact Branch Pill Row */}
        <div className="grid grid-cols-5 gap-1.5 py-0.5">
          {BRANCHES.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranch(b)}
              className={`py-1.5 rounded-full text-[10px] font-semibold border transition-all cursor-pointer ${
                branch === b
                  ? 'bg-[#0A3D36] text-white border-[#0A3D36]'
                  : 'bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-[#0A3D36]/40 hover:text-[#0A3D36]'
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* Password & Confirm Side by Side on sm+, stacked on ultra-narrow mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-2">
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-4 pr-9 py-2.5 rounded-full bg-white border border-neutral-200 text-xs sm:text-[13px] text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#0A3D36] cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>

          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              placeholder="Confirm"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className="w-full pl-4 pr-9 py-2.5 rounded-full bg-white border border-neutral-200 text-xs sm:text-[13px] text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#0A3D36] cursor-pointer"
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              {showConfirm ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Primary Pill CTA */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-1.5 py-2.5 sm:py-3 rounded-full bg-[#0A3D36] hover:bg-[#062C27] text-white font-semibold text-sm shadow-[0_10px_28px_-8px_rgba(10,61,54,0.65)] flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Creating account...</span>
            </>
          ) : (
            'Sign Up'
          )}
        </button>
      </form>

      {/* Clean Minimal Divider */}
      <div className="w-full flex items-center gap-3 my-4">
        <div className="flex-1 h-px bg-neutral-100" />
        <span className="text-[11px] text-neutral-400">or</span>
        <div className="flex-1 h-px bg-neutral-100" />
      </div>

      <p className="text-xs text-neutral-500">
        Already have an account?{' '}
        <Link to="/login" className="text-[#0A3D36] font-semibold hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
