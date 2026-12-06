import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { facilityGallery } from '../data/gallery';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % facilityGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + facilityGallery.length) % facilityGallery.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? facilityGallery[activeIndex] : null;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + facilityGallery.length) % facilityGallery.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % facilityGallery.length
    );
  };

  return (
    <section id="gallery" className="py-16 md:py-24 border-b border-[#2C2C2C]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10 md:gap-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 border-b border-[#2C2C2C] pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Inside The Floor
            </span>
            <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
              FACILITY GALLERY
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#929292] max-w-md text-pretty">
            Five purpose-built zones designed to keep your session moving without equipment bottlenecks. Click any photo to expand.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {facilityGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${item.title} in lightbox`}
              className={`${item.desktopSpanClass} ${item.desktopHeightClass} group relative border border-[#2C2C2C] hover:border-[#C7F542] rounded-[2px] overflow-hidden text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]`}
            >
              <ResilientImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />

              <span
                className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#0A0A0A]/80 border border-[#2C2C2C] text-[#F5F5F5] group-hover:border-[#C7F542] group-hover:text-[#C7F542] rounded-[2px] transition-colors"
                aria-hidden="true"
              >
                <Maximize2 className="w-4 h-4" />
              </span>

              <div className="absolute bottom-0 inset-x-0 bg-[#0A0A0A]/90 border-t border-[#2C2C2C] px-4 md:px-5 py-3 flex items-center justify-between gap-3">
                <span className="font-headline text-[20px] md:text-[22px] leading-tight font-bold uppercase text-[#F5F5F5] truncate">
                  {item.title}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C7F542] whitespace-nowrap shrink-0">
                  {item.spec}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0A0A0A]/92 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#151515] border border-[#2C2C2C] rounded-[2px] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2C2C2C] bg-[#0F0F0F]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C7F542] tabular-nums">
                  {activeIndex + 1} / {facilityGallery.length}
                </span>
                <span className="text-xs text-[#929292]" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs uppercase tracking-wider text-[#929292]">
                  {activeItem.spec}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery lightbox"
                autoFocus
                className="inline-flex items-center justify-center w-9 h-9 bg-[#151515] border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0A0A0A] h-[48vh] sm:h-[60vh] flex items-center justify-center">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous gallery image"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#0A0A0A]/85 border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next gallery image"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#0A0A0A]/85 border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 border-t border-[#2C2C2C] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-headline text-[24px] font-bold uppercase text-[#F5F5F5]"
                >
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#929292] mt-1">{activeItem.description}</p>
              </div>
              <span className="text-xs text-[#929292] shrink-0">
                Use Arrow keys or Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
