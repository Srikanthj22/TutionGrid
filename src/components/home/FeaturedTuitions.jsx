import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Database, ArrowRight } from 'lucide-react';
import { tuitionService } from '../../services/tuitionService';
import { SectionHeading } from '../ui/SectionHeading';
import { TuitionCard } from '../ui/TuitionCard';

export function FeaturedTuitions() {
  const [state, setState] = useState({ loading: true, items: [], apiConnected: tuitionService.isConnected(), error: null });

  useEffect(() => {
    let active = true;
    tuitionService
      .getFeatured(4)
      .then((res) => {
        if (active) setState({ loading: false, items: res.items, apiConnected: res.apiConnected, error: null });
      })
      .catch((err) => {
        if (active) setState({ loading: false, items: [], apiConnected: true, error: err.message });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Recently Posted"
          title="Latest tuition opportunities"
          description="Live opportunities from your connected database appear here as soon as they are published."
        />
        {state.items.length > 0 && (
          <Link
            to="/tuitions"
            className="inline-flex w-fit items-center gap-1.5 text-[14px] font-semibold text-[#101210] underline decoration-[#A3F730] decoration-2 underline-offset-4 hover:opacity-75"
          >
            <span>See all</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>

      {state.loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="h-56 animate-pulse rounded-xl border border-[#E2E5DD] bg-white p-6"
            />
          ))}
        </div>
      ) : state.items.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {state.items.map((tuition) => (
            <TuitionCard key={tuition._id || tuition.id} tuition={tuition} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[#CBD1C4] bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFBD4] text-[#254A05]">
              <Database className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#101210]">
                {state.error
                  ? 'Unable to load listings right now'
                  : state.apiConnected
                    ? 'No tuition listings published yet'
                    : 'Ready to connect your database'}
              </h3>
              <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-[#4D534B]">
                {state.error
                  ? state.error
                  : state.apiConnected
                    ? 'Once active tuitions are added to your database, the newest opportunities will appear here automatically.'
                    : 'Test data has been removed. Set VITE_API_BASE_URL in .env to stream live tuition opportunities from your backend API.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
