import { useRef } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { LINKS, TESTIMONIALS } from '../data/content';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '-80px' });

  return (
    <section id="testimonios" className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#FFFBF5] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#2F2A26]/12 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#3A533A]">
              <span className="tabular-nums">5.0 ★</span> en Encuadrado
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              <span className="tabular-nums">21</span> evaluaciones verificadas
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#2F2A26] sm:text-4xl [text-wrap:balance]">
              Lo que cuentan las familias que han trabajado conmigo
            </h2>
          </div>

          <a
            href={LINKS.encuadradoProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-[#3A533A] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2"
          >
            <span>Ver reseñas en Encuadrado</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div ref={gridRef} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: 0.34,
                delay: [0, 0.05, 0.09, 0.12][idx] ?? 0.12,
                ease: EASE_OUT,
              }}
              className="hover-surface flex flex-col justify-between rounded-[24px] border border-[#2F2A26]/12 bg-[#F4ECE0]/55 p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[#A34E2B]" aria-label="Calificación 5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#5C534C]">Evaluación verificada</span>
                </div>

                <blockquote className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#2F2A26]">
                  <span aria-hidden="true" className="mr-1 font-display text-2xl leading-none text-[#A34E2B]">&ldquo;</span>
                  {item.quote}
                  <span aria-hidden="true" className="ml-0.5 font-display text-2xl leading-none text-[#A34E2B]">&rdquo;</span>
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#2F2A26]/10 pt-4">
                <p className="font-display text-base font-bold text-[#2F2A26]">{item.name}</p>
                <p className="mt-0.5 text-xs text-[#5C534C]">
                  {item.context}
                  <span className="mx-1.5 text-[#2F2A26]/30" aria-hidden="true">·</span>
                  {item.service}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
