import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/studio';
import { filterGalleryItems } from '../utils/booking';

interface GallerySectionProps {
  onBookSimilar: (itemId: string) => void;
}

export function GallerySection({ onBookSimilar }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, activeCategory);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((item) => item.id === selectedItem.id);
        if (idx !== -1 && visibleItems.length > 1) {
          setSelectedItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (event.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((item) => item.id === selectedItem.id);
        if (idx !== -1 && visibleItems.length > 1) {
          setSelectedItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length],
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, visibleItems]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (!selectedItem || visibleItems.length <= 1) return;
    const idx = visibleItems.findIndex((item) => item.id === selectedItem.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % visibleItems.length
        : (idx - 1 + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[nextIdx]);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-white/10 bg-[#070708] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Heading + interactive style filters */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Tattoo Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-display mt-3 text-[clamp(1.75rem,3vw,2.65rem)] font-semibold tracking-[0.03em] text-[#F4F1EA] [text-wrap:balance]"
            >
              Precision On Skin &amp; Custom Flash
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8B3A8]">
              Explore black and grey realism, crisp single-needle fine detail, expressive portraits, cohesive sleeves, and bespoke studio artwork. Select any piece to inspect full detail.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by tattoo style"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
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

        {/* Interactive Gallery Grid */}
        <div
          data-testid="gallery-grid"
          className={`mt-12 grid grid-cols-1 gap-6 ${
            activeCategory === 'All' ? 'lg:grid-cols-12' : 'md:grid-cols-2'
          }`}
        >
          {visibleItems.map((item) => {
            const spanClass =
              activeCategory === 'All' ? item.gridSpanClass : '';
            const hasFailed = Boolean(failedImages[item.id]);

            return (
              <article
                key={item.id}
                className={`group relative overflow-hidden rounded-sm border border-white/10 bg-[#111214] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect ${item.title} — ${item.category}`}
                  className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#16171B] ${
                      activeCategory === 'All'
                        ? 'aspect-[4/3] lg:h-[420px] lg:aspect-auto'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {!hasFailed ? (
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#18191D] to-[#0B0C0E] p-6 text-center">
                        <span className="font-display text-lg text-[#EBD17C]">
                          {item.title}
                        </span>
                        <span className="mt-1 text-xs text-[#9E9B93]">
                          {item.category}
                        </span>
                      </div>
                    )}

                    {/* Measured bottom contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070708]/95 via-[#070708]/35 to-transparent"
                    />

                    <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-[#070708]/70 text-[#F4F1EA] opacity-90 transition-colors group-hover:border-[#D4AF37] group-hover:text-[#EBD17C]">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#EBD17C]">
                        <span>{item.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#C7C2B6]">{item.placement}</span>
                      </p>
                      <div className="mt-2 flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-lg font-semibold tracking-wide text-[#F4F1EA] sm:text-xl">
                          {item.title}
                        </h3>
                        <span className="text-xs font-semibold text-[#DF6B27] whitespace-nowrap shrink-0 tabular-nums">
                          {item.startingTier}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#111214] lg:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close artwork preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#070708]/85 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex items-center justify-center bg-[#070708] lg:col-span-7">
              <img
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="pr-12 text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                  <span>{selectedItem.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#DF6B27]">{selectedItem.startingTier}</span>
                </p>

                <h3
                  id="lightbox-title"
                  className="font-display mt-3 text-2xl font-semibold tracking-wide text-[#F4F1EA]"
                >
                  {selectedItem.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Placement
                    </dt>
                    <dd className="mt-1 font-medium text-[#F4F1EA]">
                      {selectedItem.placement}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Studio Notes
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#C7C2B6]">
                      {selectedItem.sessionNotes}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedItem.id;
                    setSelectedItem(null);
                    onBookSimilar(targetId);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase text-[#070708] transition-colors hover:bg-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF6B27]"
                >
                  Book Similar Piece
                </button>

                {visibleItems.length > 1 && (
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
