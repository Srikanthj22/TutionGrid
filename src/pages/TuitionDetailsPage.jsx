import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  ExternalLink,
  Lock,
  MessageCircle,
  HelpCircle,
  PhoneCall,
  Users,
  CalendarDays,
  GraduationCap,
  BookOpen,
  IndianRupee,
  CheckCircle2,
  ShieldCheck,
  MonitorSmartphone,
  Database,
} from 'lucide-react';
import { tuitionService } from '../services/tuitionService';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { TuitionCard } from '../components/ui/TuitionCard';
import {
  buildGoogleMapsUrl,
  buildWhatsAppUrl,
  formatPostedDate,
} from '../utils/links';

export function TuitionDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();

  const [state, setState] = useState({
    loading: true,
    tuition: null,
    related: [],
    apiConnected: tuitionService.isConnected(),
    error: null,
  });

  useEffect(() => {
    let active = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    tuitionService
      .getById(id)
      .then(async (res) => {
        if (!active) return;
        const related = res.tuition
          ? await tuitionService.getRelated(res.tuition._id || res.tuition.id, res.tuition.subject, 3)
          : [];
        if (active) {
          setState({
            loading: false,
            tuition: res.tuition,
            related,
            apiConnected: res.apiConnected,
            error: null,
          });
        }
      })
      .catch((err) => {
        if (active) {
          setState({
            loading: false,
            tuition: null,
            related: [],
            apiConnected: true,
            error: err.message,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, isAuthenticated]);

  if (state.loading) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="h-40 animate-pulse rounded-2xl bg-white border border-[#E2E5DD]" />
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-80 animate-pulse rounded-2xl bg-white border border-[#E2E5DD] lg:col-span-8" />
          <div className="h-80 animate-pulse rounded-2xl bg-white border border-[#E2E5DD] lg:col-span-4" />
        </div>
      </main>
    );
  }

  const tuition = state.tuition;

  if (!tuition) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFBD4] text-[#254A05]">
          <Database className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-[#101210]">
          {state.error
            ? 'Unable to load tuition details'
            : !state.apiConnected
              ? 'Database not connected yet'
              : 'Tuition listing not found'}
        </h1>
        <p className="mt-3 text-[15px] text-[#4D534B]">
          {state.error
            ? state.error
            : !state.apiConnected
              ? 'Configure VITE_API_BASE_URL in your .env file to fetch live tuition records from your database.'
              : 'This listing may have been removed or the URL may be incomplete.'}
        </p>
        <div className="mt-7 flex justify-center">
          <Button to="/tuitions" variant="primary" showArrow>
            Back to Find Tuitions
          </Button>
        </div>
      </main>
    );
  }

  const tuitionId = tuition._id || tuition.id;
  const isOfflineOrHybrid = tuition.mode === 'Offline' || tuition.mode === 'Both';
  const mapsUrl = buildGoogleMapsUrl(tuition);
  const returnToParam = encodeURIComponent(`/tuitions/${tuitionId}`);
  const restricted = tuition.restricted || null;

  const joinWhatsAppUrl = buildWhatsAppUrl(
    restricted?.whatsappNumber,
    `Hi LearnGrid Coordinator, I am interested in tuition ${tuition.code || ''}: "${tuition.title}". My registered name is ${user?.fullName || 'Tutor'}.`
  );

  const askQuestionUrl = buildWhatsAppUrl(
    restricted?.whatsappNumber,
    `Hi LearnGrid Coordinator, I have a question about tuition ${tuition.code || ''} ("${tuition.title}").`
  );

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
          <Link
            to="/tuitions"
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white/70 transition-colors hover:text-[#A3F730]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Find Tuitions</span>
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                {tuition.code && (
                  <span className="rounded bg-white/10 px-2.5 py-0.5 font-mono text-[12px] text-[#A3F730]">
                    {tuition.code}
                  </span>
                )}
                <StatusBadge status={tuition.status} size="md" />
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 text-[12px] text-white/80">
                  {tuition.mode === 'Both' ? 'Online & Offline (Hybrid)' : `${tuition.mode} Tuition`}
                </span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.12] sm:text-4xl lg:text-[42px]">
                {tuition.title}
              </h1>
              <p className="mt-3 text-[14.5px] text-white/65">
                Posted on {formatPostedDate(tuition.postedAt)}
                {tuition.syllabus ? ` • ${tuition.syllabus}` : ''}
                {' • '}
                {tuition.mode === 'Online'
                  ? 'Live Online Classroom'
                  : [tuition.area, tuition.city].filter(Boolean).join(', ')}
              </p>
            </div>

            {tuition.feeDisplay && (
              <div className="shrink-0 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-4 lg:text-right">
                <span className="block text-[11px] font-medium uppercase tracking-wider text-white/60">
                  Expected Budget
                </span>
                <span className="mt-1 inline-flex items-center gap-0.5 font-display text-2xl font-bold text-[#A3F730]">
                  <IndianRupee className="h-5 w-5" aria-hidden="true" />
                  {tuition.feeDisplay.replace(/^₹\s*/, '')}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
              <MetaTile
                icon={BookOpen}
                label="Subjects Required"
                value={Array.isArray(tuition.subjects) ? tuition.subjects.join(', ') : tuition.subject}
              />
              <MetaTile
                icon={GraduationCap}
                label="Class & Syllabus"
                value={[tuition.specificClass || tuition.classLevel, tuition.syllabus].filter(Boolean).join(' • ')}
              />
              <MetaTile
                icon={Users}
                label="Students"
                value={`${tuition.studentCount || 1} ${(tuition.studentCount || 1) === 1 ? 'Student' : 'Students'}`}
              />
              <MetaTile
                icon={MonitorSmartphone}
                label="Teaching Mode"
                value={tuition.mode === 'Both' ? 'Hybrid (Both)' : tuition.mode}
              />
              <MetaTile icon={CalendarDays} label="Schedule & Timings" value={tuition.schedule || 'To be discussed'} />
              <MetaTile
                icon={MapPin}
                label="Location"
                value={
                  tuition.mode === 'Online'
                    ? 'Remote Online'
                    : [tuition.area, tuition.city].filter(Boolean).join(', ')
                }
              />
            </div>

            <div className="rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-[#101210]">
                Tuition Overview &amp; Description
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F463D]">
                {tuition.description}
              </p>

              {Array.isArray(tuition.learningGoals) && tuition.learningGoals.length > 0 && (
                <div className="mt-7 border-t border-[#ECEFE8] pt-6">
                  <h3 className="text-[14px] font-semibold uppercase tracking-wider text-[#4D534B]">
                    Expected Learning Goals
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {tuition.learningGoals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2.5 text-[14.5px] text-[#1F231E]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5B8E10]" aria-hidden="true" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {tuition.qualificationRequired && (
              <div className="rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-[#101210]">
                  Required Tutor Qualifications
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#3F463D]">
                  {tuition.qualificationRequired}
                </p>
              </div>
            )}

            {isOfflineOrHybrid && (
              <div className="rounded-2xl border border-[#E2E5DD] bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#5B8E10]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Offline Location
                    </span>
                    <h2 className="mt-1.5 font-display text-xl font-semibold text-[#101210]">
                      {[tuition.location || tuition.area, tuition.city].filter(Boolean).join(', ')}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#4D534B]">
                      {isAuthenticated && restricted?.exactAddress
                        ? restricted.exactAddress
                        : 'Exact street address unlocks after sign-in.'}
                    </p>
                  </div>

                  <Button
                    href={mapsUrl}
                    external
                    variant="secondaryLight"
                    icon={ExternalLink}
                    className="shrink-0"
                  >
                    View Location on Google Maps
                  </Button>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-[92px]">
              {!isAuthenticated ? (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B0A] text-white shadow-[0_20px_45px_-20px_rgba(10,11,10,0.45)]">
                  <div className="flex items-center gap-2 bg-[#A3F730] px-5 py-2.5 text-[12px] font-semibold text-[#0B0D0A]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Protected Contact Details</span>
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-[21px] font-semibold leading-snug text-white">
                      Register or log in to access complete tuition details and contact information.
                    </h2>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-white/68">
                      Phone numbers, exact addresses, and joining links remain private until you
                      sign in.
                    </p>
                    <div className="mt-6 flex flex-col gap-2.5">
                      <Button
                        to={`/register?returnTo=${returnToParam}`}
                        variant="primary"
                        size="lg"
                        showArrow
                        className="w-full"
                      >
                        Register
                      </Button>
                      <Button
                        to={`/login?returnTo=${returnToParam}`}
                        variant="secondaryDark"
                        size="lg"
                        className="w-full"
                      >
                        Login
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-[#CBEB9B] bg-white shadow-[0_14px_32px_-16px_rgba(16,18,16,0.16)]">
                  <div className="flex items-center gap-1.5 bg-[#ECFBD4] px-5 py-3 text-[12px] font-semibold text-[#254A05]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Authorized Contact Details</span>
                  </div>
                  <div className="p-6">
                    <dl className="space-y-3 rounded-xl border border-[#E2E5DD] bg-[#F6F7F4] p-4 text-[13.5px]">
                      {restricted?.coordinatorName && (
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#6C736A]">
                            Coordinator
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#101210]">
                            {restricted.coordinatorName}
                          </dd>
                        </div>
                      )}
                      {restricted?.contactPhone && (
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#6C736A]">
                            Phone
                          </dt>
                          <dd className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[13px] text-[#101210]">
                            <PhoneCall className="h-3.5 w-3.5 text-[#5B8E10]" aria-hidden="true" />
                            {restricted.contactPhone}
                          </dd>
                        </div>
                      )}
                      {restricted?.exactAddress && (
                        <div>
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#6C736A]">
                            Address / Joining Note
                          </dt>
                          <dd className="mt-0.5 leading-snug text-[#3F463D]">
                            {restricted.exactAddress}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {joinWhatsAppUrl && (
                      <div className="mt-5 flex flex-col gap-2.5">
                        <Button
                          href={joinWhatsAppUrl}
                          external
                          variant="whatsapp"
                          size="lg"
                          icon={MessageCircle}
                          className="w-full"
                        >
                          Join via WhatsApp
                        </Button>
                        <Button
                          href={askQuestionUrl}
                          external
                          variant="secondaryLight"
                          size="md"
                          icon={HelpCircle}
                          className="w-full"
                        >
                          Ask a Question
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {state.related.length > 0 && (
          <div className="mt-16 border-t border-[#DCE0D6] pt-14">
            <h2 className="font-display text-2xl font-bold text-[#101210]">
              Related tuitions
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              {state.related.map((item) => (
                <TuitionCard key={item._id || item.id} tuition={item} />
              ))}
            </div>
          </div>
        )}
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
