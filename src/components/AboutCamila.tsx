import { useRef } from 'react';
import { Award, Calendar, Check } from 'lucide-react';
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { IMAGES, LINKS } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SafeImage } from './SafeImage';

const CREDENTIALS = [
  'Nutrición materno-infantil clínica',
  'Inicio seguro de Papillas y BLW',
  'Acompañamiento a niños selectivos',
  'Alergias alimentarias y APLV',
];

export function AboutCamila() {
  const manifestoRef = useRef<HTMLParagraphElement>(null);
  const { ref: photoRef, isVisible: isPhotoVisible } = useScrollReveal<HTMLDivElement>();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 90%', 'center 42%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const el = manifestoRef.current;
    if (!el || shouldReduceMotion) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const pct = 22 + clamped * 78;
    el.style.setProperty('--manifesto-progress', `${pct.toFixed(1)}%`);
  });

  return (
    <section id="sobre-camila" className="scroll-mt-24 bg-[#F4F6EE] py-20 sm:py-28">
      <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        {/* Equilia Scroll-Scrubbed Manifesto Statement with Inline Pill Thumbnails */}
        <p
          ref={manifestoRef}
          className="manifesto-fill max-w-[33ch] font-display text-[clamp(1.75rem,0.95rem+2.7vw,3.65rem)] font-medium leading-[1.14] tracking-[-0.03em]"
        >
          La comida en casa no debería ser una batalla{' '}
          <span className="inline-block h-[0.86em] w-[1.75em] overflow-hidden rounded-full align-[-0.1em]">
            <SafeImage
              src={IMAGES.guideKids}
              alt=""
              fallbackTitle=""
              className="h-full w-full object-cover"
            />
          </span>{' '}
          todos los días. Parto por tu rutina real, tu cocina diaria{' '}
          <span className="inline-block h-[0.86em] w-[1.75em] overflow-hidden rounded-full align-[-0.1em]">
            <SafeImage
              src={IMAGES.ebookSpread}
              alt=""
              fallbackTitle=""
              className="h-full w-full object-cover"
            />
          </span>{' '}
          y la etapa que vive tu familia hoy.
        </p>

        {/* Equilia .fk-about-grid (5fr / 6fr) */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 sm:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* Left Layered Portrait Composition */}
          <div className="relative mx-auto w-full max-w-[28rem] pr-4 pb-6 lg:mx-0 lg:max-w-none lg:pr-[6%] lg:pb-0">
            <div
              ref={photoRef}
              data-visible={isPhotoVisible}
              className="group photo-reveal aspect-[4/5] overflow-hidden rounded-[2.75rem] bg-[#E7EDDF] shadow-[0_0.875rem_2.125rem_-0.875rem_rgba(16,54,42,0.28)]"
            >
              <SafeImage
                src={IMAGES.camilaPortrait}
                alt="Retrato de Nta. Camila Garrido en su cocina con delantal verde oliva"
                fallbackTitle="Nta. Camila Garrido · La Cami Nutri"
                className="photo-zoom h-full w-full object-cover object-[50%_20%]"
              />
            </div>

            {/* Overlapping Circular Dish Photo Top-Right */}
            <div className="pointer-events-none absolute -top-[6%] -right-2 aspect-square w-[40%] overflow-hidden rounded-full border-[6px] border-[#F4F6EE] bg-[#FFFFFF] shadow-[0_0.875rem_2.125rem_-0.875rem_rgba(16,54,42,0.28)] sm:-right-[8%] sm:w-[42%] sm:border-[10px]">
              <SafeImage
                src={IMAGES.ebookCover}
                alt=""
                fallbackTitle=""
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping Floating Credential Badge Bottom-Left */}
            <div className="absolute bottom-[4%] -left-2 flex items-center gap-3.5 rounded-[1.375rem] bg-[#FFFFFF] py-3 pr-5 pl-3.5 shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)] sm:bottom-[8%] sm:-left-[6%]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#10362A] text-[#FFB547]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-sm font-bold leading-tight text-[#10362A]">
                  Nta. Camila Garrido
                </strong>
                <span className="block text-xs font-medium text-[#4F695D]">
                  @caminutri_cocina · +12 años
                </span>
              </div>
            </div>
          </div>

          {/* Right Bio Copy, 2x2 Credentials & Actions */}
          <div>
            <h2 className="font-display text-[clamp(2.2rem,1.45rem+2.8vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#10362A]">
              Hola, soy la Cami.
            </h2>

            <div className="mt-6 max-w-[60ch] space-y-4 text-base leading-[1.62] text-[#375549] sm:text-[1.1rem]">
              <p>
                Soy nutricionista materno-infantil chilena con más de <strong className="font-semibold text-[#10362A]">12 años de experiencia</strong> acompañando a mujeres y familias desde el embarazo hasta los 10 años, de forma 100% online.
              </p>
              <p>
                En consulta y en mi comunidad <strong className="font-semibold text-[#10362A]">@caminutri_cocina</strong> comparto lo mismo que aplico en mi propia casa como mamá: ciencia aterrizada a la cocina diaria, ingredientes de feria chilena y cero dietas imposibles ni culpas en la mesa.
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3.5 border-t border-[#10362A]/13 pt-7 sm:grid-cols-2">
              {CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-start gap-2.5 text-[0.9375rem] font-medium leading-[1.4] text-[#10362A]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFEDD4] text-[#10362A]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{cred}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={LINKS.encuadradoProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[3.35rem] items-center justify-center gap-2 rounded-full bg-[#10362A] px-7 py-3 text-base font-semibold text-[#F4F6EE] hover:bg-[#224437] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Agendar consulta online</span>
              </a>

              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="fk-link text-base whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
              >
                Seguir a @caminutri_cocina
              </a>
            </div>
          </div>
        </div>

        {/* Equilia 4-Column .fk-stats Row */}
        <dl className="mt-16 grid grid-cols-2 border-t border-[#10362A]/24 sm:mt-24 lg:grid-cols-4">
          <div className="pt-7 pr-6">
            <dt className="sr-only">Años de experiencia</dt>
            <dd>
              <span className="block font-display text-[clamp(2.35rem,1.75rem+2.2vw,4rem)] font-semibold leading-none tracking-[-0.045em] text-[#10362A] tabular-nums">
                12<sup className="ml-0.5 text-[0.45em] font-medium text-[#4F695D]">+ años</sup>
              </span>
              <span className="mt-3 block max-w-[22ch] text-sm leading-[1.45] text-[#4F695D]">
                en nutrición materno-infantil clínica
              </span>
            </dd>
          </div>

          <div className="border-l border-[#10362A]/13 pt-7 pl-6 pr-6">
            <dt className="sr-only">Calificación en Encuadrado</dt>
            <dd>
              <span className="block font-display text-[clamp(2.35rem,1.75rem+2.2vw,4rem)] font-semibold leading-none tracking-[-0.045em] text-[#10362A] tabular-nums">
                5.0<sup className="ml-0.5 text-[0.45em] font-medium text-[#4F695D]">/5</sup>
              </span>
              <span className="mt-3 block max-w-[22ch] text-sm leading-[1.45] text-[#4F695D]">
                calificación en 21 reseñas verificadas
              </span>
            </dd>
          </div>

          <div className="border-t border-[#10362A]/13 pt-7 pr-6 mt-6 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-6">
            <dt className="sr-only">Modalidad de atención</dt>
            <dd>
              <span className="block font-display text-[clamp(2.35rem,1.75rem+2.2vw,4rem)] font-semibold leading-none tracking-[-0.045em] text-[#10362A] tabular-nums">
                100%
              </span>
              <span className="mt-3 block max-w-[22ch] text-sm leading-[1.45] text-[#4F695D]">
                atención online para todo Chile y el exterior
              </span>
            </dd>
          </div>

          <div className="border-t border-l border-[#10362A]/13 pt-7 pl-6 mt-6 lg:mt-0 lg:border-t-0">
            <dt className="sr-only">Recetas incluidas en el E-Book</dt>
            <dd>
              <span className="block font-display text-[clamp(2.35rem,1.75rem+2.2vw,4rem)] font-semibold leading-none tracking-[-0.045em] text-[#10362A] tabular-nums">
                42
              </span>
              <span className="mt-3 block max-w-[22ch] text-sm leading-[1.45] text-[#4F695D]">
                recetas prácticas en el E-Book Papillas y BLW
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
