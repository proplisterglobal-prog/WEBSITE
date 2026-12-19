import { Target, Shield, Layers, Eye, Compass, CheckCircle2 } from 'lucide-react';
import { BENEFITS, type BenefitItem } from '../data/siteContent';
import { Reveal } from './Reveal';

function BenefitIcon({ name }: { name: BenefitItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#9A7D3A]';
  switch (name) {
    case 'target':
      return <Target className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'eye':
      return <Eye className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'check-circle':
      return <CheckCircle2 className={iconClass} aria-hidden="true" />;
  }
}

export function WhyUsSection() {
  return (
    <section id="why-us" className="border-t border-[#DFE5EE] bg-[#F3F5F8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#9A7D3A]">
              <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
              Why Proplister Global
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-[#102D59] sm:text-4xl lg:text-[2.75rem]">
              Built around control, clarity, and execution accountability
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3C4B62]">
              Developers partner with Proplister Global to bring structure to residential project
              sales—replacing ad-hoc channel activity with calm, repeatable governance.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.title} delayMs={index * 60}>
              <article className="group flex h-full flex-col border border-[#DFE5EE] border-t-2 border-t-[#D6B875] bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6B875]/80 hover:border-t-[#102D59] hover:shadow-[0_14px_30px_-20px_rgba(16,45,89,0.22)]">
                <div className="flex h-10 w-10 items-center justify-center bg-[#F3F5F8] transition-colors group-hover:bg-[#102D59]/8">
                  <BenefitIcon name={benefit.iconName} />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-[#102D59]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3C4B62] sm:text-[0.95rem]">
                  {benefit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
