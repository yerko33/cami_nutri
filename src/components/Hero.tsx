import { ArrowRight, BookOpen } from 'lucide-react';
import { IMAGES } from '../data/content';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section id="inicio" className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#FFFBF5]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#436143]">
              <span className="tabular-nums font-semibold">5.0 ★</span> en Encuadrado
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              <span className="tabular-nums">+12 años</span> de experiencia
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              100% Online
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#2F2A26] [text-wrap:balance]">
              Acompaño la alimentación de tu familia sin estrés, desde el embarazo hasta los 10 años
            </h1>

            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#5C534C] sm:text-lg">
              Asesorías nutricionales 1 a 1, talleres y recetarios prácticos pensados de mamá a mamá.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#etapas"
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#436143] px-6 py-3 text-sm font-semibold text-white hover:bg-[#354E35] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
              >
                <span>Ver mi etapa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#ebook"
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#2F2A26]/15 bg-[#F7F1E7] px-5 py-3 text-center text-sm font-semibold text-[#2F2A26] hover:bg-[#EFE5D5] sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
              >
                <BookOpen className="h-4 w-4 shrink-0 text-[#A34E2B]" aria-hidden="true" />
                <span>Conocer el E-Book Papillas y BLW ($9.990)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#2F2A26]/10 bg-[#F7F1E7]">
              <SafeImage
                src={IMAGES.heroKitchen}
                alt="Nta. Camila Garrido en su cocina preparando alimentos reales y nutritivos para bebés y familias"
                fallbackTitle="Nta. Camila Garrido · Cocina Real Materno-Infantil"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#2F2A26]/10 pt-8 sm:grid-cols-4">
          <div className="stagger-item">
            <p className="font-display text-2xl font-extrabold text-[#2F2A26] tabular-nums">5.0 ★</p>
            <p className="mt-1 text-sm text-[#5C534C]">21 evaluaciones verificadas en Encuadrado</p>
          </div>
          <div className="stagger-item">
            <p className="font-display text-2xl font-extrabold text-[#2F2A26] tabular-nums">+12 años</p>
            <p className="mt-1 text-sm text-[#5C534C]">Experiencia clínica materno-infantil</p>
          </div>
          <div className="stagger-item">
            <p className="font-display text-2xl font-extrabold text-[#2F2A26]">100% Online</p>
            <p className="mt-1 text-sm text-[#5C534C]">Atención cercana a todo Chile y el extranjero</p>
          </div>
          <div className="stagger-item">
            <p className="font-display text-2xl font-extrabold text-[#2F2A26] tabular-nums">42 recetas</p>
            <p className="mt-1 text-sm text-[#5C534C]">Prácticas en el E-Book Papillas y BLW</p>
          </div>
        </div>
      </div>
    </section>
  );
}
