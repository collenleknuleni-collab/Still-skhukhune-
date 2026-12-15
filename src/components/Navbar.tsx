import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studio';

interface NavbarProps {
  onNavigateToBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Client Work', href: '#completed-work' },
  { label: 'Flash Art', href: '#flash-designs' },
  { label: 'Contact', href: '#locations' },
] as const;

export function Navbar({ onNavigateToBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070708]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-[0.16em] text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          {STUDIO_BRAND.shortName}
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[#B8B3A8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#EBD17C] hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateToBooking}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#070708] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF6B27]"
          >
            Book Session
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#111214] text-[#F4F1EA] md:hidden transition-colors duration-150 hover:border-[#D4AF37]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0C0D0F] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center justify-between border-b border-white/5 py-2.5 text-sm font-medium text-[#F4F1EA] transition-colors hover:text-[#EBD17C]"
              >
                <span>{item.label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateToBooking();
              }}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#070708] transition-colors hover:bg-[#EBD17C]"
            >
              Book Your Session
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
