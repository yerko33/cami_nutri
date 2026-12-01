import { ArrowUpRight, Instagram } from 'lucide-react';
import { IMAGES, LINKS } from '../data/content';
import { SafeImage } from './SafeImage';

export function AboutCamila() {
  return (
    <section id="sobre-camila" className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#F4ECE0]/70 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative pb-3 pr-3">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[28px] border border-[#2F2A26]/10 bg-[#FFFBF5]"
              />
              <div className="relative aspect-[3/4] max-h-[520px] w-full overflow-hidden rounded-[28px] border border-[#2F2A26]/12 bg-[#FFFBF5]">
                <SafeImage
                  src={IMAGES.camilaPortrait}
                  alt="Retrato de Nta. Camila Garrido en su cocina con delantal verde oliva"
                  fallbackTitle="Nta. Camila Garrido · La Cami Nutri"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#3A533A]">
              Sobre Camila · Nta. Camila Garrido (@caminutri_cocina)
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#2F2A26] sm:text-4xl [text-wrap:balance]">
              Nutricionista materno-infantil y mamá que{' '}
              <em className="font-semibold italic text-[#A34E2B]">cocina todos los días</em> como tú
            </h2>

            <div className="mt-5 max-w-[65ch] space-y-4 text-base leading-relaxed text-[#5C534C]">
              <p>
                Soy Camila Garrido, nutricionista chilena con más de <strong className="font-semibold text-[#2F2A26]">12 años de experiencia</strong> acompañando embarazos, lactancias, inicios de alimentación complementaria, alergias alimentarias y niños selectivos hasta los 10 años.
              </p>
              <p>
                Creo profundamente en una nutrición basada en evidencia científica, pero siempre aterrizada a la cocina real de una casa con niños: poco tiempo, ingredientes accesibles y cero perfección de redes sociales.
              </p>
              <p>
                En mi comunidad <strong className="font-semibold text-[#2F2A26]">@caminutri_cocina</strong> comparto ideas simples de colaciones, recetas sin azúcar añadida y estrategias concretas para que comer en familia vuelva a ser un momento tranquilo.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#2F2A26]/12 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-lg font-bold text-[#2F2A26] tabular-nums">+12 años</p>
                <p className="mt-0.5 text-xs text-[#5C534C]">Trayectoria clínica materno-infantil</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#2F2A26] tabular-nums">5.0 ★</p>
                <p className="mt-0.5 text-xs text-[#5C534C]">Calificación en Encuadrado</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#2F2A26]">De mamá a mamá</p>
                <p className="mt-0.5 text-xs text-[#5C534C]">Sin culpas ni minutas imposibles</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.encuadradoProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#3A533A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E432E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4ECE0]"
              >
                <span>Agendar consulta online</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#2F2A26]/15 bg-[#FFFBF5] px-5 py-2.5 text-sm font-semibold text-[#2F2A26] hover:bg-[#EAE0D0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4ECE0]"
              >
                <Instagram className="h-4 w-4 text-[#A34E2B]" aria-hidden="true" />
                <span>Seguir a @caminutri_cocina</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
