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
        className={`surface-tile hover-glow relative overflow-hidden rounded-[8px] transition-colors ${
          isOpen ? 'border-[var(--color-gold-deep)]' : ''
        }`}
      >
        {isOpen && (
          <div aria-hidden="true" className="gold-rule absolute top-0 left-0 h-full w-[2px]" />
        )}
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${idx}`}
          onClick={() => setOpen(isOpen ? null : idx)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-5 sm:py-4"
        >
          <span className="text-style-faq-question !text-[15px] !leading-[22px] sm:!text-[17px] sm:!leading-[24px]">
            {item.q}
          </span>
          <span className="shrink-0">
            <UiIcon name={isOpen ? 'minus' : 'plus'} size={18} />
          </span>
        </button>
        {isOpen && (
          <p
            id={`faq-panel-${idx}`}
            className="text-style-body px-4 pb-4 !text-[13.5px] !leading-[22px] sm:px-5 sm:pb-5 sm:!text-[14.5px] sm:!leading-[24px]"
          >
            {item.a}
          </p>
        )}
      </div>
    );
  };

  return (
    <div data-name="FAQ / List" className="mx-auto mt-8 grid max-w-[1200px] gap-2.5 sm:mt-10 lg:mt-12 lg:grid-cols-2 lg:items-start lg:gap-4">
      <div className="flex flex-col gap-3">
        {leftFaqs.map((item, i) => renderFaqCard(item, i))}
      </div>
      <div className="flex flex-col gap-3">
        {rightFaqs.map((item, i) => renderFaqCard(item, half + i))}
      </div>
    </div>
  );
}
