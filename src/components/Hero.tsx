import { ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/content';
import { SafeImage } from './SafeImage';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const METRICS = [
  { value: '5.0 ★', label: '21 evaluaciones verificadas en Encuadrado', tabular: true },
  { value: '+12 años', label: 'Experiencia clínica materno-infantil', tabular: true },
  { value: '100% Online', label: 'Atención cercana a todo Chile y el extranjero', tabular: false },
  { value: '42 recetas', label: 'Prácticas en el E-Book Papillas y BLW', tabular: true },
];

export function Hero() {
  return (
    <section id="inicio" className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#FFFBF5]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="text-sm font-semibold text-[#3A533A]"
            >
              <span className="tabular-nums">5.0 ★</span> en Encuadrado
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              <span className="tabular-nums">+12 años</span> de experiencia
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              100% Online
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="mt-4 font-display text-[clamp(2.2rem,4.1vw,3.45rem)] font-bold leading-[1.09] tracking-[-0.025em] text-[#2F2A26] [text-wrap:balance]"
            >
              Acompaño la alimentación de tu familia{' '}
              <em className="font-semibold italic text-[#A34E2B]">sin estrés</em>, desde el embarazo hasta los 10 años
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.07, ease: EASE_OUT }}
              className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#5C534C] sm:text-lg"
            >
              Asesorías nutricionales 1 a 1, talleres y recetarios prácticos pensados de mamá a mamá.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#etapas"
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#3A533A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2E432E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
              >
                <span>Ver mi etapa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#ebook"
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#2F2A26]/15 bg-[#F4ECE0] px-5 py-3 text-center text-sm font-semibold text-[#2F2A26] hover:bg-[#EAE0D0] sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-[#A34E2B]" aria-hidden="true" />
                <span>Conocer el E-Book Papillas y BLW ($9.990)</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.52, delay: 0.09, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[300px] pb-3 pr-3">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[28px] border border-[#2F2A26]/10 bg-[#F4ECE0]"
              />
              <div className="relative h-full overflow-hidden rounded-[28px] border border-[#2F2A26]/12 bg-[#F4ECE0]">
                <SafeImage
                  src={IMAGES.heroKitchen}
                  alt="Nta. Camila Garrido en su cocina preparando alimentos reales y nutritivos para bebés y familias"
                  fallbackTitle="Nta. Camila Garrido · Cocina Real Materno-Infantil"
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#2F2A26]/12 pt-8 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#2F2A26]/10">
          {METRICS.map((metric, idx) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.32,
                delay: 0.14 + [0, 0.05, 0.09, 0.12][idx],
                ease: EASE_OUT,
              }}
              className="sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <p
                className={`font-display text-2xl font-bold text-[#2F2A26] ${
                  metric.tabular ? 'tabular-nums' : ''
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-[#5C534C]">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
