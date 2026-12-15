import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { COMPLETED_WORK, type CompletedWorkItem } from '../data/studio';

interface CompletedWorkSectionProps {
  onBookSimilarWork: (workId: string) => void;
}

export function CompletedWorkSection({ onBookSimilarWork }: CompletedWorkSectionProps) {
  const [selectedWork, setSelectedWork] = useState<CompletedWorkItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedWork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedWork(null);
      } else if (event.key === 'ArrowRight') {
        const idx = COMPLETED_WORK.findIndex((item) => item.id === selectedWork.id);
        if (idx !== -1) {
          setSelectedWork(COMPLETED_WORK[(idx + 1) % COMPLETED_WORK.length]);
        }
      } else if (event.key === 'ArrowLeft') {
        const idx = COMPLETED_WORK.findIndex((item) => item.id === selectedWork.id);
        if (idx !== -1) {
          setSelectedWork(
            COMPLETED_WORK[(idx - 1 + COMPLETED_WORK.length) % COMPLETED_WORK.length],
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (!selectedWork) return;
    const idx = COMPLETED_WORK.findIndex((item) => item.id === selectedWork.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % COMPLETED_WORK.length
        : (idx - 1 + COMPLETED_WORK.length) % COMPLETED_WORK.length;
    setSelectedWork(COMPLETED_WORK[nextIdx]);
  };

  return (
    <section
      id="completed-work"
      aria-labelledby="completed-work-heading"
      className="border-b border-white/10 bg-[#0A0B0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Real Studio Portfolio
            </p>
            <h2
              id="completed-work-heading"
              className="font-display mt-3 text-[clamp(1.75rem,3vw,2.65rem)] font-semibold tracking-[0.03em] text-[#F4F1EA] [text-wrap:balance]"
            >
              Work We Have Already Completed
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8B3A8]">
              Authentic tattoos inked directly on our clients—from full-back realism and spiritual shoulder pieces to deeply personal forearm tributes and script shading.
            </p>
          </div>

          <p className="text-xs tracking-[0.14em] uppercase text-[#EBD17C] shrink-0">
            Unretouched Client Sessions
          </p>
        </div>

        {/* Showcase Grid: Featured Full Back + 4 Completed Client Works */}
        <div
          data-testid="completed-work-grid"
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {COMPLETED_WORK.map((work, index) => {
            const isHeroTile = index === 0;
            const hasFailed = Boolean(failedImages[work.id]);

            return (
              <article
                key={work.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#111214] transition-colors duration-150 hover:border-[#D4AF37]/50 ${
                  isHeroTile
                    ? 'lg:col-span-6 lg:row-span-2'
                    : 'lg:col-span-3'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(work)}
                  aria-label={`Inspect completed tattoo: ${work.title}`}
                  className="relative block w-full flex-1 overflow-hidden bg-[#070708] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#141518] ${
                      isHeroTile
                        ? 'aspect-[4/5] lg:h-full lg:min-h-[540px]'
                        : 'aspect-[4/5]'
                    }`}
                  >
                    {!hasFailed ? (
                      <img
                        src={work.imageSrc}
                        alt={work.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [work.id]: true }))
                        }
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          work.imageClassName ?? 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#18191D] p-6 text-center">
                        <span className="font-display text-base text-[#EBD17C]">
                          {work.title}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#070708]/95 via-[#070708]/25 to-transparent"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 bg-[#070708]/75 text-[#F4F1EA] transition-colors group-hover:border-[#D4AF37] group-hover:text-[#EBD17C]"
                    >
                      <Expand className="h-3.5 w-3.5" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#EBD17C]">
                        {work.styleLabel}
                      </p>
                      <h3
                        className={`font-display mt-1.5 font-semibold tracking-wide text-[#F4F1EA] ${
                          isHeroTile ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                        }`}
                      >
                        {work.title}
                      </h3>
                      {isHeroTile && (
                        <p className="mt-2 max-w-md text-xs leading-relaxed text-[#C7C2B6]">
                          {work.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </button>

                <div className="border-t border-white/10 bg-[#111214] px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onBookSimilarWork(work.id)}
                    className="inline-flex w-full items-center justify-between text-xs font-semibold tracking-[0.12em] uppercase text-[#D4AF37] transition-colors hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <span>Book Similar Piece</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Completed Work Lightbox */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="completed-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#111214] lg:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Close completed tattoo preview"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#070708]/85 text-[#F4F1EA] transition-colors hover:border-[#D4AF37] hover:text-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex items-center justify-center overflow-hidden bg-[#070708] lg:col-span-7">
              <div className="relative aspect-[4/5] max-h-[76vh] w-full overflow-hidden">
                <img
                  src={selectedWork.imageSrc}
                  alt={selectedWork.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full ${
                    selectedWork.imageClassName ?? 'object-contain'
                  }`}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="pr-12 text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                  <span>Completed Client Work</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#DF6B27]">{selectedWork.defaultSize}</span>
                </p>

                <h3
                  id="completed-lightbox-title"
                  className="font-display mt-3 text-2xl font-semibold tracking-wide text-[#F4F1EA]"
                >
                  {selectedWork.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Placement
                    </dt>
                    <dd className="mt-1 font-medium text-[#F4F1EA]">
                      {selectedWork.placement}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#9E9B93]">
                      Session Details
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#C7C2B6]">
                      {selectedWork.notes}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedWork.id;
                    setSelectedWork(null);
                    onBookSimilarWork(targetId);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#D4AF37] px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase text-[#070708] transition-colors hover:bg-[#EBD17C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DF6B27]"
                >
                  Book Similar Piece
                </button>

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
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
