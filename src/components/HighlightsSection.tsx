import { memo, useEffect, useRef, useState } from 'react';
import { gymHighlights, type GymHighlight } from '../config/business';

function formatStat(item: GymHighlight, current: number): string {
  const formatted = current.toLocaleString('en-IN');
  return `${formatted}${item.suffix}`;
}

export const HighlightsSection = memo(function HighlightsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [values, setValues] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    gymHighlights.forEach((h) => {
      initial[h.id] = h.targetValue ?? 0;
    });
    return initial;
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setHasAnimated(true);
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();

          const duration = 650;
          const start = performance.now();

          const step = (now: number) => {
            const elapsed = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const next: Record<string, number> = {};
            gymHighlights.forEach((h) => {
              const target = h.targetValue ?? 0;
              next[h.id] = Math.max(1, Math.round(target * eased));
            });
            setValues(next);
            if (elapsed < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              const finalMap: Record<string, number> = {};
              gymHighlights.forEach((h) => {
                finalMap[h.id] = h.targetValue ?? 0;
              });
              setValues(finalMap);
            }
          };

          rafId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      aria-label="Facility Highlights"
      className="bg-[#151515] border-b border-[#2C2C2C]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-6 md:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#2C2C2C]">
          {gymHighlights.map((item, idx) => (
            <div
              key={item.id}
              className={`bg-[#0A0A0A] lg:bg-transparent border border-[#2C2C2C] lg:border-0 p-4 lg:p-0 rounded-[2px] lg:rounded-none flex flex-col gap-1 ${
                idx === 0
                  ? 'lg:pr-6'
                  : idx === gymHighlights.length - 1
                  ? 'lg:pl-6'
                  : 'lg:px-6'
              }`}
            >
              <span
                className={`font-headline text-[26px] leading-[30px] md:text-[40px] md:leading-[42px] font-bold tracking-[-0.5px] tabular-nums ${
                  item.accent ? 'text-[#C7F542]' : 'text-[#F5F5F5]'
                }`}
              >
                {formatStat(item, values[item.id] ?? item.targetValue ?? 0)}
              </span>
              <span
                className={`text-xs font-semibold uppercase tracking-[0.75px] ${
                  item.accent ? 'text-[#F5F5F5]' : 'text-[#929292]'
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs font-medium text-[#929292] mt-4 pt-4 border-t border-[#1E1E1E]">
          Illustrative business specifications for portfolio demonstration.
        </p>
      </div>
    </section>
  );
});
