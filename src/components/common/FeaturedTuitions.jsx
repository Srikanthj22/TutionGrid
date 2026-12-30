import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { tuitionService } from '../../services/tuitionService';
import { SectionHeading } from '../ui/SectionHeading';
import { TuitionCard } from '../ui/TuitionCard';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

export function FeaturedTuitions() {
  const { isAuthenticated } = useAuth();
  const [state, setState] = useState({ loading: false, items: [] });

  useEffect(() => {
    if (!isAuthenticated) {
      setState({ loading: false, items: [] });
      return undefined;
    }
    let active = true;
    setState({ loading: true, items: [] });
    tuitionService
      .getFeatured(4)
      .then((res) => {
        if (active) setState({ loading: false, items: res.items || [] });
      })
      .catch(() => {
        if (active) setState({ loading: false, items: [] });
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Recently Posted"
          title="Latest tuition opportunities"
          description="Only registered Tutors and Admins can view active tuition listings."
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

      {!isAuthenticated ? (
        <div className="mt-10 flex flex-col items-start gap-5 rounded-2xl border border-[#DCE0D6] bg-white p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFBD4] text-[#254A05]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#101210]">
                Sign in to access active tuitions
              </h3>
              <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-[#4D534B]">
                Tuition listings are protected. Log in with your Tutor or Admin account to browse
                and apply to opportunities.
              </p>
            </div>
          </div>
          <Button to="/login" variant="primary" size="md" showArrow className="shrink-0">
            Login
          </Button>
        </div>
      ) : state.loading ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i} className="h-56 animate-pulse rounded-xl border border-[#E2E5DD] bg-white p-6" />
          ))}
        </div>
      ) : state.items.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {state.items.map((tuition) => (
            <TuitionCard key={tuition._id} tuition={tuition} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-[#CBD1C4] bg-white p-8 text-center text-[14.5px] text-[#4D534B]">
          No active tuition listings published yet.
        </div>
      )}
    </section>
  );
}
