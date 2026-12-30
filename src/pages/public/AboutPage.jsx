import { Layers, ShieldCheck } from 'lucide-react';
import { PLATFORM_VALUES } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import studyDeskImg from '../../assets/study-desk.jpg';
import mentorshipImg from '../../assets/mentorship.jpg';

export function AboutPage() {
  return (
    <main>
      <section className="bg-hero-grid border-b border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
                <span>About LearnGrid</span>
              </div>
              <h1 className="font-display text-3xl font-bold tracking-[-0.03em] leading-[1.08] sm:text-5xl">
                Replacing scattered tuition leads with clarity and trust.
              </h1>
              <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-white/72 sm:text-[17px]">
                LearnGrid helps educators discover home and online teaching opportunities while
                giving students and families a structured, privacy-respecting way to connect.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/14 bg-white/5">
                <img
                  src={studyDeskImg}
                  alt="Minimalist graph paper notebook with geometry sketches, pen, and headphones on a sunlit desk"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E2E5DD] bg-white">
              <img
                src={mentorshipImg}
                alt="One-on-one home tutoring session at a modern wooden desk"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our Mission"
              title="Better matches happen when both sides have real context"
              description="Most tutors lose hours deciphering incomplete posts in noisy chat groups. Families hesitate to share phone numbers publicly. LearnGrid bridges that gap with disciplined listing design."
            />
            <p className="mt-4 text-[15px] leading-relaxed text-[#4D534B]">
              Every tuition opportunity carries consistent fields—syllabus, number of students,
              locality, Google Maps link for offline travel checks, expected budget, and real-time
              Active or Filled status. Sensitive contact details unlock only for signed-in tutors.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E2E5DD] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading eyebrow="Platform Pillars" title="Three principles behind every screen" />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLATFORM_VALUES.map((val) => (
              <div key={val.number} className="rounded-xl border border-[#E2E5DD] bg-[#F6F7F4] p-7">
                <span className="font-mono text-[13px] font-semibold text-[#5B8E10]">
                  {val.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#101210]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4D534B]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-[#0A0B0A] p-8 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-[#A3F730]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Database-Ready Architecture
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Built cleanly for NestJS &amp; MongoDB integration
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">
              All mock data has been removed. Set{' '}
              <code className="font-mono text-[#A3F730]">VITE_API_BASE_URL</code> in{' '}
              <code className="font-mono text-white">.env</code> to connect live authentication,
              tuition listings, and contact submissions directly to your backend.
            </p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/[0.04] px-4 py-2.5 text-[13px] text-white/85">
              <ShieldCheck className="h-4 w-4 text-[#A3F730]" />
              <span>API &amp; Auth Isolated in src/services/</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
