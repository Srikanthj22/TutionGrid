import { Compass, UserCheck, MessageCircle } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

const STEP_ICONS = [Compass, UserCheck, MessageCircle];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-white/10 bg-[#0A0B0A] text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="How It Works"
          title="From discovery to first demo class in three clean steps"
          description="Every tuition opportunity moves through a transparent, privacy-protected workflow."
          theme="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || Compass;
            return (
              <div
                key={item.step}
                className="flex flex-col justify-between bg-[#0F120F] p-7 transition-colors hover:bg-[#141814] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-semibold text-[#A3F730]">
                      STEP {item.step}
                    </span>
                    <span className="rounded-full border border-white/14 bg-white/[0.04] px-3 py-0.5 text-[11px] font-medium text-white/75">
                      {item.audience}
                    </span>
                  </div>
                  <div className="mt-7 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A3F730]/35 bg-[#A3F730]/10 text-[#A3F730]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-[22px] font-semibold leading-[1.2] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/68">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-[#A3F730]/45 to-transparent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
