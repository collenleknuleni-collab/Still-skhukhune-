import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_LOCATIONS, WHATSAPP_CONTACTS } from '../data/studio';

interface LocationsContactSectionProps {
  onSelectLocationForBooking: (address: string) => void;
}

export function LocationsContactSection({
  onSelectLocationForBooking,
}: LocationsContactSectionProps) {
  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="border-b border-white/10 bg-[#070708] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Title */}
        <div className="max-w-2xl border-b border-white/10 pb-10">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
            Studio Locations &amp; Direct Contact
          </p>
          <h2
            id="locations-heading"
            className="font-display mt-3 text-[clamp(1.75rem,3vw,2.65rem)] font-semibold tracking-[0.03em] text-[#F4F1EA] [text-wrap:balance]"
          >
            Two Studio Offices. Direct Artist Access.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B8B3A8]">
            LASTNUMBER TATTOO STUDIO operates across two dedicated studio offices in Gauteng and Mpumalanga. Open Google Maps directions or choose your preferred office when booking.
          </p>
        </div>

        {/* Studio Locations Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {STUDIO_LOCATIONS.map((location) => (
            <article
              key={location.id}
              className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#111214] p-7 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                    {location.label}
                  </span>
                  <span className="text-xs tracking-wide text-[#9E9B93]">
                    {location.cityTag}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-semibold tracking-wide text-[#F4F1EA]">
                  {location.officeName}
                </h3>

                <div className="mt-4 flex items-start gap-3 border-b border-white/10 pb-6">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#EBD17C]"
                    aria-hidden="true"
                  />
                  <p className="text-base leading-relaxed text-[#D8D3C8]">
                    {location.verbatimAddress}
                  </p>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#9E9B93]">
                  {location.hoursNote}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <a
                  href={location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#F4F1EA] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectLocationForBooking(location.verbatimAddress)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#D4AF37] px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase text-[#070708] whitespace-nowrap transition-colors hover:bg-[#EBD17C]"
                >
                  Book This Studio
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Contact & WhatsApp Desk */}
        <div
          id="contact"
          className="mt-12 rounded-sm border border-white/10 bg-[#111214] p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                Contact Studio Desk
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold tracking-wide text-[#F4F1EA]">
                Speak With Our Artists Directly
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B8B3A8]">
                Message either studio WhatsApp number for consultations, custom artwork quotes, half-sleeve bookings from R600, or directions to either office.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHATSAPP_CONTACTS.map((contact) => (
                <div
                  key={contact.id}
                  className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#0A0B0D] p-5"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      {contact.label}
                    </p>
                    <p className="font-display mt-2 text-xl font-semibold text-[#EBD17C] tabular-nums">
                      {contact.displayNumber}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={`https://wa.me/${contact.internationalNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase text-[#070708] whitespace-nowrap transition-colors hover:bg-[#EBD17C]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`tel:+${contact.internationalNumber}`}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-white/15 px-3.5 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-[#F4F1EA] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
