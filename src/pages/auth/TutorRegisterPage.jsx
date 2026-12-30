import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { validateTutorRegistration } from '../../utils/validators';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';

const QUALIFICATIONS = [
  'B.Tech / B.E.',
  'M.Tech / M.E.',
  'B.Sc',
  'M.Sc',
  'B.Com / M.Com',
  'B.A / M.A',
  'B.Ed / M.Ed',
  'MBBS / Medical Student',
  'PhD / Research Scholar',
  'Other Graduate',
];

const EXPERIENCE_LEVELS = [
  'Fresher (0–1 year)',
  '1–3 years',
  '3–5 years',
  '5–10 years',
  '10+ years',
];

const TEACHING_MODES = ['Online', 'Offline', 'Both'];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  password: '',
  city: '',
  qualification: '',
  subjects: '',
  experience: '',
  teachingMode: 'Both',
  availability: '',
  bio: '',
};

export function TutorRegisterPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successUser, setSuccessUser] = useState(null);

  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const returnTo = searchParams.get('returnTo');

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const validationErrors = validateTutorRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const user = await register(form);
      setSuccessUser(user);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setSubmitError(err.message || 'Could not complete registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
              <span>Tutor Registration</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
              Create your tutor profile
            </h1>
            <p className="mt-3.5 text-[15px] leading-relaxed text-white/70 sm:text-base">
              Register as a Tutor to browse active tuition listings and submit applications directly.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 lg:py-14">
        {successUser ? (
          <div className="rounded-2xl border border-[#CBEB9B] bg-white p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#A3F730] text-[#0B0D0A]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#101210] sm:text-3xl">
              Welcome{successUser?.name ? `, ${successUser.name}` : ''}!
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4D534B]">
              Your tutor account and profile are saved in MongoDB. Your profile is pending admin
              verification, and you can already browse active tuitions and apply.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                onClick={() => navigate(returnTo || '/tuitions')}
                variant="primary"
                size="lg"
                showArrow
              >
                Find Tuitions
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8 lg:p-10"
          >
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEFE8] pb-5">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#101210]">
                  Tutor Account &amp; Profile
                </h2>
                <p className="mt-1 text-[13px] text-[#6C736A]">
                  Fields marked with <span className="font-semibold text-[#C23426]">*</span> are required.
                </p>
              </div>
              <Link
                to={returnTo ? `/login?returnTo=${encodeURIComponent(returnTo)}` : '/login'}
                className="text-[13.5px] font-medium text-[#101210] underline decoration-[#A3F730] decoration-2 underline-offset-4 hover:opacity-80"
              >
                Already registered? Login
              </Link>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-2.5 rounded-lg border border-[#F2C6C2] bg-[#FEF2F1] px-4 py-3 text-[13.5px] text-[#8F241A]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            <fieldset>
              <legend className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5B8E10]">
                01 • Account Credentials
              </legend>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Full Name" name="fullName" required error={errors.fullName}>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={inputClass(errors.fullName)}
                  />
                </Field>

                <Field label="Email Address" name="email" required error={errors.email}>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass(errors.email)}
                  />
                </Field>

                <Field label="Password" name="password" required error={errors.password}>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={(e) => updateField('password', e.target.value)}
                      placeholder="Minimum 8 characters"
                      className={`${inputClass(errors.password)} pr-11`}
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
                </Field>

                <Field label="City / Location" name="city" required error={errors.city}>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Jubilee Hills, Hyderabad"
                    className={inputClass(errors.city)}
                  />
                </Field>
              </div>
            </fieldset>

            <fieldset className="mt-10 border-t border-[#ECEFE8] pt-8">
              <legend className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5B8E10]">
                02 • Teaching Profile
              </legend>

              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Highest Qualification" name="qualification" required error={errors.qualification}>
                  <select
                    name="qualification"
                    value={form.qualification}
                    onChange={(e) => updateField('qualification', e.target.value)}
                    className={inputClass(errors.qualification)}
                  >
                    <option value="">Select qualification</option>
                    {QUALIFICATIONS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Teaching Experience" name="experience" required error={errors.experience}>
                  <select
                    name="experience"
                    value={form.experience}
                    onChange={(e) => updateField('experience', e.target.value)}
                    className={inputClass(errors.experience)}
                  >
                    <option value="">Select experience</option>
                    {EXPERIENCE_LEVELS.map((exp) => (
                      <option key={exp} value={exp}>
                        {exp}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Subjects (comma separated)" name="subjects" required error={errors.subjects}>
                    <input
                      type="text"
                      name="subjects"
                      value={form.subjects}
                      onChange={(e) => updateField('subjects', e.target.value)}
                      placeholder="e.g. Mathematics, Physics, Computer Science"
                      className={inputClass(errors.subjects)}
                    />
                  </Field>
                </div>

                <div>
                  <span className="mb-2 block text-[13px] font-medium text-[#1F231E]">
                    Preferred Teaching Mode <span className="text-[#C23426]">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2" role="radiogroup">
                    {TEACHING_MODES.map((m) => {
                      const selected = form.teachingMode === m;
                      return (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => updateField('teachingMode', m)}
                          className={`h-11 rounded-lg border text-[13.5px] font-medium transition-all cursor-pointer ${
                            selected
                              ? 'border-[#101210] bg-[#101210] text-white'
                              : 'border-[#D4D8CE] bg-[#F9FAF7] text-[#3F463D] hover:border-[#101210]'
                          }`}
                        >
                          {m}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Field label="Availability (optional)" name="availability" error={errors.availability}>
                  <input
                    type="text"
                    name="availability"
                    value={form.availability}
                    onChange={(e) => updateField('availability', e.target.value)}
                    placeholder="e.g. Weekdays 5 PM – 8 PM"
                    className={inputClass(errors.availability)}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Short Bio (optional)" name="bio" error={errors.bio}>
                    <textarea
                      name="bio"
                      rows={3}
                      value={form.bio}
                      onChange={(e) => updateField('bio', e.target.value)}
                      placeholder="Briefly describe your teaching approach and syllabus strengths..."
                      className={`${inputClass(errors.bio)} h-auto py-3 resize-y`}
                    />
                  </Field>
                </div>
              </div>
            </fieldset>

            <div className="mt-8 flex justify-end border-t border-[#ECEFE8] pt-6">
              <Button type="submit" variant="primary" size="lg" showArrow disabled={submitting}>
                {submitting ? 'Creating Account...' : 'Create Tutor Account'}
              </Button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}

function Field({ label, name, required, error, children }) {
  return (
    <label htmlFor={name} className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
        {label} {required && <span className="text-[#C23426]">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 block text-[12.5px] font-medium text-[#B42318]" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

function inputClass(hasError) {
  return [
    'h-11 w-full rounded-lg border bg-[#F9FAF7] px-3.5 text-[14px] text-[#101210] placeholder:text-[#848B82] transition-colors focus:bg-white focus:outline-none',
    hasError
      ? 'border-[#D92D20] focus:border-[#B42318]'
      : 'border-[#D4D8CE] focus:border-[#101210]',
  ].join(' ');
}
