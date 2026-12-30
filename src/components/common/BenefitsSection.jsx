import { useState } from 'react';
import { Check } from 'lucide-react';
import { TUTOR_BENEFITS, STUDENT_BENEFITS } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';
import mentorshipImg from '../../assets/mentorship.jpg';
import onlineTeachingImg from '../../assets/online-teaching.jpg';

export function BenefitsSection() {
  const [activeTab, setActiveTab] = useState('tutors');
  const isTutors = activeTab === 'tutors';
  const benefits = isTutors ? TUTOR_BENEFITS : STUDENT_BENEFITS;

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E5DD] bg-white">
            <img
              src={isTutors ? onlineTeachingImg : mentorshipImg}
              alt={
                isTutors
                  ? 'Educator conducting a structured live online tuition session from a studio desk'
                  : 'Tutor guiding a student one-on-one through handwritten mathematics notes'
              }
              className="aspect-[16/10] w-full object-cover transition-all duration-500"
            />
            <div className="flex items-center justify-between gap-4 border-t border-[#E2E5DD] bg-white px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5B8E10]">
                  {isTutors ? 'For Educators' : 'For Students & Parents'}
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-[#101210]">
                  {isTutors
                    ? 'Online live sessions & local home tuitions'
                    : 'Verified syllabus-aligned 1-on-1 mentorship'}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#101210] px-3 py-1 font-mono text-[11px] text-[#A3F730]">
                {isTutors ? 'Mode: Any' : 'Privacy First'}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Built for Both Sides"
            title="A calmer, more trustworthy way to match tutors and learners"
            description="Switch below to see how LearnGrid works for both educators and families."
          />

          <div
            role="tablist"
            aria-label="Platform benefits audience"
            className="mt-7 inline-flex rounded-lg border border-[#DCE0D6] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isTutors}
              onClick={() => setActiveTab('tutors')}
              className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-all cursor-pointer ${
                isTutors
                  ? 'bg-[#101210] text-white'
                  : 'text-[#4D534B] hover:text-[#101210]'
              }`}
            >
              For Tutors
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isTutors}
              onClick={() => setActiveTab('students')}
              className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-all cursor-pointer ${
                !isTutors
                  ? 'bg-[#101210] text-white'
                  : 'text-[#4D534B] hover:text-[#101210]'
              }`}
            >
              For Students &amp; Parents
            </button>
          </div>

          <ul className="mt-7 space-y-4">
            {benefits.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-[#E2E5DD] bg-white p-4"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A3F730] text-[#0B0D0A]">
                  <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#101210]">{item.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#4D534B]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
