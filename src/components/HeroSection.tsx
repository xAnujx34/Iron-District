import { businessConfig } from '../config/business';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative border-b border-[#2C2C2C] overflow-hidden bg-[#0A0A0A]"
    >
      {/* Mobile stacked hero visual */}
      <div className="md:hidden relative h-72 w-full overflow-hidden border-b border-[#2C2C2C]">
        <ResilientImage
          src={businessConfig.heroImage}
          alt="IRON DISTRICT industrial strength training floor in Dehradun"
          fallbackTitle="IRON DISTRICT FLOOR"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/35 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-4 left-5">
          <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
            {businessConfig.city} · {businessConfig.tagline}
          </span>
        </div>
      </div>

      {/* Desktop background visual with measured scrim */}
      <div className="hidden md:block absolute inset-0">
        <ResilientImage
          src={businessConfig.heroImage}
          alt="IRON DISTRICT industrial strength training floor in Dehradun"
          fallbackTitle="IRON DISTRICT"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/25"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 md:px-10 py-9 md:py-24 md:min-h-[660px] flex items-center">
        <div className="max-w-2xl flex flex-col items-start gap-5 md:gap-6">
          <p className="hidden md:block text-xs font-semibold uppercase tracking-[1.2px] text-[#C7F542] animate-hero-enter">
            {businessConfig.city} · {businessConfig.tagline}
          </p>

          <h1 className="font-headline text-[44px] leading-[46px] md:text-[80px] md:leading-[76px] font-extrabold uppercase tracking-[-0.5px] md:tracking-[-1.5px] text-[#F5F5F5] text-balance animate-hero-enter">
            YOUR ONLY LIMIT IS <span className="text-[#C7F542]">YOU.</span>
          </h1>

          <p className="text-[15px] md:text-base leading-relaxed text-[#F5F5F5]/90 md:text-[#F5F5F5] max-w-prose text-pretty animate-hero-enter-delay-1">
            Train harder. Grow stronger. Become more. A disciplined strength and conditioning space engineered for real progression.
          </p>

          <div className="w-full md:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1 animate-hero-enter-delay-2">
            <a
              href="#membership"
              className="inline-flex items-center justify-center bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74] px-7 py-3.5 md:px-8 md:py-4 rounded-[2px] text-sm font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
            >
              Explore Memberships
            </a>

            <a
              href="#free-trial"
              className="inline-flex items-center justify-center bg-[#0A0A0A]/80 border border-[#F5F5F5] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542] px-7 py-3.5 md:px-8 md:py-4 rounded-[2px] text-sm font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
            >
              Book a Free Trial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
