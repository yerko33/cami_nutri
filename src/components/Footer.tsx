import { ArrowUpRight, Calendar, Instagram } from 'lucide-react';
import { LINKS } from '../data/content';
import { BrandMark } from './Navbar';

export function Footer() {
  return (
    <footer className="bg-[#F4F6EE] pt-16 sm:pt-20">
      <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        {/* Equilia .fk-footer-top 4-column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {/* Brand Column */}
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-[#10362A] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
            >
              <BrandMark />
              <span className="font-display text-2xl font-semibold tracking-[-0.03em] leading-none">
                La Cami Nutri
              </span>
            </a>

            <p className="mt-4 max-w-[34ch] text-sm leading-[1.6] text-[#4F695D]">
              Nta. Camila Garrido · Nutricionista materno-infantil 100% online en Chile. Acompañando familias desde el embarazo hasta los 10 años.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="La Cami Nutri en Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#10362A]/15 bg-[#FFFFFF] text-[#10362A] transition-colors hover:border-[#10362A] hover:bg-[#E7EDDF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={LINKS.encuadradoProfile}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agendar con Nta. Camila Garrido en Encuadrado"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#10362A]/15 bg-[#FFFFFF] text-[#10362A] transition-colors hover:border-[#10362A] hover:bg-[#E7EDDF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h2 className="text-sm font-bold text-[#10362A]">Explorar</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 text-sm text-[#4F695D]">
              <li><a href="#etapas" className="inline-flex min-h-[2.5rem] items-center hover:text-[#10362A]">Etapas</a></li>
              <li><a href="#asesorias" className="inline-flex min-h-[2.5rem] items-center hover:text-[#10362A]">Asesorías</a></li>
              <li><a href="#ebook" className="inline-flex min-h-[2.5rem] items-center hover:text-[#10362A]">E-Book BLW</a></li>
              <li><a href="#testimonios" className="inline-flex min-h-[2.5rem] items-center hover:text-[#10362A]">Testimonios</a></li>
              <li><a href="#sobre-camila" className="inline-flex min-h-[2.5rem] items-center hover:text-[#10362A]">Sobre Camila</a></li>
              <li><a href="#faq" className="inline-flex min-h-[2.5rem] items-center hover:text-[#10362A]">Preguntas</a></li>
            </ul>
          </div>

          {/* Modalidad Column */}
          <div>
            <h2 className="text-sm font-bold text-[#10362A]">Modalidad</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#4F695D]">
              <li>100% Online · Todo Chile</li>
              <li>Embarazo, Lactancia y Puerperio</li>
              <li>Inicio Papillas y BLW (6m+)</li>
              <li>Selectivos y Alergias (hasta 10 años)</li>
            </ul>
          </div>

          {/* Encuadrado & Comunidad Column */}
          <div>
            <h2 className="text-sm font-bold text-[#10362A]">Reserva y Descargas</h2>
            <ul className="mt-4 space-y-1 text-sm text-[#4F695D]">
              <li>
                <a
                  href={LINKS.encuadradoProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.5rem] items-center gap-1.5 font-semibold text-[#10362A] hover:underline"
                >
                  <span>Agendar en Encuadrado</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={LINKS.encuadradoEbook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.5rem] items-center gap-1.5 hover:text-[#10362A] hover:underline"
                >
                  <span>E-Book BLW ($9.990 CLP)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#guia-gratuita"
                  className="inline-flex min-h-[2.5rem] items-center gap-1.5 hover:text-[#10362A] hover:underline"
                >
                  <span>Guía Niñ@s Selectivos ($0)</span>
                </a>
              </li>
              <li>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.5rem] items-center gap-1.5 hover:text-[#10362A] hover:underline"
                >
                  <span>@caminutri_cocina</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Equilia Signature Giant Editorial Footer Wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none font-display text-[clamp(2.75rem,11.8vw,9.25rem)] font-bold leading-[0.82] tracking-[-0.035em] text-[#10362A] whitespace-nowrap sm:mt-14"
        >
          La Cami
          <span className="ml-[0.14em] font-normal tracking-[-0.04em] text-[#7D9085]">
            Nutri
          </span>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-[#10362A]/13 pt-7 pb-8 text-xs text-[#4F695D]">
          <p>© {new Date().getFullYear()} La Cami Nutri · Nta. Camila Garrido. Todos los derechos reservados.</p>
          <a
            href="#inicio"
            className="inline-flex min-h-[2.5rem] items-center font-semibold text-[#10362A] underline-offset-4 hover:underline"
          >
            Volver arriba ↑
          </a>
          <p className="basis-full max-w-[80ch] text-[#4F695D]">
            La información entregada en este sitio es educativa y orientativa. Para un plan clínico personalizado en embarazo, lactancia, alergias o selectividad, agenda tu asesoría nutricional 1 a 1 en Encuadrado.
          </p>
        </div>
      </div>
    </footer>
  );
}
