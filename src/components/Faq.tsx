import { useState } from 'react';
import { FAQS } from '../data';
import { UiIcon } from './UiIcons';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  const half = Math.ceil(FAQS.length / 2);
  const leftFaqs = FAQS.slice(0, half);
  const rightFaqs = FAQS.slice(half);

  const renderFaqCard = (item: { q: string; a: string }, idx: number) => {
    const isOpen = open === idx;
    return (
      <div
        key={item.q}
        data-name={`FAQ / Item ${idx + 1}`}
        className={`surface-tile hover-glow rounded-[20px] transition-colors ${
          isOpen ? 'border-[var(--color-gold-deep)]' : ''
        }`}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${idx}`}
          onClick={() => setOpen(isOpen ? null : idx)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="text-style-faq-question !text-[17px] sm:!text-[19px]">{item.q}</span>
          <UiIcon name={isOpen ? 'minus' : 'plus'} />
        </button>
        {isOpen && (
          <p id={`faq-panel-${idx}`} className="text-style-body px-5 pb-5 !text-[15px] !leading-[25px] sm:px-6 sm:pb-6">
            {item.a}
          </p>
        )}
      </div>
    );
  };

  return (
    <div data-name="FAQ / List" className="mx-auto mt-10 grid max-w-[1200px] gap-3 lg:mt-14 lg:grid-cols-2 lg:items-start lg:gap-5">
      <div className="flex flex-col gap-3">
        {leftFaqs.map((item, i) => renderFaqCard(item, i))}
      </div>
      <div className="flex flex-col gap-3">
        {rightFaqs.map((item, i) => renderFaqCard(item, half + i))}
      </div>
    </div>
  );
}
