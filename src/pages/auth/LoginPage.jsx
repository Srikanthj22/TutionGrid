import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { validateLoginForm } from '../../utils/validators';
import { Button } from '../../components/ui/Button';
import { LearnGridLogo } from '../../components/ui/LearnGridLogo';

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnTo = searchParams.get('returnTo');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const validation = validateLoginForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    try {
      const user = await login(form);
      if (returnTo) {
        navigate(returnTo, { replace: true });
      } else if (user?.role === 'ADMIN') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/tuitions', { replace: true });
      }
    } catch (err) {
      setAuthError(err.message || 'Sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-20">
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE0D6] bg-white lg:grid-cols-12">
        <div className="bg-hero-grid flex flex-col justify-between p-8 text-white sm:p-10 lg:col-span-5">
          <div>
            <LearnGridLogo theme="dark" />
            <h1 className="mt-10 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.12]">
              Welcome back.
            </h1>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-white/70">
              Sign in with your Admin or registered Tutor email and password to access your
              dashboard and tuition listings.
            </p>
          </div>
          <p className="mt-10 text-[12px] text-white/45">
            Protected by JWT authentication on your NestJS + MongoDB backend.
          </p>
        </div>

        <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
          <h2 className="font-display text-2xl font-bold text-[#101210] sm:text-[26px]">Login</h2>
          <p className="mt-1.5 text-[14px] text-[#4D534B]">
            New tutor?{' '}
            <Link
              to={`/register${returnTo ? `?returnTo=${encodeURIComponent(returnTo)}` : ''}`}
              className="font-semibold text-[#101210] underline decoration-[#A3F730] decoration-2 underline-offset-4"
            >
              Join as Tutor
            </Link>
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#F2C6C2] bg-[#FEF2F1] px-4 py-3 text-[13.5px] text-[#8F241A]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                Email Address <span className="text-[#C23426]">*</span>
              </span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="admin@tuitiongrid.in"
                className={`h-11 w-full rounded-lg border bg-[#F9FAF7] px-3.5 text-[14px] text-[#101210] placeholder:text-[#848B82] focus:bg-white focus:outline-none ${
                  errors.email ? 'border-[#D92D20]' : 'border-[#D4D8CE] focus:border-[#101210]'
                }`}
              />
              {errors.email && (
                <span className="mt-1.5 block text-[12.5px] text-[#B42318]">{errors.email}</span>
              )}
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                Password <span className="text-[#C23426]">*</span>
              </span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, password: e.target.value }));
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="Enter your password"
                  className={`h-11 w-full rounded-lg border bg-[#F9FAF7] pl-3.5 pr-11 text-[14px] text-[#101210] placeholder:text-[#848B82] focus:bg-white focus:outline-none ${
                    errors.password ? 'border-[#D92D20]' : 'border-[#D4D8CE] focus:border-[#101210]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6C736A] hover:text-[#101210] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <span className="mt-1.5 block text-[12.5px] text-[#B42318]">{errors.password}</span>
              )}
            </label>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              showArrow
              disabled={submitting}
              className="w-full"
            >
              {submitting ? 'Signing in...' : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
