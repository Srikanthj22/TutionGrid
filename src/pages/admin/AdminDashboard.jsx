import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  BookOpen,
  FileText,
  CalendarClock,
  SlidersHorizontal,
  PlusSquare,
  FileCheck2,
  UserCheck,
  ChevronRight,
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';

const PASTEL_ROWS_LIGHT = [
  'bg-[#F1F5FA] border-[#E5ECF5]',
  'bg-[#FDF1F2] border-[#F8E2E4]',
  'bg-[#EEF6FC] border-[#DEECF8]',
  'bg-[#FBF3EA] border-[#F5E6D6]',
];

const BADGE_PASTEL = [
  'bg-[#E1E8F4] text-[#4B5E7D]',
  'bg-[#F8DCDE] text-[#8E4F55]',
  'bg-[#DCEBF8] text-[#3F6D94]',
  'bg-[#F5E1CE] text-[#8A6138]',
];

const REPORT_PASTEL = [
  'bg-[#FDF1F2] border-[#F8E2E4]',
  'bg-[#EEF6FC] border-[#DEECF8]',
  'bg-[#EEF8F2] border-[#DAEEDF]',
  'bg-[#FCF4EB] border-[#F5E7D6]',
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function AdminDashboard() {
  const { user } = useAuth();
  const [tutorFilter, setTutorFilter] = useState('All');
  const [overview, setOverview] = useState({
    loading: true,
    error: null,
    stats: null,
    recentTuitions: [],
    recentApplications: [],
    recentTutors: [],
  });

  useEffect(() => {
    let active = true;
    adminService
      .getDashboard()
      .then((res) => {
        if (!active) return;
        setOverview({
          loading: false,
          error: null,
          stats: res.stats || null,
          recentTuitions: res.recentTuitions || [],
          recentApplications: res.recentApplications || [],
          recentTutors: res.recentTutors || [],
        });
      })
      .catch((err) => {
        if (!active) return;
        setOverview((prev) => ({ ...prev, loading: false, error: err.message }));
      });
    return () => {
      active = false;
    };
  }, []);

  const totalTutors = overview.stats?.users?.tutors ?? 0;
  const activeTuitions = overview.stats?.tuitions?.active ?? 0;
  const pendingApplications = overview.stats?.applications?.pending ?? 0;
  const pendingTutors = overview.stats?.tutorProfiles?.pending ?? 0;

  const filteredTutors =
    tutorFilter === 'All'
      ? overview.recentTutors
      : overview.recentTutors.filter((t) => (t.verificationStatus || 'Pending') === tutorFilter);

  return (
    <DashboardLayout role="admin" title="Dashboard">
      {({ darkMode }) => {
        const cardSurface = darkMode
          ? 'bg-[#172033] border-white/8 text-[#E6ECF8]'
          : 'bg-white border-[#E7ECF5] text-[#1E293B] shadow-[0_6px_24px_-16px_rgba(30,41,59,0.14)]';
        const subText = darkMode ? 'text-[#9FB0CB]' : 'text-[#64748B]';
        const headingText = darkMode ? 'text-white' : 'text-[#3F4A5C]';
        const iconCircle = darkMode
          ? 'bg-[#263552] text-[#9AB4F2]'
          : 'bg-[#DCE3F6] text-[#4C5F87]';

        return (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            <div className="space-y-6 xl:col-span-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="relative overflow-hidden rounded-2xl bg-[#5A7094] p-7 text-white shadow-[0_12px_30px_-16px_rgba(52,70,101,0.45)] lg:col-span-7">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/[0.10]" aria-hidden="true" />
                  <div className="pointer-events-none absolute -bottom-14 left-12 h-36 w-36 rounded-full bg-white/[0.08]" aria-hidden="true" />
                  <div className="pointer-events-none absolute bottom-4 right-10 h-24 w-24 rounded-full bg-[#24344D]/25" aria-hidden="true" />

                  <div className="relative">
                    <h2 className="font-display text-[26px] font-bold tracking-[-0.02em] leading-tight">
                      {getGreeting()}! {user?.name?.split(' ')[0] || 'Admin'}
                    </h2>
                    <p className="mt-2.5 max-w-sm text-[14px] leading-relaxed text-white/85">
                      {overview.error
                        ? overview.error
                        : `${pendingApplications} pending applications and ${pendingTutors} tutor profiles awaiting verification.`}
                    </p>
                    <Link
                      to="/admin/create-tuition"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/18 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/28"
                    >
                      <PlusSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Create Tuition</span>
                    </Link>
                  </div>
                </div>

                <div className={`grid grid-cols-2 items-center rounded-2xl border p-6 lg:col-span-5 ${cardSurface}`}>
                  <div className="flex flex-col items-center justify-center px-3 text-center">
                    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${iconCircle}`}>
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className={`mt-4 font-display text-[32px] font-bold leading-none ${headingText}`}>
                      {overview.loading ? '—' : totalTutors}
                    </span>
                    <span className={`mt-1.5 text-[12.5px] font-medium ${subText}`}>Total Tutors</span>
                  </div>

                  <div className={`flex flex-col items-center justify-center border-l px-3 text-center ${darkMode ? 'border-white/10' : 'border-[#E6EBF5]'}`}>
                    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${iconCircle}`}>
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className={`mt-4 font-display text-[32px] font-bold leading-none ${headingText}`}>
                      {overview.loading ? '—' : activeTuitions}
                    </span>
                    <span className={`mt-1.5 text-[12.5px] font-medium ${subText}`}>Active Tuitions</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <section className="lg:col-span-7">
                  <div className="mb-3.5 flex items-center justify-between">
                    <h2 className={`font-display text-[17px] font-semibold ${headingText}`}>
                      Recent Tuitions
                    </h2>
                    <Link
                      to="/admin/tuitions"
                      className={`text-[13px] font-medium hover:underline ${darkMode ? 'text-[#9EB4EC]' : 'text-[#5A7094]'}`}
                    >
                      View all
                    </Link>
                  </div>

                  {overview.recentTuitions.length > 0 ? (
                    <div className="space-y-3">
                      {overview.recentTuitions.slice(0, 4).map((item, idx) => (
                        <div
                          key={item._id}
                          className={`flex items-center justify-between gap-4 rounded-2xl border p-4 ${
                            darkMode ? 'border-white/8 bg-[#172033]' : PASTEL_ROWS_LIGHT[idx % PASTEL_ROWS_LIGHT.length]
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span
                              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[12px] font-bold ${
                                darkMode ? 'bg-[#263552] text-[#9EB4EC]' : BADGE_PASTEL[idx % BADGE_PASTEL.length]
                              }`}
                            >
                              {(item.classLevel || 'TG').slice(0, 3).toUpperCase()}
                            </span>
                            <div className="min-w-0">
                              <p className={`truncate text-[14.5px] font-semibold ${headingText}`}>{item.title}</p>
                              <p className={`mt-0.5 truncate text-[12px] ${subText}`}>
                                {item.teachingMode} • {item.location}
                              </p>
                            </div>
                          </div>
                          <span className={`shrink-0 text-[12.5px] font-semibold ${headingText}`}>
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      dark={darkMode}
                      icon={BookOpen}
                      title="No tuition listings yet"
                      description="Create your first tuition listing to populate your live MongoDB dashboard."
                      action={
                        <Link
                          to="/admin/create-tuition"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A7094] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#4B5F80]"
                        >
                          <PlusSquare className="h-3.5 w-3.5" />
                          <span>Post First Tuition</span>
                        </Link>
                      }
                    />
                  )}
                </section>

                <section className="lg:col-span-5">
                  <div className="mb-3.5 flex items-center justify-between">
                    <h2 className={`font-display text-[17px] font-semibold ${headingText}`}>
                      Tutor Directory
                    </h2>
                  </div>

                  <div className={`rounded-2xl border p-4 ${cardSurface}`}>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <select
                        value={tutorFilter}
                        onChange={(e) => setTutorFilter(e.target.value)}
                        aria-label="Filter tutors by verification status"
                        className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-medium focus:outline-none cursor-pointer ${
                          darkMode ? 'border-white/12 bg-[#1D2840] text-white' : 'border-[#DCE3F2] bg-[#F8FAFE] text-[#475569]'
                        }`}
                      >
                        <option value="All">All Status</option>
                        <option value="Verified">Verified</option>
                        <option value="Pending">Pending</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      <SlidersHorizontal className={`h-4 w-4 ${subText}`} aria-hidden="true" />
                    </div>

                    {filteredTutors.length > 0 ? (
                      <ul className="space-y-3">
                        {filteredTutors.slice(0, 4).map((tutor) => {
                          const name = tutor.userId?.name || 'Tutor';
                          return (
                            <li key={tutor._id} className="flex items-center justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3">
                                <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${iconCircle}`}>
                                  {name.slice(0, 1).toUpperCase()}
                                </span>
                                <div className="min-w-0">
                                  <p className={`truncate text-[13.5px] font-semibold ${headingText}`}>{name}</p>
                                  <p className={`truncate text-[11.5px] ${subText}`}>
                                    {Array.isArray(tutor.subjects) ? tutor.subjects.join(', ') : tutor.location}
                                  </p>
                                </div>
                              </div>
                              <span className={`shrink-0 text-[12px] font-semibold ${subText}`}>
                                {tutor.verificationStatus}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <EmptyState compact dark={darkMode} icon={Users} title="No tutor profiles yet" description="Registered tutors appear here." />
                    )}

                    <Link
                      to="/admin/tutors"
                      className={`mt-4 flex h-9 w-full items-center justify-center rounded-xl border text-[12.5px] font-semibold transition-colors ${
                        darkMode ? 'border-white/12 text-[#A8BCEC] hover:bg-white/6' : 'border-[#DCE3F2] text-[#4C5F87] hover:bg-[#F5F7FC]'
                      }`}
                    >
                      View all
                    </Link>
                  </div>
                </section>
              </div>
            </div>

            <aside className="space-y-6 xl:col-span-4">
              <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className={`font-display text-[17px] font-semibold ${headingText}`}>
                    Recent Applications
                  </h2>
                  <Link
                    to="/admin/applications"
                    className={`text-[13px] font-medium hover:underline ${darkMode ? 'text-[#9EB4EC]' : 'text-[#5A7094]'}`}
                  >
                    View all
                  </Link>
                </div>

                {overview.recentApplications.length > 0 ? (
                  <div className="space-y-2.5">
                    {overview.recentApplications.slice(0, 4).map((app, idx) => (
                      <div
                        key={app._id}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                          darkMode ? 'border-white/8 bg-[#1D2840]' : REPORT_PASTEL[idx % REPORT_PASTEL.length]
                        }`}
                      >
                        <div className="min-w-0">
                          <p className={`truncate text-[13px] font-semibold ${headingText}`}>
                            {app.tuitionId?.title || 'Tuition Application'}
                          </p>
                          <p className={`truncate text-[11.5px] ${subText}`}>
                            by {app.tutorId?.name || 'Tutor'}
                          </p>
                        </div>
                        <span className={`shrink-0 text-[10.5px] font-semibold ${subText}`}>
                          {app.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    compact
                    dark={darkMode}
                    icon={FileText}
                    title="No applications yet"
                    description="Applications submitted by tutors will appear here."
                  />
                )}
              </div>

              <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className={`font-display text-[17px] font-semibold ${headingText}`}>
                    Admin Shortcuts
                  </h2>
                  <CalendarClock className={`h-4 w-4 ${subText}`} aria-hidden="true" />
                </div>

                <div className="space-y-2.5">
                  <ShortcutRow to="/admin/create-tuition" icon={PlusSquare} title="Create Tuition Listing" subtitle="Publish a new tuition" darkMode={darkMode} />
                  <ShortcutRow to="/admin/applications" icon={FileCheck2} title="Manage Applications" subtitle="Grant or reject applicants" darkMode={darkMode} />
                  <ShortcutRow to="/admin/tutors" icon={UserCheck} title="Manage Tutors" subtitle="Verify or reject profiles" darkMode={darkMode} />
                </div>
              </div>
            </aside>
          </div>
        );
      }}
    </DashboardLayout>
  );
}

function ShortcutRow({ to, icon: Icon, title, subtitle, darkMode }) {
  return (
    <Link
      to={to}
      className={`group flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
        darkMode ? 'border-white/8 bg-[#1E2A44] hover:bg-[#253352]' : 'border-[#DCE4F7] bg-[#E8EEF9] hover:bg-[#DDE6F7]'
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${darkMode ? 'bg-[#2E3F63] text-[#9EB4EC]' : 'bg-[#CDD7F0] text-[#4C5F87]'}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className={`truncate text-[13.5px] font-semibold ${darkMode ? 'text-white' : 'text-[#2E3B52]'}`}>{title}</p>
          <p className={`truncate text-[11.5px] ${darkMode ? 'text-[#9FB0CB]' : 'text-[#5C6C89]'}`}>{subtitle}</p>
        </div>
      </div>
      <ChevronRight className={`h-4 w-4 shrink-0 ${darkMode ? 'text-[#9FB0CB]' : 'text-[#5C6C89]'}`} aria-hidden="true" />
    </Link>
  );
}
