import { Compass, Target } from 'lucide-react';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial introduction */}
          <Reveal className="lg:col-span-6">
            <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#9A7D3A]">
              <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
              About Proplister Global
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-[#102D59] sm:text-4xl lg:text-[2.75rem]">
              A strategic developer-side partner built for disciplined project sales
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#3C4B62]">
              <p>
                Proplister Global is a real estate mandate and sales management company. We work
                exclusively with builders and residential developers to represent, position,
                market, and coordinate project sales through formally executed mandate agreements.
              </p>
              <p>
                Unlike open-market brokerage channels or property listing portals, we do not list
                unrelated resale inventory or scatter a development across competing intermediaries.
                Our role sits beside developer leadership—protecting project identity, pricing
                integrity, and buyer experience across the entire sales lifecycle.
              </p>
            </div>

            {/* Mandate-led approach block */}
            <div className="mt-10 border-l-2 border-[#D6B875] bg-[#F3F5F8] p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-medium text-[#102D59]">
                The Mandate-Led Approach
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3C4B62] sm:text-base">
                When a residential project is marketed through uncoordinated brokers, pricing
                dilutes, buyer communication fractures, and accountability disappears. A mandate-led
                model replaces fragmented outreach with documented scope, single-channel discipline,
                structured buyer qualification, and transparent reporting to the developer.
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#DFE5EE] pt-8 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2.5 text-[#102D59]">
                  <Compass className="h-5 w-5 text-[#9A7D3A]" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-medium">Our Vision</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3C4B62]">
                  To be a trusted mandate-led sales advisory for residential
                  developers—recognized for structured execution, commercial integrity, and
                  consistent project representation.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2.5 text-[#102D59]">
                  <Target className="h-5 w-5 text-[#9A7D3A]" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-medium">Our Mission</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3C4B62]">
                  To deliver accountable, end-to-end project sales management—aligning market
                  research, buyer acquisition, on-site coordination, and booking closure under one
                  transparent developer partnership.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right architectural photograph */}
          <Reveal delayMs={120} className="lg:col-span-6 lg:pt-4">
            <div className="relative overflow-hidden border border-[#DFE5EE] bg-[#F3F5F8]">
              <img
                src="/images/about-facade.jpg"
                alt="Editorial architectural facade of a luxury residential apartment development with limestone and champagne-bronze louvers"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02] lg:aspect-[5/4]"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-px border border-[#DFE5EE] bg-[#DFE5EE] sm:grid-cols-2">
              <div className="bg-white p-6 transition-colors hover:bg-[#F3F5F8]">
                <p className="font-serif text-xl font-medium text-[#102D59]">
                  Developer-First Alignment
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3C4B62]">
                  Every recommendation, presentation, and negotiation is structured to safeguard
                  the developer’s brand equity and pricing policy.
                </p>
              </div>
              <div className="bg-white p-6 transition-colors hover:bg-[#F3F5F8]">
                <p className="font-serif text-xl font-medium text-[#102D59]">
                  Mandate-Only Focus
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3C4B62]">
                  No property portal clutter, no rentals, and no fragmented brokerage listings—solely
                  structured residential project partnerships.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
