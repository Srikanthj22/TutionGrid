import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, MapPin, ArrowUpRight } from 'lucide-react';
import { applicationService } from '../../services/adminService';
import { Button } from '../../components/ui/Button';

const STATUS_BADGE = {
  Pending: 'bg-[#FFF6E5] text-[#8A5A00] border-[#F4DFB3]',
  Accepted: 'bg-[#EAF7EE] text-[#22663D] border-[#C2E5CD]',
  Rejected: 'bg-[#FDF1F2] text-[#9F3A41] border-[#F5C7CA]',
};

export function MyApplications() {
  const [state, setState] = useState({ loading: true, items: [], error: null });

  useEffect(() => {
    let active = true;
    applicationService
      .getMyApplications()
      .then((res) => {
        if (active) setState({ loading: false, items: res.items, error: null });
      })
      .catch((err) => {
        if (active) setState({ loading: false, items: [], error: err.message });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-14">
          <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
            <span>Application History</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            My Applications
          </h1>
          <p className="mt-3 text-[15px] text-white/70">
            Track the status of every tuition opportunity you have applied for.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
        {state.error && (
          <div role="alert" className="mb-6 rounded-xl border border-[#F2C6C2] bg-[#FEF2F1] px-4 py-3 text-[13.5px] text-[#8F241A]">
            {state.error}
          </div>
        )}

        {state.loading ? (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl border border-[#E2E5DD] bg-white" />
            ))}
          </div>
        ) : state.items.length > 0 ? (
          <div className="space-y-4">
            {state.items.map((app) => {
              const tuition = app.tuitionId;
              return (
                <article
                  key={app._id}
                  className="flex flex-col gap-4 rounded-xl border border-[#E2E5DD] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="font-display text-lg font-semibold text-[#101210]">
                        {tuition?.title || 'Tuition Listing'}
                      </h2>
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${
                          STATUS_BADGE[app.status] || STATUS_BADGE.Pending
                        }`}
                      >
                        {app.status === 'Accepted' ? 'Granted / Accepted' : app.status}
                      </span>
                    </div>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[#4D534B]">
                      {tuition?.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#6C736A]" />
                          {tuition.location}
                        </span>
                      )}
                      {tuition?.expectedFee && <span>• {tuition.expectedFee}</span>}
                      {app.appliedAt && (
                        <span>• Applied {new Date(app.appliedAt).toLocaleDateString('en-IN')}</span>
                      )}
                    </p>
                    {app.message && (
                      <p className="mt-2 text-[13px] text-[#6C736A]">“{app.message}”</p>
                    )}
                  </div>

                  {tuition?._id && (
                    <Link
                      to={`/tuitions/${tuition._id}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#101210] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#A3F730] hover:text-[#0B0D0A]"
                    >
                      <span>View Tuition</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#CBD1C4] bg-white px-6 py-16 text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFBD4] text-[#254A05]">
              <FileCheck2 className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-[#101210]">
              No applications yet
            </h2>
            <p className="mt-2 text-[14.5px] text-[#4D534B]">
              Browse active tuitions and submit your first application.
            </p>
            <div className="mt-6 flex justify-center">
              <Button to="/tuitions" variant="primary" showArrow>
                Find Tuitions
              </Button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
