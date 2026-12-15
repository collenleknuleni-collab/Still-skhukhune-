import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { STUDIO_BRAND } from '../data/studio';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export function Hero({ onBookClick, onExploreClick }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100vh-73px)] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#070708]"
    >
      {/* Full-width studio crest photography backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#070708]">
        {!imageError ? (
          <div className="absolute top-1/2 left-1/2 aspect-square w-[125vw] max-w-[540px] -translate-x-1/2 -translate-y-1/2 overflow-hidden sm:w-[82vw] sm:max-w-[640px] lg:top-1/2 lg:right-[3%] lg:left-auto lg:h-[94%] lg:w-auto lg:max-w-none lg:translate-x-0 lg:-translate-y-1/2">
            <img
              src={STUDIO_BRAND.heroImage}
              alt={STUDIO_BRAND.heroImageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center opacity-75 lg:opacity-90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(closest-side_at_center,transparent_54%,#070708_97%)]"
            />
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#141518] via-[#0A0A0C] to-[#1A1308]" />
        )}
        {/* Measured scrims ensuring WCAG AA contrast across hero copy */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#070708]/45 lg:bg-gradient-to-r lg:from-[#070708]/95 lg:via-[#070708]/75 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/60"
        />
      </div>

      {/* Main focal hero copy */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-20 sm:px-8 lg:py-28">
        <div className="animate-hero-reveal max-w-3xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.26em] uppercase text-[#EBD17C]">
            {STUDIO_BRAND.fullName}
          </p>

          <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.2rem)] font-semibold leading-[1.08] tracking-[0.04em] text-[#F4F1EA] [text-wrap:balance]">
            YOUR STORY.{' '}
            <span className="block sm:inline">YOUR SKIN. </span>
            <span className="gold-gradient-text block sm:inline">OUR ART.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D3C8] sm:text-lg">
            {STUDIO_BRAND.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#070708] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF6B27]"
            >
              <span>BOOK YOUR SESSION</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#D4AF37]/45 bg-[#0C0D0F]/75 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F1EA] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-[#DF6B27] hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              EXPLORE OUR WORK
            </button>
          </div>
        </div>
      </div>

      {/* Grounded 4-column studio summary row below hero copy */}
      <div className="border-t border-white/10 bg-[#070708]/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
          <div className="py-5 sm:pr-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#9E9B93]">Featured Promotion</p>
            <p className="mt-1 text-sm font-semibold text-[#EBD17C] tabular-nums">
              Half Sleeves · Bookings From R600
            </p>
          </div>
          <div className="py-5 sm:pl-6 lg:px-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#9E9B93]">Signature Disciplines</p>
            <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
              Black &amp; Grey Realism · Fine Detail
            </p>
          </div>
          <div className="py-5 sm:pr-6 lg:px-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#9E9B93]">Studios</p>
            <p className="mt-1 text-sm font-medium text-[#F4F1EA]">
              Vosloorus / Thokoza &amp; Mbombela
            </p>
          </div>
          <div className="py-5 sm:pl-6">
            <p className="text-xs tracking-[0.16em] uppercase text-[#9E9B93]">Direct Studio Lines</p>
            <p className="mt-1 text-sm font-medium text-[#F4F1EA] tabular-nums">
              075 132 8404 · 082 779 2206
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
