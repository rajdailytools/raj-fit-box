import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/tools';

interface FAQProps {
  items: FaqItem[];
  heading?: string;
}

export function FAQ({ items, heading = 'Frequently Asked Questions' }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-label={heading}>
      <h2 className="text-2xl font-bold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
        {heading}
      </h2>
      <div className="mt-5 divide-y divide-[#E4EDE6] rounded-2xl border border-[#E4EDE6] bg-white dark:divide-[#22352A] dark:border-[#22352A] dark:bg-[#121C16]">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
              >
                <span className="text-[15px] font-semibold text-[#202B25] dark:text-[#ECF5F0]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#16834A] dark:text-[#36B879] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
