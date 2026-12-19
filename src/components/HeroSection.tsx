import { ArrowDownRight, ShieldCheck, Layers, Building2 } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteContent';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Proplister Global overview"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#102D59] pt-20"
    >
      <img
        src="/images/hero-architecture.jpg"
        alt="Contemporary luxury high-rise residential architecture at twilight"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="animate-hero-in inline-flex items-center gap-3 text-sm font-medium tracking-[0.06em] text-[#E3CB96]">
            <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
            {BRAND_CONFIG.tagline}
          </p>

          <h1 className="animate-hero-in-delay-1 mt-6 font-serif text-4xl leading-[1.08] font-medium tracking-[-0.01em] text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Beyond Marketing. We Take Ownership of Sales.
          </h1>

          <p className="animate-hero-in-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
            Proplister Global is a real estate mandate and sales management
            company. We partner directly with residential builders and developers under
            structured sole and general mandates to align positioning, marketing, buyer
            management, and booking execution inside one accountable strategy.
          </p>

          <div className="animate-hero-in-delay-2 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#mandate-model"
              className="inline-flex items-center justify-center gap-2 border border-[#D6B875] bg-[#D6B875] px-7 py-3.5 text-sm font-semibold text-[#102D59] transition-colors hover:border-[#E3CB96] hover:bg-[#E3CB96]"
            >
              Explore Our Mandate Model
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center border border-white/55 bg-[#102D59]/35 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#D6B875] hover:bg-[#102D59]/75 hover:text-[#E3CB96]"
            >
              Partner With Us
            </a>
          </div>

          <p className="animate-hero-in-delay-2 mt-8 text-sm font-medium tracking-[0.04em] text-white/72">
            {BRAND_CONFIG.secondaryTagline}
          </p>
        </div>
      </div>

      {/* Bottom factual institutional strip — no fabricated metrics */}
      <div className="relative z-10 border-t border-[#D6B875]/35 bg-[#0B2042]/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-10">
          <div className="flex items-center gap-3 py-4 sm:pr-6">
            <Layers className="h-4 w-4 shrink-0 text-[#D6B875]" aria-hidden="true" />
            <span className="text-sm text-white/90">End-to-End Project Sales Execution</span>
          </div>
          <div className="flex items-center gap-3 py-4 sm:px-6">
            <Building2 className="h-4 w-4 shrink-0 text-[#D6B875]" aria-hidden="true" />
            <span className="text-sm text-white/90">Developer-Side Residential Mandate Partner</span>
          </div>
          <div className="flex items-center gap-3 py-4 sm:pl-6">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#D6B875]" aria-hidden="true" />
            <span className="text-sm text-white/90">Sole &amp; General Mandate Governance</span>
          </div>
        </div>
      </div>
    </section>
  );
}
