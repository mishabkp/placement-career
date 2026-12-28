import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Mail,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SmartToy } from '../../components/icons/StitchIcons';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const { login, isLoading, authError, clearAuthError } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLocalError(null);
    clearAuthError();

    if (!email || !password) {
      setLocalError('Please enter your email and password.');
      return;
    }

    try {
      await login(email, password, 'student');
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setLocalError(msg);
    }
  };

  const displayError = localError || authError;

  return (
    <div className="w-full flex flex-col items-center text-center">
      {/* Minimal Emblem */}
      <div className="w-11 h-11 rounded-2xl bg-[#FFE600] text-[#1A1A1A] flex items-center justify-center shadow-sm mb-4">
        <SmartToy className="h-6 w-6 text-[#1A1A1A]" />
      </div>

      {/* Centered Clean Heading */}
      <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-[#1E1C10] leading-tight">
        Welcome back
      </h1>
      <p className="text-xs sm:text-[13px] text-neutral-500 mt-1.5 mb-7">
        Please enter your details.
      </p>

      {/* Error */}
      {displayError && (
        <div className="w-full mb-4 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium text-left">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{displayError}</span>
        </div>
      )}

      {/* Pill-Input Form */}
      <form className="w-full space-y-3.5" onSubmit={handleLogin}>
        {/* Email Pill */}
        <div className="relative">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full pl-5 pr-11 py-3 rounded-full bg-white border border-neutral-200 text-sm text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
          />
          <Mail className="h-4 w-4 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Password Pill */}
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full pl-5 pr-11 py-3 rounded-full bg-white border border-neutral-200 text-sm text-[#1E1C10] placeholder-neutral-400 focus:outline-none focus:border-[#0A3D36] focus:ring-2 focus:ring-[#0A3D36]/15 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#0A3D36] transition-colors cursor-pointer"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between px-2 pt-0.5 text-[11px]">
          <label className="flex items-center gap-2 text-neutral-600 cursor-pointer select-none">
            <input
              type="checkbox"
              className="rounded border-neutral-300 text-[#0A3D36] focus:ring-[#0A3D36]/25 h-3.5 w-3.5"
            />
            <span>Remember for 30 days</span>
          </label>
          <Link to="#" className="text-neutral-400 hover:text-[#0A3D36] font-medium transition-colors">
            Forgot password?
          </Link>
        </div>

        {/* Primary Pill CTA */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3 rounded-full bg-[#0A3D36] hover:bg-[#062C27] text-white font-semibold text-sm shadow-[0_10px_28px_-8px_rgba(10,61,54,0.65)] flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            'Login'
          )}
        </button>
      </form>

      {/* Clean Minimal Divider & Quick Switch */}
      <div className="w-full flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-neutral-100" />
        <span className="text-[11px] text-neutral-400">or</span>
        <div className="flex-1 h-px bg-neutral-100" />
      </div>

      <div className="flex items-center justify-center gap-2.5">
        <Link
          to="/register"
          className="px-4 py-2 rounded-full border border-neutral-200 hover:border-[#0A3D36] text-xs font-medium text-neutral-700 hover:text-[#0A3D36] transition-colors"
        >
          Create account
        </Link>
        <Link
          to="/tpo-login"
          className="px-4 py-2 rounded-full border border-neutral-200 hover:border-[#0A3D36] text-xs font-medium text-neutral-700 hover:text-[#0A3D36] transition-colors"
        >
          Faculty Login
        </Link>
      </div>
    </div>
  );
}
