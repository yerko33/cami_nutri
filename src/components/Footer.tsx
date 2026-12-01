import { ArrowUpRight, Instagram } from 'lucide-react';
import { LINKS } from '../data/content';

export function Footer() {
  return (
    <footer className="bg-[#FFFBF5] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#2F2A26]/10 pb-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a
              href="#inicio"
              className="font-display text-xl font-extrabold text-[#2F2A26] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143] focus-visible:ring-offset-2"
            >
              La Cami Nutri
            </a>
            <p className="mt-2 text-sm leading-relaxed text-[#5C534C]">
              Nta. Camila Garrido · Nutricionista materno-infantil 100% online en Chile. Acompañamiento cercano desde el embarazo hasta los 10 años.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <p className="text-xs font-bold text-[#2F2A26]">Navegación</p>
              <ul className="mt-3 space-y-2 text-sm text-[#5C534C]">
                <li><a href="#etapas" className="rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]">Etapas y Asesorías</a></li>
                <li><a href="#ebook" className="rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]">E-Book Papillas y BLW</a></li>
                <li><a href="#guia-gratuita" className="rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]">Guía Gratuita ($0)</a></li>
                <li><a href="#testimonios" className="rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]">Testimonios</a></li>
                <li><a href="#sobre-camila" className="rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]">Sobre Camila</a></li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold text-[#2F2A26]">Reserva y Comunidad</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#5C534C]">
                <li>
                  <a
                    href={LINKS.encuadradoProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm font-medium text-[#436143] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]"
                  >
                    <span>Agenda y pagos en Encuadrado</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.encuadradoEbook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]"
                  >
                    <span>Comprar E-Book ($9.990 CLP)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm hover:text-[#2F2A26] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]"
                  >
                    <Instagram className="h-4 w-4 text-[#A34E2B]" aria-hidden="true" />
                    <span>@caminutri_cocina</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#5C534C] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} La Cami Nutri · Nta. Camila Garrido. Todos los derechos reservados.</p>
          <p>Atención nutricional 100% online · Chile</p>
        </div>
      </div>
    </footer>
  );
}
