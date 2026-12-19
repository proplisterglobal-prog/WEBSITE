import { useEffect, useState } from 'react';
import { MessageSquare, Phone, Mail, ArrowUp, X } from 'lucide-react';
import { BRAND_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteContent';

export function WhatsAppFloatingButton() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const whatsappHref = buildWhatsAppUrl(
    'Hello Proplister Global, I would like to discuss a residential project mandate partnership.',
  );

  const mailHref = buildMailtoUrl(
    'Developer Mandate Enquiry — Proplister Global',
    'Hello Proplister Global,\n\nWe would like to discuss a residential project mandate partnership.',
  );

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="Quick connect with Proplister Global"
          className="animate-panel-fade w-72 border border-[#D6B875] bg-white shadow-[0_18px_40px_-16px_rgba(16,45,89,0.4)]"
        >
          <div className="flex items-center justify-between bg-[#102D59] px-4 py-3 text-white">
            <div>
              <p className="font-serif text-lg font-medium leading-none">Quick Connect</p>
              <p className="mt-1 text-[0.7rem] text-[#E3CB96]">
                {BRAND_CONFIG.secondaryTagline}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick connect menu"
              className="p-1 text-white/80 transition-colors hover:text-[#D6B875]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-[#F3F5F8] p-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#102D59] transition-colors hover:bg-[#F3F5F8]"
            >
              <MessageSquare className="h-4 w-4 shrink-0 text-[#9A7D3A]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            {BRAND_CONFIG.phones.map((phone) => (
              <a
                key={phone.raw}
                href={`tel:${phone.tel}`}
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#102D59] transition-colors hover:bg-[#F3F5F8]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9A7D3A]" aria-hidden="true" />
                <span className="flex flex-col leading-tight">
                  <span>{phone.display}</span>
                  <span className="text-[0.7rem] font-normal text-[#6B7A90]">{phone.label}</span>
                </span>
              </a>
            ))}
            <a
              href={mailHref}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-[#102D59] transition-colors hover:bg-[#F3F5F8]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#9A7D3A]" aria-hidden="true" />
              <span className="truncate">{BRAND_CONFIG.contactEmail}</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="inline-flex h-11 w-11 items-center justify-center border border-[#D6B875] bg-white text-[#102D59] shadow-md transition-colors hover:bg-[#F3F5F8]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close quick connect' : 'Open quick connect options'}
          className="inline-flex h-11 items-center gap-2.5 border border-[#D6B875] bg-[#102D59] px-4 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#173B70] hover:text-[#E3CB96]"
        >
          {open ? (
            <X className="h-4 w-4 text-[#D6B875]" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-4 w-4 text-[#D6B875]" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{open ? 'Close' : 'Quick Connect'}</span>
        </button>
      </div>
    </div>
  );
}
