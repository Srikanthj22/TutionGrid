import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Briefcase, CheckCircle2 } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { tuitionService } from '../../services/tuitionService';
import { applicationService } from '../../services/adminService';

export function AvailableTuitions() {
  const [query, setQuery] = useState('');
  const [teachingMode, setTeachingMode] = useState('All Modes');
  const [appliedIds, setAppliedIds] = useState([]);
  const [state, setState] = useState({ loading: true, items: [], error: null });

  useEffect(() => {
    let active = true;
    const t = setTimeout(() => {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      Promise.all([
        tuitionService.getAll({ search: query, teachingMode, status: 'Active' }),
        applicationService.getMyApplications().catch(() => ({ items: [] })),
      ])
        .then(([res, appsRes]) => {
          if (!active) return;
          const existing = (appsRes.items || []).map((a) => a.tuitionId?._id || a.tuitionId);
          setAppliedIds(existing);
          setState({ loading: false, items: res.items, error: null });
        })
        .catch((err) => {
          if (active) setState({ loading: false, items: [], error: err.message });
        });
    }, 180);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [query, teachingMode]);

  const handleApply = async (id) => {
    try {
      await applicationService.applyToTuition(id, 'Interested in this tuition opportunity.');
      setAppliedIds((prev) => [...prev, id]);
    } catch (err) {
      setState((prev) => ({ ...prev, error: err.message }));
    }
  };

  return (
    <DashboardLayout role="tutor" title="Available Tuitions">
      {({ darkMode }) => {
        const cardSurface = darkMode
          ? 'bg-[#172033] border-white/8 text-[#E6ECF8]'
          : 'bg-white border-[#E7ECF5] text-[#1E293B] shadow-[0_6px_24px_-16px_rgba(30,41,59,0.14)]';
        const inputCls = darkMode
          ? 'h-10 rounded-xl border border-white/12 bg-[#1D2840] px-3.5 text-[13.5px] text-white focus:border-[#8FA8F0] focus:outline-none'
          : 'h-10 rounded-xl border border-[#DCE3F2] bg-[#F8FAFE] px-3.5 text-[13.5px] text-[#1E293B] focus:border-[#5A7094] focus:bg-white focus:outline-none';

        return (
          <div className="space-y-6">
            <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row ${cardSurface}`}>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8AA6]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search active tuitions by subject, class, or location..."
                  className={`${inputCls} w-full pl-9`}
                />
              </div>
              <select value={teachingMode} onChange={(e) => setTeachingMode(e.target.value)} className={`${inputCls} shrink-0 sm:w-40`}>
                <option value="All Modes">All Modes</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Both">Both</option>
              </select>
            </div>

            {state.error && (
              <div className="rounded-xl border border-[#F5C7CA] bg-[#FDF1F2] px-4 py-3 text-[13.5px] text-[#8F353B]">
                {state.error}
              </div>
            )}

            {state.loading ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {[0, 1].map((i) => (
                  <div key={i} className={`h-44 animate-pulse rounded-2xl border ${cardSurface}`} />
                ))}
              </div>
            ) : state.items.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {state.items.map((item) => {
                  const applied = appliedIds.includes(item._id);
                  return (
                    <div key={item._id} className={`rounded-2xl border p-5 ${cardSurface}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-[17px] font-semibold">{item.title}</p>
                          <p className={`mt-1 text-[13px] ${darkMode ? 'text-[#9FB0CB]' : 'text-[#64748B]'}`}>
                            {(item.subjects || []).join(', ')} • {item.classLevel} • {item.teachingMode}
                          </p>
                          <p className={`mt-1 text-[12.5px] font-medium ${darkMode ? 'text-[#C6D2E8]' : 'text-[#334155]'}`}>
                            {item.location} • {item.expectedFee}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#EAF7EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#22663D]">
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <Link
                          to={`/tuitions/${item._id}`}
                          className={`text-[13px] font-semibold hover:underline ${darkMode ? 'text-[#9EB4EC]' : 'text-[#5A7094]'}`}
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          disabled={applied}
                          onClick={() => handleApply(item._id)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold ${
                            applied
                              ? 'bg-[#EAF7EE] text-[#22663D] cursor-default'
                              : 'bg-[#5A7094] text-white hover:bg-[#495D7E] cursor-pointer'
                          }`}
                        >
                          {applied && <CheckCircle2 className="h-3.5 w-3.5" />}
                          {applied ? 'Applied' : 'Apply'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <EmptyState dark={darkMode} icon={Briefcase} title="No active tuitions available right now" description="Check back soon once new tuition opportunities are published." />
            )}
          </div>
        );
      }}
    </DashboardLayout>
  );
}
