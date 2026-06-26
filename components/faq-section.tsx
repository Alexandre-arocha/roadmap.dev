'use client';

import { useState } from 'react';
import type { PerguntaFrequente } from '@/content/types';

interface Props {
  faq: PerguntaFrequente[];
}

export function FaqSection({ faq }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="mb-4 text-xl font-semibold">
        Perguntas frequentes
      </h2>
      <div className="divide-y rounded-xl border">
        {faq.map((item, i) => (
          <div key={i}>
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium hover:bg-accent/50 transition-colors"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span>{item.pergunta}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`shrink-0 text-muted-foreground transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {open === i && (
              <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                {item.resposta}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
