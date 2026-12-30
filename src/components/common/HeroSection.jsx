import { Button } from '../ui/Button';
import { HERO_HIGHLIGHTS } from '../../data/siteContent';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-grid text-white">
      <div className="pointer-events-none absolute inset-0 hero-radial-glow" aria-hidden="true" />
      <svg
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-[0.045] sm:h-[680px] sm:w-[680px]"
      >
        <path d="M300 20L410 130L300 240L190 130L300 20Z" fill="#A3F730" />
        <path d="M470 190L580 300L470 410L360 300L470 190Z" fill="#A3F730" />
        <path d="M130 190L240 300L130 410L20 300L130 190Z" fill="#A3F730" />
        <path d="M300 360L410 470L300 580L190 470L300 360Z" fill="#A3F730" />
      </svg>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 pb-20 pt-20 text-center sm:px-8 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
        <div className="animate-fade-up mb-7 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-4 py-1.5 text-[12.5px] font-medium text-white/85 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A3F730]" aria-hidden="true" />
          <span>Home &amp; Online Tuition Discovery</span>
        </div>

        <h1 className="animate-fade-up font-display text-[clamp(2.35rem,5.4vw,4.65rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white [animation-delay:60ms]">
          Find the Right Tuition.
          <br />
          <span className="text-white/92">Build Your Teaching Journey.</span>
        </h1>

        <p className="animate-fade-up mt-6 max-w-2xl text-[15.5px] leading-relaxed text-white/70 sm:text-[18px] [animation-delay:120ms]">
          A clean, privacy-first platform connecting qualified tutors with real home and online
          tuition opportunities—complete with clear budgets, Google Maps locations, and direct
          WhatsApp coordination.
        </p>

        {/* Single focused primary CTA — auth stays cleanly in the Navbar */}
        <div className="animate-fade-up mt-10 flex justify-center [animation-delay:180ms]">
          <Button to="/tuitions" variant="primary" size="lg" showArrow>
            Find Tuitions
          </Button>
        </div>
      </div>

      {/* Capability ribbon (replaces fabricated metrics) */}
      <div className="relative bg-[#A3F730] text-[#0B0D0A]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-4 px-5 py-5 sm:px-8 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="flex flex-col">
              <span className="font-display text-[17px] font-bold tracking-[-0.02em] leading-tight text-[#0B0D0A]">
                {item.title}
              </span>
              <span className="mt-0.5 text-[12px] font-medium text-[#0B0D0A]/72">
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
