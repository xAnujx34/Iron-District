import { memo, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqItems } from '../data/faq';

export const FaqSection = memo(function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="cv-auto py-16 md:py-24 bg-[#0F0F0F] border-b border-[#2C2C2C]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[1px] text-[#C7F542]">
            Answers
          </span>
          <h2 className="font-headline text-[34px] leading-[36px] md:text-[56px] md:leading-[56px] font-bold uppercase tracking-[-0.75px] text-[#F5F5F5]">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-sm md:text-base text-[#929292] text-pretty">
            Everything you need to know before your first lift at IRON DISTRICT.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[#2C2C2C] border-y border-[#2C2C2C]">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id} className="py-4 md:py-5">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left text-[#F5F5F5] hover:text-[#C7F542] transition-colors py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7F542]"
                  >
                    <span className="text-base md:text-lg font-semibold">
                      {item.question}
                    </span>
                    <Plus
                      className={`w-5 h-5 text-[#C7F542] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pt-3 pr-8"
                    >
                      <p className="text-sm leading-relaxed text-[#929292]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

export default FaqSection;
