import { ArrowRight, MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteContent';
import { Reveal } from './Reveal';

export function PartnershipCtaSection() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello Proplister Global, I would like to discuss a residential project mandate partnership.',
  );

  return (
    <section
      aria-label="Developer partnership call to action"
      className="relative overflow-hidden bg-[#102D59] py-20 text-white lg:py-28"
    >
      <img
        src="/images/partnership-boardroom.jpg"
        alt="Executive real estate advisory boardroom overlooking a modern twilight skyline with architectural blueprints and residential scale model"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="cta-scrim absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-sm font-semibold text-[#D6B875]">
            <span className="h-px w-8 bg-[#D6B875]" aria-hidden="true" />
            Developer Partnership
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-[1.15] font-medium text-white sm:text-4xl lg:text-[2.85rem]">
            Planning a residential launch or seeking structured sales ownership?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/85">
            Whether you require exclusive representation through a Sole Mandate Partnership or
            disciplined supplemental execution under a General Mandate Partnership, our advisory
            team welcomes a confidential project discussion.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2 border border-[#D6B875] bg-[#D6B875] px-7 py-3.5 text-sm font-semibold text-[#102D59] transition-colors hover:border-[#E3CB96] hover:bg-[#E3CB96]"
            >
              Initiate a Mandate Discussion
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/50 bg-[#102D59]/45 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#D6B875] hover:text-[#E3CB96]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              WhatsApp Advisory Desk
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
