import { ArrowUpRight } from 'lucide-react';
import { PRICING_DISCLAIMER, SERVICES } from '../data/studio';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-white/10 bg-[#0A0B0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section header + featured half-sleeve promotion callout */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Our Services &amp; Rates
            </p>
            <h2
              id="services-heading"
              className="font-display mt-3 text-[clamp(1.75rem,3vw,2.65rem)] font-semibold tracking-[0.03em] text-[#F4F1EA] [text-wrap:balance]"
            >
              Crafted Ink. Transparent Starting Rates.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8B3A8]">
              Every tattoo begins with sterile studio preparation, custom sizing, and disciplined execution from compact fine-line pieces to monumental full-back compositions.
            </p>
          </div>

          <div className="border border-[#DF6B27]/50 bg-[#14110E] px-6 py-4 shrink-0">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DF6B27]">
              Half-Sleeve Promotion
            </p>
            <p className="font-display mt-1 text-xl font-semibold tracking-wide text-[#EBD17C] tabular-nums">
              BOOKINGS FROM R600
            </p>
          </div>
        </div>

        {/* 6 Service Rate Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const isFeatured = Boolean(service.featured);
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-sm border p-7 sm:p-8 transition-colors duration-150 ${
                  isFeatured
                    ? 'border-[#DF6B27]/65 bg-[#151210]'
                    : 'border-white/10 bg-[#111214] hover:border-[#D4AF37]/45'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs font-medium tracking-[0.16em] text-[#9E9B93] tabular-nums">
                      {service.number}
                    </span>
                    {service.promoLabel ? (
                      <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DF6B27]">
                        {service.promoLabel}
                      </span>
                    ) : (
                      <span className="text-xs tracking-[0.14em] uppercase text-[#9E9B93]">
                        Starting Rate
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-3 border-b border-white/10 pb-5">
                    <h3 className="font-display text-lg font-semibold tracking-wide text-[#F4F1EA] xl:text-xl">
                      {service.name}
                    </h3>
                    <span className="font-display text-xl font-semibold text-[#EBD17C] tabular-nums whitespace-nowrap xl:text-2xl">
                      {service.priceLabel}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#C7C2B6]">
                    {service.summary}
                  </p>
                  <p className="mt-4 text-xs tracking-wide text-[#9E9B93]">
                    {service.idealFor}
                  </p>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                      isFeatured
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070708] hover:bg-[#EBD17C]'
                        : 'border-white/15 bg-transparent text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#EBD17C]'
                    }`}
                  >
                    <span>Book {service.name}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quotation Disclaimer */}
        <div className="mt-10 border border-white/10 bg-[#111214] px-6 py-5">
          <p className="text-sm leading-relaxed text-[#C7C2B6]">
            <span className="font-semibold text-[#EBD17C]">Quotation Note: </span>
            {PRICING_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}
