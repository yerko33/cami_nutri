import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Instagram } from 'lucide-react';
import { EBOOK_FAQS, LINKS } from '../data/content';
import { Collapse } from './Collapse';

export function EbookFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="scroll-mt-24 bg-[#E7EDDF] py-20 sm:py-28">
      <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,4.5fr)_minmax(0,7.5fr)] lg:gap-16">
          {/* Sticky Left Intro + White Help Card (Equilia .fk-faq-intro) */}
          <div className="grid gap-5 lg:sticky lg:top-28">
            <h2 className="font-display text-[clamp(2.2rem,1.45rem+2.8vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#10362A] [text-wrap:balance]">
              Preguntas frecuentes del E-Book
            </h2>
            <p className="max-w-[38ch] text-base leading-[1.6] text-[#4F695D]">
              Lo que más preguntan las mamás antes de comprar. ¿Tienes otra duda?{' '}
              <a
                href={LINKS.encuadradoEbook}
                target="_blank"
                rel="noopener noreferrer"
                className="fk-link text-base"
              >
                Revisa los detalles en Encuadrado
              </a>
              .
            </p>

            <div className="mt-2 grid gap-3 rounded-[1.375rem] bg-[#FFFFFF] p-6">
              <p className="font-semibold text-[#10362A]">¿Prefieres escribirme directo?</p>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-sm font-semibold text-[#10362A] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
              >
                <Instagram className="h-4 w-4 text-[#4F695D]" aria-hidden="true" />
                <span>@caminutri_cocina en Instagram</span>
              </a>
              <a
                href={LINKS.encuadradoEbook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-sm font-semibold text-[#10362A] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
              >
                <ArrowUpRight className="h-4 w-4 text-[#4F695D]" aria-hidden="true" />
                <span>Comprar E-Book ($9.990 CLP) en Encuadrado</span>
              </a>
            </div>
          </div>

          {/* Right Clean Hairline Accordion List */}
          <div className="border-t border-[#10362A]/18">
            {EBOOK_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="border-b border-[#10362A]/18">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => handleToggleFaq(index)}
                    className="flex min-h-[4.25rem] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-[clamp(1.15rem,1.05rem+0.4vw,1.45rem)] font-medium leading-snug tracking-[-0.02em] text-[#10362A] transition-colors hover:text-[#224437] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      style={{ transition: 'transform 220ms var(--ease-equilia)' }}
                      className={`h-5 w-5 shrink-0 text-[#4F695D] ${
                        isOpen ? 'rotate-180 text-[#10362A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <Collapse
                    open={isOpen}
                    id={`faq-panel-${index}`}
                    role="region"
                    ariaLabelledBy={`faq-button-${index}`}
                  >
                    <div className="max-w-[64ch] pb-6 text-base leading-[1.62] text-[#375549]">
                      {faq.answer}
                    </div>
                  </Collapse>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
