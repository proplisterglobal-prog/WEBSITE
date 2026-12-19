import { Mail, MessageSquare, Phone } from 'lucide-react';
import {
  BRAND_CONFIG,
  NAV_LINKS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/siteContent';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();
  const mailHref = buildMailtoUrl(
    'Mandate Enquiry — Proplister Global',
    'Hello Proplister Global,\n\nWe would like to discuss a developer mandate partnership.',
  );
  const whatsappHref = buildWhatsAppUrl(
    'Hello Proplister Global, I would like to connect regarding a developer mandate partnership.',
  );

  return (
    <footer className="border-t border-[#D6B875]/35 bg-[#102D59] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Proplister Global — Back to top" className="inline-block">
              <BrandMark variant="full" />
            </a>
            <p className="mt-5 max-w-md font-serif text-xl text-[#E3CB96]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/78">
              A real estate mandate and sales management partner working directly with builders and
              developers on residential projects.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-[#D6B875]">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-[#E3CB96]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-[#D6B875]">Advisory Desk</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              {BRAND_CONFIG.phones.map((phone) => (
                <li key={phone.raw} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B875]" aria-hidden="true" />
                  <a
                    href={`tel:${phone.tel}`}
                    className="transition-colors hover:text-[#E3CB96]"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B875]" aria-hidden="true" />
                <a href={mailHref} className="transition-colors hover:text-[#E3CB96]">
                  {BRAND_CONFIG.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B875]"
                  aria-hidden="true"
                />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#E3CB96]"
                >
                  WhatsApp Enquiry ({BRAND_CONFIG.phones[0].display})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="text-xs leading-relaxed text-white/70">
            Mandate Notice: Proplister Global operates strictly as a developer-focused real estate
            mandate and sales management company. This website is not a property listing portal,
            rental directory, or resale brokerage platform. Project representation—exclusive or
            non-exclusive—is undertaken solely under formally executed mandate agreements.
          </p>
          <div className="mt-5 flex flex-col justify-between gap-2 text-xs text-white/65 sm:flex-row">
            <p>&copy; {year} {BRAND_CONFIG.name}. All rights reserved.</p>
            <p>{BRAND_CONFIG.industry}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
