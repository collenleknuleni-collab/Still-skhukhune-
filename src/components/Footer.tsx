import { STUDIO_BRAND, STUDIO_LOCATIONS, WHATSAPP_CONTACTS } from '../data/studio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070708] py-14 text-sm text-[#9E9B93]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold tracking-[0.16em] text-[#F4F1EA]">
              {STUDIO_BRAND.fullName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B8B3A8]">
              {STUDIO_BRAND.subheadline}
            </p>
            <p className="mt-4 text-xs tracking-[0.14em] uppercase text-[#DF6B27]">
              Half Sleeves · Bookings From R600
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="transition-colors hover:text-[#EBD17C]">
                  Services &amp; Rates
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#EBD17C]">
                  Tattoo Gallery
                </a>
              </li>
              <li>
                <a href="#completed-work" className="transition-colors hover:text-[#EBD17C]">
                  Completed Client Work
                </a>
              </li>
              <li>
                <a href="#flash-designs" className="transition-colors hover:text-[#EBD17C]">
                  Flash &amp; Stencil Art
                </a>
              </li>
              <li>
                <a href="#booking" className="transition-colors hover:text-[#EBD17C]">
                  WhatsApp Booking
                </a>
              </li>
              <li>
                <a href="#locations" className="transition-colors hover:text-[#EBD17C]">
                  Studio Locations
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#EBD17C]">
                  Direct Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
              Studios &amp; WhatsApp
            </p>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B8B3A8]">
              {STUDIO_LOCATIONS.map((loc) => (
                <p key={loc.id}>
                  <span className="font-semibold text-[#F4F1EA]">{loc.label}: </span>
                  {loc.verbatimAddress}
                </p>
              ))}
              <p className="pt-2 text-[#F4F1EA] tabular-nums">
                WhatsApp:{' '}
                {WHATSAPP_CONTACTS.map((c, index) => (
                  <span key={c.id}>
                    {index > 0 && ' · '}
                    <a
                      href={`https://wa.me/${c.internationalNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-[#EBD17C]"
                    >
                      {c.displayNumber}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#7B7870] sm:flex-row sm:items-center">
          <p>&copy; {year} {STUDIO_BRAND.fullName}. All rights reserved.</p>
          <p>Appointments scheduled personally via WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
