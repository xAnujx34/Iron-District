import { lazy, memo, Suspense, useCallback, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { facilityGallery } from '../data/gallery';
import { ResilientImage } from './ResilientImage';

const GalleryLightbox = lazy(() => import('./GalleryLightbox'));

export const GallerySection = memo(function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + facilityGallery.length) % facilityGallery.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % facilityGallery.length
    );
  }, []);

  return (
    <section id="gallery" className="cv-auto py-16 md:py-24 border-b border-[#2C2C2C]">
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
                asset={item.image}
                alt={item.alt}
                sizes={item.sizes}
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

      {activeIndex !== null && (
        <Suspense fallback={null}>
          <GalleryLightbox
            items={facilityGallery}
            activeIndex={activeIndex}
            onClose={handleClose}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </Suspense>
      )}
    </section>
  );
});

export default GallerySection;
