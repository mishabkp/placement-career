import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Eye, EyeOff, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function FacultyLoginPage() {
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
      setLocalError('Please enter your institutional email and password.');
      return;
    }

    try {
      await login(email, password, 'faculty');
      navigate('/faculty-portal');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setLocalError(msg);
    }
  };

  const displayError = localError || authError;

  return (
    <div className="w-full max-w-md">
      <div
        className="bg-[#11151D] rounded-3xl border border-amber-500/30 p-8 space-y-6 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(245,158,11,0.12)]"
      >
        {/* Header */}
        <div className="text-center space-y-1.5">
          <div
            className="mx-auto w-14 h-14 bg-amber-500 border border-amber-400 rounded-2xl flex items-center justify-center mb-4 shadow-glow-sm"
          >
            <ShieldCheck className="h-7 w-7 text-black" />
          </div>
          <span className="inline-block px-3 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[11px] font-bold uppercase tracking-wider">
            Authorized Personnel Only
          </span>
          <h2 className="text-3xl font-extrabold text-white">Faculty / TPO Portal</h2>
          <p className="text-sm font-medium text-gray-400">
            Institutional Placement Cell &amp; Admin Access
          </p>
        </div>

        {/* Error Message */}
        {displayError && (
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{displayError}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleLogin}>
          <Input
            label="Institutional Email"
            type="email"
            placeholder="tpo.officer@college.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-amber-400 focus:outline-none"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            }
          />

          <div className="block pt-2">
            <Button type="submit" fullWidth size="lg" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying credentials...
                </span>
              ) : (
                'Login to Faculty / TPO Portal'
              )}
            </Button>
          </div>
        </form>

        <div className="text-center space-y-2 pt-3 border-t border-gray-800">
          <p className="text-xs text-gray-500">
            Faculty / TPO accounts are provisioned by institution administrators.
          </p>
          <p className="text-sm font-medium text-gray-400">
            Are you a student?{' '}
            <Link to="/login" className="font-bold text-amber-400 hover:underline">
              Student Login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
