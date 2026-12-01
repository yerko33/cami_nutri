import { useRef } from 'react';
import { ArrowRight, Star, Video } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/content';
import { SafeImage } from './SafeImage';

const FAMILY_INITIALS = [
  { letter: 'V', bg: '#E7EDDF', text: '#10362A' },
  { letter: 'F', bg: '#FFEDD4', text: '#945200' },
  { letter: 'J', bg: '#10362A', text: '#F4F6EE' },
  { letter: 'C', bg: '#FFB547', text: '#10362A' },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const plateRotate = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 145]);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative overflow-clip scroll-mt-24 bg-[#F4F6EE] pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          {/* Left Column: Staggered Editorial Typographic Entry */}
          <div className="flex flex-col justify-center">
            <p className="hero-fade-up hero-delay-meta text-sm font-semibold text-[#375549]">
              <span className="tabular-nums font-bold text-[#10362A]">5.0 ★</span> en Encuadrado
              <span className="mx-2 text-[#10362A]/25" aria-hidden="true">·</span>
              <span className="tabular-nums font-bold text-[#10362A]">+12 años</span> de experiencia
              <span className="mx-2 text-[#10362A]/25" aria-hidden="true">·</span>
              100% Online
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.55rem,1.2rem+3.4vw,4.3rem)] font-semibold leading-[1.01] tracking-[-0.03em] text-[#10362A] [text-wrap:balance]">
              <span className="block overflow-clip pb-[0.06em] -mb-[0.06em]">
                <span className="hero-line-enter hero-line-delay-1">
                  Acompaño la alimentación de tu
                </span>
              </span>
              <span className="block overflow-clip pb-[0.06em] -mb-[0.06em]">
                <span className="hero-line-enter hero-line-delay-2">
                  familia sin estrés, desde el
                </span>
              </span>
              <span className="block overflow-clip pb-[0.06em] -mb-[0.06em]">
                <span className="hero-line-enter hero-line-delay-3">
                  embarazo hasta los 10 años
                </span>
              </span>
            </h1>

            <p className="hero-fade-up hero-delay-lead mt-7 max-w-[39ch] text-[clamp(1.1rem,1rem+0.4vw,1.32rem)] leading-[1.55] text-[#375549]">
              Asesorías nutricionales 1 a 1, talleres y recetarios prácticos pensados de mamá a mamá.
            </p>

            <div className="hero-fade-up hero-delay-actions mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#etapas"
                className="btn-press inline-flex min-h-[3.5rem] items-center justify-center gap-2.5 rounded-full bg-[#FFB547] px-7 py-3 text-base font-semibold text-[#10362A] shadow-[0_10px_24px_-12px_#cd9b45] hover:bg-[#DCA246] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
              >
                <span>Ver mi etapa</span>
                <ArrowRight className="btn-arrow-right h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#ebook"
                className="fk-link text-base sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
              >
                Conocer el E-Book Papillas y BLW ($9.990)
              </a>
            </div>

            {/* Equilia Bottom Proof Bar */}
            <div className="hero-fade-up hero-delay-proof mt-11 flex max-w-[36rem] flex-wrap items-center gap-5 border-t border-[#10362A]/13 pt-7">
              <div className="flex items-center">
                {FAMILY_INITIALS.map((item, idx) => (
                  <span
                    key={item.letter}
                    style={{ backgroundColor: item.bg, color: item.text }}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#F4F6EE] font-display text-sm font-bold ${
                      idx === 0 ? 'ml-0' : '-ml-3'
                    }`}
                    aria-hidden="true"
                  >
                    {item.letter}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#10362A]">
                  <div className="flex items-center gap-0.5 text-[#C47600]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="tabular-nums">5.0 / 5.0 en Encuadrado</span>
                </div>
                <p className="mt-0.5 text-sm text-[#4F695D] tabular-nums">
                  21 evaluaciones verificadas de mamás y familias en Chile
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Equilia Layered Halo, Curtain Portrait, Scroll-Spinning Dish Plate & Frosted Consultation Card */}
          <div className="relative mx-auto w-full max-w-[30rem] pb-8 lg:mx-0 lg:max-w-none lg:pb-0">
            {/* Circular Sage Halo Ring */}
            <div
              aria-hidden="true"
              className="hero-halo-enter fk-hero-halo pointer-events-none absolute top-[52%] left-1/2 -z-10 aspect-square w-[114%] rounded-full bg-[#E7EDDF] sm:w-[122%]"
            />

            {/* Main Portrait with Curtain Reveal */}
            <figure className="group hero-curtain-reveal aspect-[4/5] overflow-hidden rounded-[2.75rem] bg-[#E7EDDF] shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)]">
              <SafeImage
                src={IMAGES.heroKitchen}
                alt="Nta. Camila Garrido en su cocina preparando alimentos reales y nutritivos para bebés y familias"
                fallbackTitle="Nta. Camila Garrido · Cocina Real Materno-Infantil"
                className="photo-zoom h-full w-full object-cover object-[50%_30%]"
              />
            </figure>

            {/* Overlapping Top-Left Circular Food Plate that rotates gently on scroll */}
            <div className="hero-plate-enter pointer-events-none absolute top-[4%] -left-[8%] aspect-square w-[40%] sm:top-[8%] sm:-left-[14%] sm:w-[44%]">
              <motion.div
                style={{ rotate: plateRotate }}
                className="h-full w-full overflow-hidden rounded-full border-[6px] border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)] sm:border-[10px]"
              >
                <SafeImage
                  src={IMAGES.guideKids}
                  alt="Plato infantil colorido y equilibrado para alimentación real en familia"
                  fallbackTitle="Plato saludable familiar"
                  className="h-full w-full scale-[1.04] object-cover"
                />
              </motion.div>
            </div>

            {/* Overlapping Bottom-Right Frosted Consultation Card */}
            <div className="hero-fade-up hero-delay-slot absolute -right-2 -bottom-4 w-[min(19.875rem,86%)] rounded-[1.375rem] bg-[#FFFFFF]/90 p-4 text-[#10362A] shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)] backdrop-blur-lg sm:-right-4 sm:-bottom-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFB547] text-[#10362A]">
                  <Video className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-sm font-bold leading-tight text-[#10362A]">
                    Asesoría Nutricional 1 a 1
                  </span>
                  <span className="block text-xs font-medium text-[#4F695D]">
                    60 min · Online para todo Chile
                  </span>
                </div>
              </div>

              <p className="mt-3.5 text-xs font-semibold text-[#4F695D]">
                Elige tu etapa hoy
              </p>

              <div className="mt-2 grid grid-cols-3 gap-1.5">
                <a
                  href="#etapas"
                  className="flex min-h-[2.75rem] flex-col items-center justify-center rounded-lg bg-[#F4F6EE] px-1.5 py-1.5 text-center text-xs font-semibold text-[#10362A] transition-colors duration-200 hover:bg-[#FFB547] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                >
                  <span>Embarazo</span>
                  <small className="text-[0.68rem] font-medium text-[#4F695D] tabular-nums">$35.000</small>
                </a>
                <a
                  href="#etapas"
                  className="flex min-h-[2.75rem] flex-col items-center justify-center rounded-lg bg-[#F4F6EE] px-1.5 py-1.5 text-center text-xs font-semibold text-[#10362A] transition-colors duration-200 hover:bg-[#FFB547] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                >
                  <span>Papillas/BLW</span>
                  <small className="text-[0.68rem] font-medium text-[#4F695D] tabular-nums">$35.000</small>
                </a>
                <a
                  href="#etapas"
                  className="flex min-h-[2.75rem] flex-col items-center justify-center rounded-lg bg-[#F4F6EE] px-1.5 py-1.5 text-center text-xs font-semibold text-[#10362A] transition-colors duration-200 hover:bg-[#FFB547] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                >
                  <span>Selectivos</span>
                  <small className="text-[0.68rem] font-medium text-[#4F695D] tabular-nums">$38.000</small>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
