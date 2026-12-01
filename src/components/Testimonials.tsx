import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { IMAGES, LINKS, TESTIMONIALS } from '../data/content';
import { SafeImage } from './SafeImage';

const EXTRA_QUOTE = {
  name: 'Sofía Paredes',
  context: 'Mamá de Antonia (5 años) · Las Condes',
  service: 'Asesoría + Material de apoyo',
  quote:
    'La calidez de Camila y lo claro de su material de apoyo hicieron toda la diferencia. Por primera vez tenemos colaciones simples que mi hija sí disfruta.',
};

export function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  const featuredStory = TESTIMONIALS[0];
  const gridQuotes = [...TESTIMONIALS.slice(1), EXTRA_QUOTE];

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonios" className="scroll-mt-24 bg-[#E7EDDF] py-20 sm:py-28">
      <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        {/* Equilia .fk-section-head with 5.0 Giant Score */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,1.45rem+2.8vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#10362A] [text-wrap:balance]">
              Familias en sus propias palabras
            </h2>
          </div>

          <div className="flex items-center gap-4 lg:justify-self-start">
            <span className="font-display text-[clamp(2.75rem,1.8rem+2.4vw,4.25rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-[#10362A] tabular-nums">
              5.0
            </span>
            <div>
              <div className="flex items-center gap-1 text-[#C47600]" aria-label="Calificación 5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-1 text-sm text-[#4F695D] tabular-nums">
                Promedio en 21 evaluaciones verificadas en Encuadrado
              </p>
            </div>
          </div>
        </div>

        {/* Equilia .fk-reviews-grid (5fr / 7fr) */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        >
          {/* Left Dark Featured Story Card (.fk-story) */}
          <article
            className={`group flex flex-col overflow-hidden rounded-[2rem] bg-[#10362A] text-[#F4F6EE] ${
              hasEntered ? 'stagger-item' : ''
            }`}
          >
            <div className="aspect-[16/10.5] w-full overflow-hidden">
              <SafeImage
                src={IMAGES.ebookSpread}
                alt="Recetas prácticas del E-Book Papillas y BLW utilizadas en casa"
                fallbackTitle="Historia destacada"
                className="photo-zoom h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <span className="self-start rounded-full bg-[#FFB547] px-3 py-1 text-xs font-bold text-[#10362A]">
                {featuredStory.service}
              </span>

              <blockquote className="mt-5 font-display text-[clamp(1.2rem,1.1rem+0.45vw,1.5rem)] font-medium leading-[1.3] tracking-[-0.02em] text-[#F4F6EE]">
                &ldquo;{featuredStory.quote}&rdquo;
              </blockquote>

              <p className="mt-5 text-sm font-semibold text-[#F4F6EE]">
                {featuredStory.name}{' '}
                <span className="font-normal text-[#B4C0B6]">
                  · {featuredStory.context}
                </span>
              </p>

              <div className="mt-auto grid grid-cols-3 gap-3 pt-7">
                <div className="border-t border-[#F4F6EE]/16 pt-4">
                  <span className="block font-display text-lg font-semibold text-[#F4F6EE] tabular-nums">
                    5.0 ★
                  </span>
                  <span className="block text-xs text-[#B4C0B6]">en Encuadrado</span>
                </div>
                <div className="border-t border-[#F4F6EE]/16 pt-4">
                  <span className="block font-display text-lg font-semibold text-[#F4F6EE]">
                    100%
                  </span>
                  <span className="block text-xs text-[#B4C0B6]">modalidad online</span>
                </div>
                <div className="border-t border-[#F4F6EE]/16 pt-4">
                  <span className="block font-display text-lg font-semibold text-[#F4F6EE] tabular-nums">
                    42 recetas
                  </span>
                  <span className="block text-xs text-[#B4C0B6]">uso diario</span>
                </div>
              </div>
            </div>
          </article>

          {/* Right 2x2 Quote Cards + Full-width Soft Amber CTA Strip */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {gridQuotes.map((item) => (
              <figure
                key={item.name}
                className={`hover-surface flex flex-col justify-between gap-4 rounded-[1.375rem] bg-[#FFFFFF] p-6 sm:p-7 ${
                  hasEntered ? 'stagger-item' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C47600]" aria-label="5 de 5 estrellas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-4 font-display text-[1.0625rem] font-normal leading-[1.5] text-[#10362A]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-auto flex items-center gap-3 pt-2">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E7EDDF] font-display text-sm font-bold text-[#10362A]"
                  >
                    {item.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <strong className="block truncate text-sm font-semibold text-[#10362A]">
                      {item.name}
                    </strong>
                    <span className="block text-xs text-[#4F695D]">{item.context}</span>
                  </div>
                </figcaption>
              </figure>
            ))}

            {/* Equilia .fk-quotes-cta Banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.375rem] bg-[#FFEDD4] p-6 sm:col-span-2 sm:px-7 sm:py-6">
              <p className="max-w-[28ch] font-display text-[clamp(1.2rem,1.05rem+0.4vw,1.5rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#10362A]">
                Lee las 21 evaluaciones verificadas y agenda tu hora online.
              </p>
              <a
                href={LINKS.encuadradoProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[2.95rem] items-center justify-center gap-2 rounded-full bg-[#10362A] px-5 py-2.5 text-sm font-semibold text-[#F4F6EE] hover:bg-[#224437] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFEDD4]"
              >
                <span>Ver reseñas en Encuadrado</span>
                <ArrowUpRight className="btn-arrow-up-right h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
