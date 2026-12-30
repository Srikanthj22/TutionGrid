import { useEffect, useState } from 'react';
import {
  Search,
  Users,
  Check,
  Ban,
  X,
  Mail,
  MapPin,
  BookOpen,
  Briefcase,
  Clock,
  GraduationCap,
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { adminService } from '../../services/adminService';

const VERIFY_BADGE = {
  Pending: 'bg-[#FFF6E5] text-[#8A5A00] border-[#F4DFB3]',
  Verified: 'bg-[#EAF7EE] text-[#22663D] border-[#C2E5CD]',
  Rejected: 'bg-[#FDF1F2] text-[#9F3A41] border-[#F5C7CA]',
};

export function ManageTutors() {
  const [query, setQuery] = useState('');
  const [verificationStatus, setVerificationStatus] = useState('All');
  const [state, setState] = useState({ loading: true, items: [], error: null });
  const [busyId, setBusyId] = useState('');
  const [selectedTutor, setSelectedTutor] = useState(null);

  const load = () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    adminService
      .getTutors({ search: query, verificationStatus })
      .then((res) => setState({ loading: false, items: res.items, error: null }))
      .catch((err) => setState({ loading: false, items: [], error: err.message }));
  };

  useEffect(() => {
    const t = setTimeout(load, 180);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, verificationStatus]);

  const setStatus = async (id, nextStatus) => {
    setBusyId(id);
    try {
      await adminService.updateTutorVerification(id, nextStatus);
      setState((prev) => ({
        ...prev,
        items: prev.items.map((tutor) =>
          tutor._id === id ? { ...tutor, verificationStatus: nextStatus } : tutor
        ),
      }));
      setSelectedTutor((prev) =>
        prev && prev._id === id ? { ...prev, verificationStatus: nextStatus } : prev
      );
    } catch (err) {
      setState((prev) => ({ ...prev, error: err.message }));
    } finally {
      setBusyId('');
    }
  };

  return (
    <DashboardLayout role="admin" title="Manage Tutors">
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
            <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${cardSurface}`}>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8AA6]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tutors by qualification, subject, or location..."
                  className={`${inputCls} w-full pl-9`}
                />
              </div>
              <select
                value={verificationStatus}
                onChange={(e) => setVerificationStatus(e.target.value)}
                className={`${inputCls} shrink-0 sm:w-40`}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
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
                    <div key={i} className={`h-14 animate-pulse rounded-xl ${darkMode ? 'bg-white/6' : 'bg-[#F1F5FC]'}`} />
                  ))}
                </div>
              ) : state.items.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[740px] text-left text-[13.5px]">
                    <thead className={`border-b text-[11.5px] uppercase tracking-wider ${darkMode ? 'border-white/10 text-[#9FB0CB]' : 'border-[#E7ECF5] text-[#64748B]'}`}>
                      <tr>
                        <th className="py-3 pr-4">Tutor (click for details)</th>
                        <th className="py-3 pr-4">Subjects</th>
                        <th className="py-3 pr-4">Location</th>
                        <th className="py-3 pr-4">Verification</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${darkMode ? 'divide-white/8' : 'divide-[#EEF2FA]'}`}>
                      {state.items.map((tutor) => {
                        const isVerified = tutor.verificationStatus === 'Verified';
                        const isRejected = tutor.verificationStatus === 'Rejected';
                        const isBusy = busyId === tutor._id;

                        return (
                          <tr key={tutor._id}>
                            <td className="py-3.5 pr-4">
                              <button
                                type="button"
                                onClick={() => setSelectedTutor(tutor)}
                                className={`font-semibold underline decoration-[#8FA8DC] underline-offset-2 hover:opacity-80 cursor-pointer ${
                                  darkMode ? 'text-[#A8BCEC]' : 'text-[#3F598B]'
                                }`}
                              >
                                {tutor.userId?.name || 'Tutor'}
                              </button>
                              <p className={`text-[12px] ${subText}`}>{tutor.userId?.email || ''}</p>
                            </td>
                            <td className="py-3.5 pr-4">
                              {Array.isArray(tutor.subjects) ? tutor.subjects.join(', ') : ''}
                            </td>
                            <td className="py-3.5 pr-4">{tutor.location}</td>
                            <td className="py-3.5 pr-4">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${
                                  VERIFY_BADGE[tutor.verificationStatus] || VERIFY_BADGE.Pending
                                }`}
                              >
                                {tutor.verificationStatus}
                              </span>
                            </td>
                            <td className="py-3.5 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={isVerified || isBusy}
                                  onClick={() => setStatus(tutor._id, 'Verified')}
                                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                                    isVerified
                                      ? 'bg-[#EAF7EE] text-[#22663D] opacity-60 cursor-not-allowed'
                                      : 'bg-[#22663D] text-white hover:bg-[#1B5331] cursor-pointer disabled:opacity-50'
                                  }`}
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  {isVerified ? 'Verified' : 'Verify'}
                                </button>
                                <button
                                  type="button"
                                  disabled={isRejected || isBusy}
                                  onClick={() => setStatus(tutor._id, 'Rejected')}
                                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                                    isRejected
                                      ? 'bg-[#FDF1F2] text-[#9F3A41] opacity-60 cursor-not-allowed'
                                      : 'border border-[#F5C7CA] bg-[#FDF1F2] text-[#9F3A41] hover:bg-[#F8DFE1] cursor-pointer disabled:opacity-50'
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
                  icon={Users}
                  title={state.error ? 'Could not load tutors' : 'No registered tutors yet'}
                  description={state.error || 'Tutors who register will appear here for verification.'}
                />
              )}
            </div>

            {/* Full Tutor Details Modal */}
            {selectedTutor && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]">
                <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${cardSurface}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold">
                          {selectedTutor.userId?.name || 'Tutor Details'}
                        </h3>
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            VERIFY_BADGE[selectedTutor.verificationStatus] || VERIFY_BADGE.Pending
                          }`}
                        >
                          {selectedTutor.verificationStatus}
                        </span>
                      </div>
                      <p className={`mt-1 inline-flex items-center gap-1.5 text-[13px] ${subText}`}>
                        <Mail className="h-3.5 w-3.5" />
                        {selectedTutor.userId?.email}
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

                  <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E7ECF5]/60 pt-5 text-[13.5px] sm:grid-cols-2">
                    <div>
                      <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                        <GraduationCap className="mr-1 inline h-3.5 w-3.5" />Qualification
                      </dt>
                      <dd className="mt-0.5 font-medium">{selectedTutor.qualification}</dd>
                    </div>
                    <div>
                      <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                        Experience
                      </dt>
                      <dd className="mt-0.5 font-medium">{selectedTutor.experience}</dd>
                    </div>
                    <div>
                      <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                        <Briefcase className="mr-1 inline h-3.5 w-3.5" />Teaching Mode
                      </dt>
                      <dd className="mt-0.5 font-medium">{selectedTutor.teachingMode}</dd>
                    </div>
                    <div>
                      <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                        <MapPin className="mr-1 inline h-3.5 w-3.5" />Location
                      </dt>
                      <dd className="mt-0.5 font-medium">{selectedTutor.location}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                        <BookOpen className="mr-1 inline h-3.5 w-3.5" />Subjects
                      </dt>
                      <dd className="mt-0.5 font-medium">
                        {(selectedTutor.subjects || []).join(', ')}
                      </dd>
                    </div>
                    {selectedTutor.availability && (
                      <div className="sm:col-span-2">
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                          <Clock className="mr-1 inline h-3.5 w-3.5" />Availability
                        </dt>
                        <dd className="mt-0.5 font-medium">{selectedTutor.availability}</dd>
                      </div>
                    )}
                    {selectedTutor.bio && (
                      <div className="sm:col-span-2">
                        <dt className={`text-[11px] font-semibold uppercase tracking-wider ${subText}`}>
                          Bio
                        </dt>
                        <dd className={`mt-0.5 leading-relaxed ${subText}`}>{selectedTutor.bio}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E7ECF5]/60 pt-5">
                    <button
                      type="button"
                      disabled={selectedTutor.verificationStatus === 'Verified' || busyId === selectedTutor._id}
                      onClick={() => setStatus(selectedTutor._id, 'Verified')}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold ${
                        selectedTutor.verificationStatus === 'Verified'
                          ? 'bg-[#EAF7EE] text-[#22663D] opacity-60 cursor-not-allowed'
                          : 'bg-[#22663D] text-white hover:bg-[#1B5331] cursor-pointer'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                      {selectedTutor.verificationStatus === 'Verified' ? 'Verified' : 'Verify Tutor'}
                    </button>
                    <button
                      type="button"
                      disabled={selectedTutor.verificationStatus === 'Rejected' || busyId === selectedTutor._id}
                      onClick={() => setStatus(selectedTutor._id, 'Rejected')}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold ${
                        selectedTutor.verificationStatus === 'Rejected'
                          ? 'bg-[#FDF1F2] text-[#9F3A41] opacity-60 cursor-not-allowed'
                          : 'border border-[#F5C7CA] bg-[#FDF1F2] text-[#9F3A41] hover:bg-[#F8DFE1] cursor-pointer'
                      }`}
                    >
                      <Ban className="h-4 w-4" />
                      {selectedTutor.verificationStatus === 'Rejected' ? 'Rejected' : 'Reject Tutor'}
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
