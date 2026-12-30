import { useEffect, useState } from 'react';
import { FileCheck2, Check, X, Ban, Mail, MapPin, BookOpen, Briefcase, Clock } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { adminService } from '../../services/adminService';

const STATUS_STYLES = {
  Pending: 'bg-[#FFF6E5] text-[#8A5A00] border-[#F4DFB3]',
  Accepted: 'bg-[#EAF7EE] text-[#22663D] border-[#C2E5CD]',
  Rejected: 'bg-[#FDF1F2] text-[#9F3A41] border-[#F5C7CA]',
};

export function ManageApplications() {
  const [statusFilter, setStatusFilter] = useState('All');
  const [state, setState] = useState({ loading: true, items: [], error: null });
  const [busyId, setBusyId] = useState('');
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [tutorLoading, setTutorLoading] = useState(false);

  const load = () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    adminService
      .getAllApplications({ status: statusFilter })
      .then((res) => setState({ loading: false, items: res.items, error: null }))
      .catch((err) => setState({ loading: false, items: [], error: err.message }));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const updateStatus = async (appId, nextStatus) => {
    setBusyId(appId);
    try {
      await adminService.updateApplicationStatus(appId, nextStatus);
      setState((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item._id === appId ? { ...item, status: nextStatus } : item
        ),
      }));
    } catch (err) {
      setState((prev) => ({ ...prev, error: err.message }));
    } finally {
      setBusyId('');
    }
  };

  const openTutorDetails = async (tutorUser) => {
    if (!tutorUser?._id) return;
    setTutorLoading(true);
    setSelectedTutor({ user: tutorUser, profile: null });
    try {
      const res = await adminService.getTutors({ search: '' });
      const match = (res.items || []).find(
        (p) => (p.userId?._id || p.userId) === tutorUser._id
      );
      setSelectedTutor({ user: tutorUser, profile: match || null });
    } catch {
      setSelectedTutor({ user: tutorUser, profile: null });
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <DashboardLayout role="admin" title="Manage Applications">
      {({ darkMode }) => {
        const cardSurface = darkMode
          ? 'bg-[#172033] border-white/8 text-[#E6ECF8]'
          : 'bg-white border-[#E7ECF5] text-[#1E293B] shadow-[0_6px_24px_-16px_rgba(30,41,59,0.14)]';
        const subText = darkMode ? 'text-[#9FB0CB]' : 'text-[#64748B]';
        const inputCls = darkMode
          ? 'h-10 rounded-xl border border-white/12 bg-[#1D2840] px-3.5 text-[13.5px] text-white focus:border-[#8FA8F0] focus:outline-none'
          : 'h-10 rounded-xl border border-[#DCE3F2] bg-[#F8FAFE] px-3.5 text-[13.5px] text-[#1E293B] focus:border-[#5A7094] focus:bg-white focus:outline-none';

        return (
          <div className="space-y-6">
            <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${cardSurface}`}>
              <p className={`text-[13.5px] ${subText}`}>
                Review incoming tutor applications and grant (Accept) or Reject tuition assignments.
              </p>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`${inputCls} shrink-0 sm:w-44`}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {state.error && (
              <div role="alert" className="rounded-xl border border-[#F5C7CA] bg-[#FDF1F2] px-4 py-3 text-[13.5px] text-[#8F353B]">
                {state.error}
              </div>
            )}

            <div className={`rounded-2xl border p-5 ${cardSurface}`}>
              {state.loading ? (
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className={`h-16 animate-pulse rounded-xl ${darkMode ? 'bg-white/6' : 'bg-[#F1F5FC]'}`} />
                  ))}
                </div>
              ) : state.items.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-[13.5px]">
                    <thead className={`border-b text-[11.5px] uppercase tracking-wider ${darkMode ? 'border-white/10 text-[#9FB0CB]' : 'border-[#E7ECF5] text-[#64748B]'}`}>
                      <tr>
                        <th className="py-3 pr-4">Tuition</th>
                        <th className="py-3 pr-4">Applicant</th>
                        <th className="py-3 pr-4">Message</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Decision</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${darkMode ? 'divide-white/8' : 'divide-[#EEF2FA]'}`}>
                      {state.items.map((app) => {
                        const isAccepted = app.status === 'Accepted';
                        const isRejected = app.status === 'Rejected';
                        const isBusy = busyId === app._id;

                        return (
                          <tr key={app._id}>
                            <td className="py-3.5 pr-4 align-top">
                              <p className="font-semibold">{app.tuitionId?.title || 'Deleted Tuition'}</p>
                              <p className={`text-[12px] ${subText}`}>
                                {app.tuitionId?.location || ''}
                                {app.tuitionId?.expectedFee ? ` • ${app.tuitionId.expectedFee}` : ''}
                              </p>
                            </td>
                            <td className="py-3.5 pr-4 align-top">
                              <button
                                type="button"
                                onClick={() => openTutorDetails(app.tutorId)}
                                className={`font-semibold underline decoration-[#8FA8DC] underline-offset-2 hover:opacity-80 cursor-pointer ${darkMode ? 'text-[#A8BCEC]' : 'text-[#3F598B]'}`}
                              >
                                {app.tutorId?.name || 'Tutor'}
                              </button>
                              <p className={`text-[12px] ${subText}`}>{app.tutorId?.email || ''}</p>
                            </td>
                            <td className="max-w-[240px] py-3.5 pr-4 align-top">
                              <p className={`text-[13px] leading-snug ${subText}`}>
                                {app.message || 'No message provided'}
                              </p>
                            </td>
                            <td className="py-3.5 pr-4 align-top">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${
                                  STATUS_STYLES[app.status] || STATUS_STYLES.Pending
                                }`}
                              >
                                {app.status}
                              </span>
                              {app.appliedAt && (
                                <p className={`mt-1 text-[11px] ${subText}`}>
                                  {new Date(app.appliedAt).toLocaleDateString('en-IN')}
                                </p>
                              )}
                            </td>
                            <td className="py-3.5 align-top text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={isAccepted || isBusy}
                                  onClick={() => updateStatus(app._id, 'Accepted')}
                                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                                    isAccepted
                                      ? 'bg-[#EAF7EE] text-[#22663D] opacity-65 cursor-not-allowed'
                                      : 'bg-[#22663D] text-white hover:bg-[#1B5331] cursor-pointer disabled:opacity-50'
                                  }`}
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  {isAccepted ? 'Granted' : 'Grant'}
                                </button>
                                <button
                                  type="button"
                                  disabled={isRejected || isBusy}
                                  onClick={() => updateStatus(app._id, 'Rejected')}
                                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                                    isRejected
                                      ? 'bg-[#FDF1F2] text-[#9F3A41] opacity-65 cursor-not-allowed'
                                      : 'bg-[#FDF1F2] text-[#9F3A41] border border-[#F5C7CA] hover:bg-[#F8DFE1] cursor-pointer disabled:opacity-50'
                                  }`}
                                >
                                  <Ban className="h-3.5 w-3.5" />
                                  {isRejected ? 'Rejected' : 'Reject'}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState
                  dark={darkMode}
                  icon={FileCheck2}
                  title="No applications found"
                  description="When tutors apply to active tuitions, you can review and grant them here."
                />
              )}
            </div>

            {/* Tutor Details Preview Modal */}
            {selectedTutor && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]">
                <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${cardSurface}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {selectedTutor.user?.name || 'Tutor Details'}
                      </h3>
                      <p className={`mt-0.5 inline-flex items-center gap-1.5 text-[13px] ${subText}`}>
                        <Mail className="h-3.5 w-3.5" />
                        {selectedTutor.user?.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTutor(null)}
                      aria-label="Close modal"
                      className="rounded-lg p-1.5 hover:bg-black/5 cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {tutorLoading ? (
                    <div className="mt-6 h-32 animate-pulse rounded-xl bg-black/5" />
                  ) : selectedTutor.profile ? (
                    <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E7ECF5]/60 pt-5 text-[13.5px] sm:grid-cols-2">
                      <div>
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>Qualification</dt>
                        <dd className="mt-0.5 font-medium">{selectedTutor.profile.qualification}</dd>
                      </div>
                      <div>
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>Experience</dt>
                        <dd className="mt-0.5 font-medium">{selectedTutor.profile.experience}</dd>
                      </div>
                      <div>
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                          <Briefcase className="mr-1 inline h-3 w-3" />Teaching Mode
                        </dt>
                        <dd className="mt-0.5 font-medium">{selectedTutor.profile.teachingMode}</dd>
                      </div>
                      <div>
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                          <MapPin className="mr-1 inline h-3 w-3" />Location
                        </dt>
                        <dd className="mt-0.5 font-medium">{selectedTutor.profile.location}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                          <BookOpen className="mr-1 inline h-3 w-3" />Subjects
                        </dt>
                        <dd className="mt-0.5 font-medium">
                          {(selectedTutor.profile.subjects || []).join(', ')}
                        </dd>
                      </div>
                      {selectedTutor.profile.availability && (
                        <div className="sm:col-span-2">
                          <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                            <Clock className="mr-1 inline h-3 w-3" />Availability
                          </dt>
                          <dd className="mt-0.5">{selectedTutor.profile.availability}</dd>
                        </div>
                      )}
                      {selectedTutor.profile.bio && (
                        <div className="sm:col-span-2">
                          <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>Bio</dt>
                          <dd className={`mt-0.5 leading-relaxed ${subText}`}>{selectedTutor.profile.bio}</dd>
                        </div>
                      )}
                      <div>
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>Verification</dt>
                        <dd className="mt-0.5 font-semibold">{selectedTutor.profile.verificationStatus}</dd>
                      </div>
                    </dl>
                  ) : (
                    <p className={`mt-5 text-[13.5px] ${subText}`}>
                      This tutor has not completed their detailed profile yet.
                    </p>
                  )}

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedTutor(null)}
                      className="rounded-xl bg-[#5A7094] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#495D7E] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }}
    </DashboardLayout>
  );
}
