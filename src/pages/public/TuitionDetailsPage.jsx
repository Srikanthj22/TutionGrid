import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  ExternalLink,
  Lock,
  GraduationCap,
  BookOpen,
  IndianRupee,
  MonitorSmartphone,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { tuitionService } from '../../services/tuitionService';
import { applicationService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';
import { buildGoogleMapsUrl, formatPostedDate } from '../../utils/links';

export function TuitionDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const [state, setState] = useState({ loading: true, tuition: null, error: null });
  const [applyMsg, setApplyMsg] = useState('');
  const [applyStatus, setApplyStatus] = useState({ done: false, error: '', loading: false });

  useEffect(() => {
    if (!isAuthenticated) {
      setState({ loading: false, tuition: null, error: null });
      return undefined;
    }

    let active = true;
    setState({ loading: true, tuition: null, error: null });
    tuitionService
      .getById(id)
      .then((res) => {
        if (active) setState({ loading: false, tuition: res.tuition, error: null });
      })
      .catch((err) => {
        if (active) setState({ loading: false, tuition: null, error: err.message });
      });

    return () => {
      active = false;
    };
  }, [id, isAuthenticated]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplyStatus({ done: false, error: '', loading: true });
    try {
      await applicationService.applyToTuition(id, applyMsg);
      setApplyStatus({ done: true, error: '', loading: false });
      setApplyMsg('');
    } catch (err) {
      setApplyStatus({ done: false, error: err.message, loading: false });
    }
  };

  if (!isAuthenticated) {
    const returnTo = encodeURIComponent(`/tuitions/${id}`);
    return (
      <main className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFBD4] text-[#254A05]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-[#101210]">
          Sign in to view this tuition
        </h1>
        <p className="mt-3 text-[15px] text-[#4D534B]">
          Only registered Tutors and Admins can view tuition details and submit applications.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to={`/login?returnTo=${returnTo}`} variant="primary" size="lg" showArrow>
            Login
          </Button>
          <Button to={`/register?returnTo=${returnTo}`} variant="secondaryLight" size="lg">
            Join as Tutor
          </Button>
        </div>
      </main>
    );
  }

  if (state.loading) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="h-44 animate-pulse rounded-2xl border border-[#E2E5DD] bg-white" />
      </main>
    );
  }

  const tuition = state.tuition;
  if (!tuition) {
    return (
      <main className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-display text-3xl font-bold text-[#101210]">
          {state.error ? 'Could not load tuition' : 'Tuition listing not found'}
        </h1>
        <p className="mt-3 text-[15px] text-[#4D534B]">
          {state.error || 'This listing may have been closed or removed.'}
        </p>
        <div className="mt-7 flex justify-center">
          <Button to="/tuitions" variant="primary" showArrow>
            Back to Find Tuitions
          </Button>
        </div>
      </main>
    );
  }

  const isOfflineOrHybrid = tuition.teachingMode === 'Offline' || tuition.teachingMode === 'Both';
  const mapsUrl = buildGoogleMapsUrl({ location: tuition.location });

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
          <Link
            to="/tuitions"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white/70 hover:text-[#A3F730]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Find Tuitions</span>
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={tuition.status} size="md" />
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-[12px] text-white/80">
                  {tuition.teachingMode}
                </span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.12] sm:text-4xl lg:text-[42px]">
                {tuition.title}
              </h1>
              <p className="mt-3 text-[14.5px] text-white/65">
                Posted {formatPostedDate(tuition.createdAt)} • {tuition.location}
              </p>
            </div>

            <div className="shrink-0 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-4 lg:text-right">
              <span className="block text-[11px] font-medium uppercase tracking-wider text-white/60">
                Expected Fee
              </span>
              <span className="mt-1 inline-flex items-center gap-0.5 font-display text-2xl font-bold text-[#A3F730]">
                <IndianRupee className="h-5 w-5" aria-hidden="true" />
                {(tuition.expectedFee || '').replace(/^₹\s*/, '')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <MetaTile icon={BookOpen} label="Subjects" value={(tuition.subjects || []).join(', ')} />
              <MetaTile icon={GraduationCap} label="Class Level" value={tuition.classLevel} />
              <MetaTile icon={MonitorSmartphone} label="Teaching Mode" value={tuition.teachingMode} />
              <MetaTile icon={MapPin} label="Location" value={tuition.location} />
            </div>

            <div className="rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#101210]">Description</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F463D] whitespace-pre-line">
                {tuition.description}
              </p>
            </div>

            {isOfflineOrHybrid && (
              <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#5B8E10]">
                    Offline Location
                  </span>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#101210]">
                    {tuition.location}
                  </h2>
                </div>
                <Button href={mapsUrl} external variant="secondaryLight" icon={ExternalLink}>
                  View Location on Google Maps
                </Button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-[92px] rounded-2xl border border-[#E2E5DD] bg-white p-6">
              {user?.role === 'ADMIN' ? (
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#101210]">Admin Controls</h2>
                  <p className="text-[13.5px] text-[#4D534B]">
                    Manage status, edits, and applications from your Admin dashboard.
                  </p>
                  <Button to="/admin/tuitions" variant="dark" className="w-full" showArrow>
                    Manage Tuitions
                  </Button>
                </div>
              ) : applyStatus.done ? (
                <div className="space-y-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#A3F730] text-[#0B0D0A]">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-semibold text-[#101210]">Application Sent!</h2>
                  <p className="text-[13.5px] text-[#4D534B]">
                    Track its status anytime under My Applications.
                  </p>
                  <Button to="/my-applications" variant="primary" className="w-full" showArrow>
                    My Applications
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <h2 className="font-display text-xl font-semibold text-[#101210]">
                    Apply for this tuition
                  </h2>
                  {applyStatus.error && (
                    <p className="rounded-lg bg-[#FEF2F1] px-3 py-2 text-[12.5px] text-[#B42318]">
                      {applyStatus.error}
                    </p>
                  )}
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-[#1F231E]">
                      Message to Admin (optional)
                    </span>
                    <textarea
                      rows={4}
                      value={applyMsg}
                      onChange={(e) => setApplyMsg(e.target.value)}
                      placeholder="Briefly share your relevant experience and availability..."
                      className="w-full rounded-lg border border-[#D4D8CE] bg-[#F9FAF7] p-3 text-[13.5px] text-[#101210] focus:border-[#101210] focus:bg-white focus:outline-none resize-y"
                    />
                  </label>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={Send}
                    disabled={applyStatus.loading || tuition.status !== 'Active'}
                    className="w-full"
                  >
                    {applyStatus.loading ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function MetaTile({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-[#E2E5DD] bg-white p-4">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#6C736A]">
        <Icon className="h-3.5 w-3.5 text-[#5B8E10]" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <p className="mt-1.5 text-[14px] font-semibold leading-snug text-[#101210]">{value || '—'}</p>
    </div>
  );
}
