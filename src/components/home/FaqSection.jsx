import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/siteContent';
import { SectionHeading } from '../ui/SectionHeading';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="border-t border-[#E2E5DD] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions"
              description="Straightforward answers on privacy, database connectivity, Google Maps locations, and WhatsApp coordination."
            />
          </div>

          <div className="divide-y divide-[#DCE0D6] rounded-2xl border border-[#E2E5DD] bg-[#F6F7F4] lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#EFF2EA] cursor-pointer"
                  >
                    <span className="font-display text-[16.5px] font-semibold text-[#101210] sm:text-[17.5px]">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#101210] bg-[#101210] text-[#A3F730]'
                          : 'border-[#CDD2C7] text-[#4D534B]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-[14.5px] leading-relaxed text-[#4D534B]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
