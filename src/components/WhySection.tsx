import { memo } from 'react';
import {
  Dumbbell,
  BadgeCheck,
  ClipboardList,
  LayoutGrid,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { businessConfig } from '../config/business';
import { ResilientImage } from './ResilientImage';

const advantages = [
  {
    icon: Dumbbell,
    title: 'Modern equipment',
    description: 'Competition racks, calibrated plates, and commercial biomechanics machines.',
  },
  {
    icon: BadgeCheck,
    title: 'Certified trainers',
    description: 'Coaches credentialed in strength, conditioning, and injury-smart mechanics.',
  },
  {
    icon: ClipboardList,
    title: 'Personalized fitness support',
    description: 'Baseline assessments and structured workout splits built for your goals.',
  },
  {
    icon: LayoutGrid,
    title: 'Dedicated training zones',
    description: 'Distinct bays for heavy lifting, turf sleds, cardio, and mobility work.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean workout environment',
    description: 'Hourly floor sanitization, fresh air circulation, and spotless locker rooms.',
  },
  {
    icon: Wallet,
    title: 'Flexible membership options',
    description: 'Transparent monthly, quarterly, and annual plans with zero hidden fees.',
  },
];

export const WhySection = memo(function WhySection() {
  return (
    <section
      id="why-iron-district"
      className="cv-auto py-16 md:py-24 bg-[#0F0F0F] border-b border-[#2C2C2C]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 border border-[#2C2C2C] rounded-[2px] overflow-hidden bg-[#151515]">
          <div className="w-full h-64 sm:h-80 lg:h-[520px] overflow-hidden">
            <ResilientImage
              asset={businessConfig.whyFeatureImage}
              alt="Calibrated steel barbells and plates at IRON DISTRICT"
              sizes="(max-width: 1023px) calc(100vw - 40px), 480px"
              fallbackTitle="Built For Serious Work"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-5 py-4 bg-[#151515] border-t border-[#2C2C2C] flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#F5F5F5]">
              Built For Serious Work
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.75px] text-[#C7F542]">
              Dehradun
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              The Standard
            </span>
            <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
              WHY IRON DISTRICT
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#929292] max-w-prose text-pretty">
              No gimmicks, no overcrowded machines, and no guesswork. Every square foot is planned for uninterrupted training.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="bg-[#151515] border border-[#2C2C2C] p-5 rounded-[2px] flex flex-col gap-3"
                >
                  <Icon className="w-6 h-6 text-[#C7F542]" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[22px] leading-[26px] font-bold uppercase text-[#F5F5F5]">
                      {adv.title}
                    </h3>
                    <p className="text-sm leading-[22px] text-[#929292]">
                      {adv.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

export default WhySection;
