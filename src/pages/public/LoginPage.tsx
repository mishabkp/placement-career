import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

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
    <div className="w-full max-w-[440px] space-y-5">
      {/* Compact Heading */}
      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Welcome back
        </h2>
        <p className="text-xs sm:text-sm text-[#9A9484]">
          Sign in to continue your campus placement prep.
        </p>
      </div>

      {/* Error Message */}
      {displayError && (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{displayError}</span>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleLogin}>
        {/* Email */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-medium text-[#CFC8B6] tracking-wide">
            Student Email
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-[#7D7768] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="email"
              placeholder="student@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-medium text-[#CFC8B6] tracking-wide">
            Password
          </label>
          <div className="relative">
            <Lock className="h-4 w-4 text-[#7D7768] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-[#6D685A] focus:outline-none focus:border-[#FFE600] focus:ring-2 focus:ring-[#FFE600]/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D7768] hover:text-[#FFE600] transition-colors cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="flex items-center gap-2 text-[#A8A291] cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-white/20 bg-white/5 text-[#FFE600] focus:ring-[#FFE600]/30 h-3.5 w-3.5"
            />
            <span>Remember me</span>
          </label>
          <Link to="#" className="font-medium text-[#FFE600] hover:underline">
            Forgot password?
          </Link>
        </div>

        {/* Primary CTA */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-xl bg-[#FFE600] hover:bg-[#DEC800] text-[#1A1A1A] font-semibold text-sm shadow-[0_10px_30px_rgba(255,230,0,0.22)] flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign In to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Bottom Switch */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9A9484]">
        <span>
          New here?{' '}
          <Link to="/register" className="text-[#FFE600] font-medium hover:underline">
            Create free account
          </Link>
        </span>
        <Link to="/tpo-login" className="sm:hidden text-[#00F5D4] font-medium hover:underline">
          Faculty Login →
        </Link>
      </div>
    </div>
  );
}
