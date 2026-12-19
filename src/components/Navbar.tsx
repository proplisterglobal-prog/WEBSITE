import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS } from '../data/siteContent';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...NAV_LINKS.map((l) => l.href.replace('#', ''))];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!('IntersectionObserver' in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const primaryPhone = BRAND_CONFIG.phones[0];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#DFE5EE] shadow-[0_8px_28px_-18px_rgba(16,45,89,0.28)]'
          : 'border-b border-[#DFE5EE]/80'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#home"
          aria-label="Proplister Global — Back to top"
          className="shrink-0 focus-visible:outline-[#D6B875]"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark variant="navbar" />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => {
            const targetId = link.href.replace('#', '');
            const isActive = activeId === targetId;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-2 text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#102D59]'
                    : 'font-medium text-[#3C4B62] hover:text-[#102D59]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#D6B875] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}

          <div className="ml-2 flex items-center gap-2 border-l border-[#DFE5EE] pl-4">
            <a
              href={`tel:${primaryPhone.tel}`}
              aria-label={`Call ${primaryPhone.display}`}
              title={`Call ${primaryPhone.display}`}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#DFE5EE] text-[#102D59] transition-colors hover:border-[#D6B875] hover:bg-[#F3F5F8]"
            >
              <Phone className="h-4 w-4 text-[#9A7D3A]" aria-hidden="true" />
            </a>
            <a
              href="#enquiry"
              className="border border-[#102D59] bg-[#102D59] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D6B875] hover:bg-[#173B70]"
            >
              Partner With Us
            </a>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#DFE5EE] text-[#102D59] transition-colors hover:border-[#D6B875] hover:bg-[#F3F5F8] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Subtle Champagne Gold scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-[#D6B875] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#DFE5EE] bg-white px-6 py-6 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#F3F5F8]">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-base transition-colors ${
                      isActive
                        ? 'font-semibold text-[#102D59]'
                        : 'font-medium text-[#3C4B62] hover:text-[#102D59]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-6 bg-[#D6B875]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#DFE5EE] pt-5 sm:grid-cols-2">
            {BRAND_CONFIG.phones.map((phone) => (
              <a
                key={phone.raw}
                href={`tel:${phone.tel}`}
                className="inline-flex items-center justify-center gap-2 border border-[#DFE5EE] bg-[#F3F5F8] px-4 py-2.5 text-sm font-medium text-[#102D59] transition-colors hover:border-[#D6B875]"
              >
                <Phone className="h-4 w-4 text-[#9A7D3A]" aria-hidden="true" />
                {phone.display}
              </a>
            ))}
          </div>

          <a
            href="#enquiry"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block w-full border border-[#102D59] bg-[#102D59] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#173B70]"
          >
            Partner With Us
          </a>
        </nav>
      )}
    </header>
  );
}
