import { useEffect, useRef } from 'react';
import { X, Check, Clock, MapPin, Activity } from 'lucide-react';
import { type FitnessGoalOption, type TrainingProgram } from '../data/programs';
import { ResilientImage } from './ResilientImage';

interface ProgramModalProps {
  program: TrainingProgram | null;
  onClose: () => void;
  onBookProgram: (goal: FitnessGoalOption) => void;
}

export function ProgramModal({ program, onClose, onBookProgram }: ProgramModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!program) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A0A0A]/90"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#151515] border border-[#2C2C2C] rounded-[2px] overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 w-full border-b border-[#2C2C2C] shrink-0">
          <ResilientImage
            asset={program.image}
            alt={program.alt}
            sizes="(max-width: 640px) calc(100vw - 32px), 672px"
            fallbackTitle={program.title}
            priority
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-[#0A0A0A]/50"
            aria-hidden="true"
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close program details"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 bg-[#0A0A0A]/90 border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] rounded-[2px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7F542]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#929292]">
              <span className="inline-flex items-center gap-1.5 text-[#C7F542] font-semibold">
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                {program.fitnessLevel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {program.sessionDuration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {program.zone}
              </span>
            </div>

            <h3
              id="program-modal-title"
              className="font-headline text-[32px] leading-[34px] font-bold uppercase text-[#F5F5F5]"
            >
              {program.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#929292]">
              {program.fullDescription}
            </p>
          </div>

          <div className="border-t border-[#2C2C2C] pt-5 flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
              Program Focus & Equipment
            </h4>
            <ul className="flex flex-col gap-2.5">
              {program.focusAreas.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#F5F5F5]/90"
                >
                  <Check
                    className="w-4 h-4 text-[#C7F542] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2 border-t border-[#2C2C2C]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 border border-[#2C2C2C] text-[#F5F5F5] hover:border-[#F5F5F5] rounded-[2px] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBookProgram(program.recommendedGoal)}
              className="px-6 py-3 bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] rounded-[2px] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Book Trial for {program.title}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgramModal;
