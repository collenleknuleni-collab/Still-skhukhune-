import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  FLASH_CATEGORIES,
  FLASH_DESIGNS,
  type FlashCategory,
  type FlashDesign,
} from '../data/studio';
import { filterFlashDesigns } from '../utils/booking';

interface FlashDesignsSectionProps {
  onSelectDesign: (designId: string) => void;
}

export function FlashDesignsSection({ onSelectDesign }: FlashDesignsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FlashCategory>('All Designs');
  const [selectedDesign, setSelectedDesign] = useState<FlashDesign | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleDesigns = filterFlashDesigns(FLASH_DESIGNS, activeCategory);

  useEffect(() => {
    if (!selectedDesign) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedDesign(null);
      } else if (event.key === 'ArrowRight' && visibleDesigns.length > 1) {
        const idx = visibleDesigns.findIndex((d) => d.id === selectedDesign.id);
        if (idx !== -1) {
          setSelectedDesign(visibleDesigns[(idx + 1) % visibleDesigns.length]);
        }
      } else if (event.key === 'ArrowLeft' && visibleDesigns.length > 1) {
        const idx = visibleDesigns.findIndex((d) => d.id === selectedDesign.id);
        if (idx !== -1) {
          setSelectedDesign(
            visibleDesigns[(idx - 1 + visibleDesigns.length) % visibleDesigns.length],
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDesign, visibleDesigns]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (!selectedDesign || visibleDesigns.length <= 1) return;
    const idx = visibleDesigns.findIndex((d) => d.id === selectedDesign.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % visibleDesigns.length
        : (idx - 1 + visibleDesigns.length) % visibleDesigns.length;
    setSelectedDesign(visibleDesigns[nextIdx]);
  };

  return (
    <section
      id="flash-designs"
      aria-labelledby="flash-heading"
      className="border-b border-white/10 bg-[#0B0C0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section Header & Style Filter Tabs */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                Custom Stencils &amp; Flash Art
              </p>
              <h2
                id="flash-heading"
                className="font-display mt-3 text-[clamp(1.75rem,3vw,2.65rem)] font-semibold tracking-[0.03em] text-[#F4F1EA] [text-wrap:balance]"
              >
                We Also Design &amp; Ink Custom Concepts
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#B8B3A8]">
                Beyond finished sleeves and portraits, our studio crafts clean custom stencils, botanical stipple art, anime illustrations, wildlife linework, and classical warrior compositions ready to tailor to your placement.
              </p>
            </div>

            <p className="text-xs tracking-[0.14em] uppercase text-[#DF6B27] shrink-0">
              Custom Flash · Stencil Preparation Included
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter custom flash designs by theme"
            className="flex flex-wrap gap-2"
          >
            {FLASH_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-sm border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070708]'
                      : 'border-white/15 bg-[#111214] text-[#C7C2B6] hover:border-[#D4AF37]/60 hover:text-[#F4F1EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Archival Flash Sheet Grid */}
        <div
          data-testid="flash-grid"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleDesigns.map((design) => {
            const hasFailed = Boolean(failedImages[design.id]);
            return (
              <article
                key={design.id}
                className="group flex flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#111214] transition-colors duration-150 hover:border-[#D4AF37]/50"
              >
                <button
                  type="button"
                  onClick={() => setSelectedDesign(design)}
                  aria-label={`Inspect ${design.title} stencil design`}
                  className="relative block w-full overflow-hidden bg-[#FAF8F2] p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FAF8F2]">
                    {!hasFailed ? (
                      <img
                        src={design.imageSrc}
                        alt={design.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [design.id]: true }))
                        }
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#18191D] p-4 text-center">
                        <span className="font-display text-sm text-[#EBD17C]">
                          {design.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-black/15 bg-[#070708]/85 text-[#F4F1EA] transition-colors group-hover:border-[#D4AF37] group-hover:text-[#EBD17C]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                      <span>{design.category}</span>
                    </p>
                    <h3 className="font-display mt-2 text-base font-semibold tracking-wide text-[#F4F1EA]">
                      {design.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#9E9B93]">
                      {design.technique}
                    </p>
                    <p className="mt-2 text-xs text-[#C7C2B6]">
                      {design.recommendedPlacement}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDesign(design.id)}
                    className="mt-5 inline-flex min-h-[42px] w-full items-center justify-between rounded-sm border border-white/15 px-3.5 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#F4F1EA] whitespace-nowrap transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Book This Design</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Flash Design Lightbox Modal */}
      {selectedDesign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="flash-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedDesign(null)}
        >
          <div
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#111214] lg:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDesign(null)}
              aria-label="Close flash design preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#070708]/85 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex items-center justify-center bg-[#FAF8F2] p-6 lg:col-span-7">
              <img
                src={selectedDesign.imageSrc}
                alt={selectedDesign.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[74vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="pr-12 text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                  <span>{selectedDesign.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#DF6B27]">Custom Flash Concept</span>
                </p>

                <h3
                  id="flash-lightbox-title"
                  className="font-display mt-3 text-2xl font-semibold tracking-wide text-[#F4F1EA]"
                >
                  {selectedDesign.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Technique
                    </dt>
                    <dd className="mt-1 font-medium text-[#F4F1EA]">
                      {selectedDesign.technique}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Recommended Placement
                    </dt>
                    <dd className="mt-1 text-[#C7C2B6]">
                      {selectedDesign.recommendedPlacement}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Suggested Starting Tier
                    </dt>
                    <dd className="mt-1 text-[#EBD17C]">
                      {selectedDesign.defaultSize}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedDesign.id;
                    setSelectedDesign(null);
                    onSelectDesign(targetId);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase text-[#070708] transition-colors hover:bg-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF6B27]"
                >
                  Book This Design
                </button>

                {visibleDesigns.length > 1 && (
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleStep('prev')}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep('next')}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-white/15 px-3 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C]"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
