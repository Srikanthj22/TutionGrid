import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, PlusSquare, Trash2, BookOpenCheck, MessageCircle } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { tuitionService } from '../../services/tuitionService';
import { adminService } from '../../services/adminService';
import { buildWhatsAppGroupShareUrl } from '../../utils/links';

export function ManageTuitions() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All Status');
  const [state, setState] = useState({ loading: true, items: [], error: null });

  const load = () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    tuitionService
      .getAll({ search: query, status })
      .then((res) => setState({ loading: false, items: res.items, error: null }))
      .catch((err) => setState({ loading: false, items: [], error: err.message }));
  };

  useEffect(() => {
    const t = setTimeout(load, 180);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, status]);

  const changeStatus = async (id, nextStatus) => {
    try {
      await adminService.updateTuitionStatus(id, nextStatus);
      load();
    } catch (err) {
      setState((prev) => ({ ...prev, error: err.message }));
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminService.deleteTuition(id);
      load();
    } catch (err) {
      setState((prev) => ({ ...prev, error: err.message }));
    }
  };

  return (
    <DashboardLayout role="admin" title="Manage Tuitions">
      {({ darkMode }) => {
        const cardSurface = darkMode
          ? 'bg-[#172033] border-white/8 text-[#E6ECF8]'
          : 'bg-white border-[#E7ECF5] text-[#1E293B] shadow-[0_6px_24px_-16px_rgba(30,41,59,0.14)]';
        const inputCls = darkMode
          ? 'h-10 rounded-xl border border-white/12 bg-[#1D2840] px-3.5 text-[13.5px] text-white focus:border-[#8FA8F0] focus:outline-none'
          : 'h-10 rounded-xl border border-[#DCE3F2] bg-[#F8FAFE] px-3.5 text-[13.5px] text-[#1E293B] focus:border-[#5A7094] focus:bg-white focus:outline-none';

        return (
          <div className="space-y-6">
            <div className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${cardSurface}`}>
              <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8AA6]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search tuitions by title, subject, or location..."
                    className={`${inputCls} w-full pl-9`}
                  />
                </div>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputCls} shrink-0 sm:w-40`}>
                  <option value="All Status">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <Link
                to="/admin/create-tuition"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#5A7094] px-4 text-[13.5px] font-semibold text-white hover:bg-[#4B5F80]"
              >
                <PlusSquare className="h-4 w-4" />
                <span>Create Tuition</span>
              </Link>
            </div>

            <div className={`rounded-2xl border p-5 ${cardSurface}`}>
              {state.loading ? (
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className={`h-14 animate-pulse rounded-xl ${darkMode ? 'bg-white/6' : 'bg-[#F1F5FC]'}`} />
                  ))}
                </div>
              ) : state.items.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-[13.5px]">
                    <thead className={`border-b text-[11.5px] uppercase tracking-wider ${darkMode ? 'border-white/10 text-[#9FB0CB]' : 'border-[#E7ECF5] text-[#64748B]'}`}>
                      <tr>
                        <th className="py-3 pr-4">Title</th>
                        <th className="py-3 pr-4">Subjects / Class</th>
                        <th className="py-3 pr-4">Mode / Fee</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${darkMode ? 'divide-white/8' : 'divide-[#EEF2FA]'}`}>
                      {state.items.map((item) => (
                        <tr key={item._id}>
                          <td className="py-3.5 pr-4 font-semibold">{item.title}</td>
                          <td className="py-3.5 pr-4">
                            {(item.subjects || []).join(', ')} • {item.classLevel}
                          </td>
                          <td className="py-3.5 pr-4">
                            {item.teachingMode} • {item.expectedFee}
                          </td>
                          <td className="py-3.5 pr-4">
                            <select
                              value={item.status}
                              onChange={(e) => changeStatus(item._id, e.target.value)}
                              className="rounded-lg border border-[#DCE3F2] bg-[#F8FAFE] px-2.5 py-1 text-[12px] font-semibold text-[#1E293B] cursor-pointer"
                            >
                              <option value="Draft">Draft</option>
                              <option value="Active">Active</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>
                          <td className="py-3.5 text-right">
                            <div className="inline-flex items-center gap-2">
                              <a
                                href={buildWhatsAppGroupShareUrl(item)}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Share to WhatsApp tutors group"
                                aria-label={`Share ${item.title} on WhatsApp`}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#EAF7EE] px-2.5 py-1.5 text-[12px] font-semibold text-[#1A8F4D] hover:bg-[#D7F0DF]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>Share</span>
                              </a>
                              <button
                                type="button"
                                onClick={() => handleDelete(item._id)}
                                aria-label={`Delete ${item.title}`}
                                className="inline-flex items-center justify-center rounded-lg border border-[#F5C7CA] bg-[#FDF1F2] p-1.5 text-[#A54046] hover:bg-[#F9E1E3] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState
                  dark={darkMode}
                  icon={BookOpenCheck}
                  title={state.error ? 'Could not load tuitions' : 'No tuition listings yet'}
                  description={state.error || 'Publish your first tuition to manage listings here.'}
                />
              )}
            </div>
          </div>
        );
      }}
    </DashboardLayout>
  );
}
