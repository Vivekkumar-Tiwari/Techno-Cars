import { useState } from 'react';
import { FAQS } from '../data';
import { UiIcon } from './UiIcons';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div data-name="FAQ / List" className="mx-auto mt-10 flex max-w-[880px] flex-col gap-3 lg:mt-14">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} data-name={`FAQ / Item ${i + 1}`} className="surface-tile rounded-[20px]">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="text-style-faq-question">{item.q}</span>
              <UiIcon name={isOpen ? 'minus' : 'plus'} />
            </button>
            {isOpen && (
              <p id={`faq-panel-${i}`} className="text-style-body px-5 pb-5 sm:px-6 sm:pb-6">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
