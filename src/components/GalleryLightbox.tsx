import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type GalleryItem } from '../data/gallery';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const activeItem = items[activeIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev]);

  if (!activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0A0A0A]/94"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#151515] border border-[#2C2C2C] rounded-[2px] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2C2C2C] bg-[#0F0F0F]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C7F542] tabular-nums">
              {activeIndex + 1} / {items.length}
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
            onClick={onClose}
            aria-label="Close gallery lightbox"
            autoFocus
            className="inline-flex items-center justify-center w-9 h-9 bg-[#151515] border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-[#0A0A0A] h-[48vh] sm:h-[60vh] flex items-center justify-center">
          <ResilientImage
            asset={activeItem.image}
            alt={activeItem.alt}
            sizes="(max-width: 896px) calc(100vw - 32px), 896px"
            fallbackTitle={activeItem.title}
            priority
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous gallery image"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#0A0A0A]/85 border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onNext}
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
  );
}

export default GalleryLightbox;
