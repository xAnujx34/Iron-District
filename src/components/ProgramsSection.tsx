import { memo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { trainingPrograms, type TrainingProgram } from '../data/programs';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  onSelectProgram: (program: TrainingProgram) => void;
}

export const ProgramsSection = memo(function ProgramsSection({
  onSelectProgram,
}: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="cv-auto py-16 md:py-24 border-b border-[#2C2C2C] industrial-grid-bg"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10 md:gap-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 border-b border-[#2C2C2C] pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Disciplines
            </span>
            <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
              TRAINING PROGRAMS
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#929292] max-w-md text-pretty">
            Six structured training tracks built around measurable strength, metabolic conditioning, and long-term joint resilience.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {trainingPrograms.map((program) => (
            <article
              key={program.id}
              className="bg-[#151515] border border-[#2C2C2C] rounded-[2px] overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-[#3E3E3E]"
            >
              <div className="h-48 md:h-56 w-full overflow-hidden border-b border-[#2C2C2C]">
                <ResilientImage
                  asset={program.image}
                  alt={program.alt}
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 390px"
                  fallbackTitle={program.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 md:p-6 flex flex-col justify-between gap-5 flex-1">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-[#929292]">
                    <span className="text-[#C7F542] font-semibold">{program.fitnessLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.sessionDuration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.zone}</span>
                  </div>
                  <h3 className="font-headline text-[24px] md:text-[28px] leading-[28px] md:leading-[32px] font-bold uppercase text-[#F5F5F5]">
                    {program.title}
                  </h3>
                  <p className="text-sm leading-[22px] text-[#929292] text-pretty">
                    {program.shortDescription}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] hover:text-[#C7F542] transition-colors duration-150 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C7F542]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
