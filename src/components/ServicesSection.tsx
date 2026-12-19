import { useState } from 'react';
import {
  Compass,
  Layers,
  Megaphone,
  Users,
  Building2,
  FileSignature,
  LineChart,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteContent';
import { Reveal } from './Reveal';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#9A7D3A]';
  switch (name) {
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'file-signature':
      return <FileSignature className={iconClass} aria-hidden="true" />;
    case 'line-chart':
      return <LineChart className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="bg-[#F3F5F8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          {/* Balanced 4x2 architectural grid: editorial intro card + 7 interactive service cards */}
          <div className="grid grid-cols-1 gap-px border border-[#DFE5EE] bg-[#DFE5EE] md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col justify-between bg-[#102D59] p-8 text-white">
              <div>
                <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#D6B875]">
                  <span className="h-px w-6 bg-[#D6B875]" aria-hidden="true" />
                  Our Services
                </p>
                <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-white">
                  End-to-end mandate execution
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  Seven integrated capabilities that carry a residential development from market
                  assessment to booking coordination and executive reporting. Select any card to
                  inspect how it operates.
                </p>
              </div>
              <a
                href="#process"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#E3CB96] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                View 7-step sales process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {SERVICES.map((service) => {
              const isExpanded = expandedId === service.id;
              return (
                <article
                  key={service.id}
                  className={`group flex flex-col bg-white p-7 transition-all duration-200 ${
                    isExpanded
                      ? 'ring-2 ring-inset ring-[#D6B875] bg-[#FCFDFE]'
                      : 'hover:bg-[#FAFBFD]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    aria-expanded={isExpanded}
                    className="flex flex-1 flex-col text-left focus-visible:outline-[#D6B875]"
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center border border-[#D6B875]/60 bg-[#F3F5F8] transition-colors group-hover:border-[#9A7D3A]">
                        <ServiceIcon name={service.iconName} />
                      </div>
                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-[#9A7D3A] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 font-serif text-[1.45rem] leading-[1.2] font-medium text-[#102D59]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#3C4B62]">
                      {service.description}
                    </p>

                    <ul className="mt-5 w-full space-y-2 border-t border-[#DFE5EE] pt-4 text-xs leading-relaxed text-[#3C4B62]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D6B875]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </button>

                  {isExpanded && (
                    <div className="animate-panel-fade mt-4 border-t border-[#D6B875]/50 pt-4">
                      <p className="text-xs leading-relaxed text-[#102D59]">
                        {service.expandedDetail}
                      </p>
                      <a
                        href="#enquiry"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7D3A] transition-colors hover:text-[#102D59]"
                      >
                        Discuss this service
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
