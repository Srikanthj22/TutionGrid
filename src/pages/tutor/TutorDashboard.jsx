import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileCheck2, UserCircle2, ChevronRight } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { applicationService } from '../../services/adminService';
import { tuitionService } from '../../services/tuitionService';

export function TutorDashboard() {
  const { user } = useAuth();
  const [state, setState] = useState({ loading: true, activeTuitions: [], applications: [] });

  useEffect(() => {
    let active = true;
    Promise.all([
      tuitionService.getAll({ status: 'Active' }).catch(() => ({ items: [] })),
      applicationService.getMyApplications().catch(() => ({ items: [] })),
    ]).then(([tuitionsRes, appsRes]) => {
      if (!active) return;
      setState({
        loading: false,
        activeTuitions: tuitionsRes.items || [],
        applications: appsRes.items || [],
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const firstName = (user?.name || 'Tutor').split(' ')[0];

  return (
    <DashboardLayout role="tutor" title="Dashboard">
      {({ darkMode }) => {
        const cardSurface = darkMode
          ? 'bg-[#172033] border-white/8 text-[#E6ECF8]'
          : 'bg-white border-[#E7ECF5] text-[#1E293B] shadow-[0_6px_24px_-16px_rgba(30,41,59,0.14)]';
        const headingText = darkMode ? 'text-white' : 'text-[#3F4A5C]';
        const subText = darkMode ? 'text-[#9FB0CB]' : 'text-[#64748B]';
        const iconCircle = darkMode ? 'bg-[#263552] text-[#9AB4F2]' : 'bg-[#DCE3F6] text-[#4C5F87]';

        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="relative overflow-hidden rounded-2xl bg-[#5A7094] p-7 text-white lg:col-span-7">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-12 left-10 h-32 w-32 rounded-full bg-white/8" aria-hidden="true" />
                <div className="relative">
                  <h2 className="font-display text-[26px] font-bold tracking-[-0.02em]">
                    Welcome back, {firstName}
                  </h2>
                  <p className="mt-2 max-w-md text-[14px] leading-relaxed text-white/85">
                    Browse active tuition listings, apply directly, and track your application statuses.
                  </p>
                  <Link
                    to="/tutor/tuitions"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/18 px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/28 transition-colors"
                  >
                    <Briefcase className="h-4 w-4" />
                    <span>Available Tuitions</span>
                  </Link>
                </div>
              </div>

              <div className={`grid grid-cols-2 items-center rounded-2xl border p-6 lg:col-span-5 ${cardSurface}`}>
                <div className="flex flex-col items-center px-3 text-center">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${iconCircle}`}>
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <span className={`mt-4 font-display text-[32px] font-bold leading-none ${headingText}`}>
                    {state.loading ? '—' : state.activeTuitions.length}
                  </span>
                  <span className={`mt-1.5 text-[12.5px] font-medium ${subText}`}>Active Openings</span>
                </div>
                <div className={`flex flex-col items-center border-l px-3 text-center ${darkMode ? 'border-white/10' : 'border-[#E6EBF5]'}`}>
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${iconCircle}`}>
                    <FileCheck2 className="h-5 w-5" />
                  </span>
                  <span className={`mt-4 font-display text-[32px] font-bold leading-none ${headingText}`}>
                    {state.loading ? '—' : state.applications.length}
                  </span>
                  <span className={`mt-1.5 text-[12.5px] font-medium ${subText}`}>My Applications</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className={`rounded-2xl border p-5 lg:col-span-8 ${cardSurface}`}>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className={`font-display text-[17px] font-semibold ${headingText}`}>Recent Active Tuitions</h2>
                  <Link to="/tutor/tuitions" className={`text-[13px] font-medium ${darkMode ? 'text-[#9EB4EC]' : 'text-[#5A7094]'}`}>
                    View all
                  </Link>
                </div>

                {state.activeTuitions.length > 0 ? (
                  <div className="space-y-3">
                    {state.activeTuitions.slice(0, 4).map((t) => (
                      <Link
                        key={t._id}
                        to={`/tuitions/${t._id}`}
                        className={`flex items-center justify-between rounded-xl border p-4 transition-colors ${
                          darkMode ? 'border-white/8 bg-[#1D2840] hover:bg-[#23314E]' : 'border-[#E5ECF5] bg-[#F5F8FD] hover:bg-[#ECF1FA]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className={`truncate text-[14.5px] font-semibold ${headingText}`}>{t.title}</p>
                          <p className={`text-[12.5px] ${subText}`}>
                            {(t.subjects || []).join(', ')} • {t.teachingMode} • {t.expectedFee}
                          </p>
                        </div>
                        <ChevronRight className={`h-4 w-4 shrink-0 ${subText}`} />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <EmptyState compact dark={darkMode} icon={Briefcase} title="No active tuitions right now" description="New active tuitions published by Admin will appear here." />
                )}
              </div>

              <div className={`rounded-2xl border p-5 lg:col-span-4 ${cardSurface}`}>
                <h2 className={`mb-4 font-display text-[17px] font-semibold ${headingText}`}>Quick Links</h2>
                <div className="space-y-2.5">
                  <Link
                    to="/tutor/applications"
                    className={`flex items-center justify-between rounded-xl border p-3.5 text-[13.5px] font-semibold ${
                      darkMode ? 'border-white/8 bg-[#1E2A44] text-white' : 'border-[#DCE4F7] bg-[#E8EEF9] text-[#2E3B52]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5"><FileCheck2 className="h-4 w-4 text-[#5A7094]" />My Applications</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/tutor/profile"
                    className={`flex items-center justify-between rounded-xl border p-3.5 text-[13.5px] font-semibold ${
                      darkMode ? 'border-white/8 bg-[#1E2A44] text-white' : 'border-[#DCE4F7] bg-[#E8EEF9] text-[#2E3B52]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5"><UserCircle2 className="h-4 w-4 text-[#5A7094]" />My Profile</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      }}
    </DashboardLayout>
  );
}
