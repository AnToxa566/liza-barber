'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { RiArrowDownSLine } from 'react-icons/ri';
import { SERVICE_VALUES } from '@/lib/serviceValues';

export function FAQ() {
  const t = useTranslations('faq');
  // t.raw() skips interpolation, so each string goes through t() to fill in prices and durations
  const items = (t.raw('items') as unknown[]).map((_, i) => ({
    q: t(`items.${i}.q`),
    a: t(`items.${i}.a`, SERVICE_VALUES),
  }));
  const [openIndex, setOpenIndex] = useState(0);

  function toggle(i: number) {
    setOpenIndex((prev) => (prev === i ? -1 : i));
  }

  return (
    <section id="faq" className="sec sec--faq">
      <div className="container faq__grid">
        <header className="faq__head">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="h2">{t('title')}</h2>
        </header>

        <div className="faq__list">
          {items.map((item, i) => (
            <div key={i} className={`faq__item${openIndex === i ? ' faq__item--open' : ''}`}>
              <button
                type="button"
                className="faq__q"
                aria-expanded={openIndex === i}
                onClick={() => toggle(i)}
              >
                <span className="faq__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq__q-text">{item.q}</span>
                <span className="faq__chev"><RiArrowDownSLine size={16} /></span>
              </button>
              <div className="faq__a-wrap">
                <p className="faq__a">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
