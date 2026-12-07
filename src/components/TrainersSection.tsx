import { memo } from 'react';
import { trainerProfiles } from '../data/trainers';
import { ResilientImage } from './ResilientImage';

export const TrainersSection = memo(function TrainersSection() {
  return (
    <section id="trainers" className="cv-auto py-16 md:py-24 border-b border-[#2C2C2C]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10 md:gap-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 border-b border-[#2C2C2C] pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Coaching Team · Fictional Portfolio Profiles
            </span>
            <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
              MEET THE TRAINERS
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#929292] max-w-md text-pretty">
            Fictional sample trainer profiles demonstrating coaching credentials and specialization layout.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {trainerProfiles.map((trainer) => (
            <article
              key={trainer.id}
              className="bg-[#151515] border border-[#2C2C2C] rounded-[2px] overflow-hidden flex flex-col h-full"
            >
              <div className="h-72 md:h-80 w-full overflow-hidden border-b border-[#2C2C2C]">
                <ResilientImage
                  asset={trainer.image}
                  alt={trainer.alt}
                  sizes="(max-width: 767px) calc(100vw - 40px), 390px"
                  fallbackTitle={trainer.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-[24px] md:text-[28px] leading-[28px] md:leading-[32px] font-bold uppercase text-[#F5F5F5]">
                    {trainer.name}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C7F542] whitespace-nowrap shrink-0">
                    {trainer.experience}
                  </span>
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.75px] text-[#929292]">
                  {trainer.role}
                </p>

                <p className="text-sm leading-[22px] text-[#929292] text-pretty">
                  {trainer.bio}
                </p>

                <div className="pt-3 mt-auto border-t border-[#1E1E1E] text-xs text-[#F5F5F5]/80">
                  {trainer.specializations.join(' · ')}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

export default TrainersSection;
