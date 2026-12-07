import { memo } from 'react';
import { Check } from 'lucide-react';
import { membershipPlans, type MembershipPlan } from '../data/memberships';

interface MembershipSectionProps {
  selectedPlanId: MembershipPlan['id'] | null;
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const MembershipSection = memo(function MembershipSection({
  selectedPlanId,
  onSelectPlan,
}: MembershipSectionProps) {
  return (
    <section
      id="membership"
      className="cv-auto py-16 md:py-24 bg-[#0F0F0F] border-b border-[#2C2C2C]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10 md:gap-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 border-b border-[#2C2C2C] pb-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
              Transparent Pricing
            </span>
            <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
              MEMBERSHIP PLANS
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#929292] max-w-md text-pretty">
            Straightforward memberships with full floor access. Choose the commitment block that fits your training horizon.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {membershipPlans.map((plan) => {
            const isRecommended = Boolean(plan.recommended);
            const isSelected = selectedPlanId === plan.id;

            return (
              <article
                key={plan.id}
                className={`bg-[#151515] rounded-[2px] p-6 md:p-8 flex flex-col justify-between gap-8 h-full transition-colors duration-150 ${
                  isRecommended
                    ? 'border-2 border-[#C7F542] order-first lg:order-none'
                    : isSelected
                    ? 'border-2 border-[#F5F5F5]'
                    : 'border border-[#2C2C2C]'
                }`}
              >
                <div className="flex flex-col gap-6">
                  <header className="flex items-start justify-between gap-4 border-b border-[#2C2C2C] pb-4">
                    <div>
                      <h3 className="font-headline text-[26px] md:text-[28px] leading-[30px] font-bold uppercase text-[#F5F5F5]">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-[#929292] mt-0.5">{plan.subtitle}</p>
                    </div>

                    {isRecommended && (
                      <span className="bg-[#C7F542] text-[#0A0A0A] px-2.5 py-1 rounded-[2px] text-xs font-semibold uppercase tracking-wider shrink-0">
                        Recommended
                      </span>
                    )}
                  </header>

                  <div className="flex items-baseline gap-2">
                    <span
                      className={`font-headline text-[44px] md:text-[56px] leading-none font-bold tabular-nums ${
                        isRecommended ? 'text-[#C7F542]' : 'text-[#F5F5F5]'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-sm text-[#929292]">{plan.billingCycle}</span>
                  </div>

                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[#F5F5F5]"
                      >
                        <Check
                          className="w-4 h-4 text-[#C7F542] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full inline-flex items-center justify-center py-3.5 px-6 rounded-[2px] text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542] ${
                      isRecommended
                        ? 'bg-[#C7F542] text-[#0A0A0A] hover:bg-[#DAFF74]'
                        : isSelected
                        ? 'bg-[#F5F5F5] text-[#0A0A0A] hover:bg-[#C7F542]'
                        : 'bg-transparent border border-[#F5F5F5] text-[#F5F5F5] hover:border-[#C7F542] hover:text-[#C7F542]'
                    }`}
                  >
                    {isSelected ? `Selected: ${plan.name}` : plan.ctaLabel}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default MembershipSection;
