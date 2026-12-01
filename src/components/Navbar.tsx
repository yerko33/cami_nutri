import { useEffect, useRef, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { LINKS } from '../data/content';
import { Collapse } from './Collapse';

const NAV_LINKS = [
  { label: 'Etapas', href: '#etapas', sectionId: 'etapas' },
  { label: 'Asesorías', href: '#asesorias', sectionId: 'asesorias' },
  { label: 'E-Book BLW', href: '#ebook', sectionId: 'ebook' },
  { label: 'Guía Gratuita', href: '#guia-gratuita', sectionId: 'guia-gratuita' },
  { label: 'Testimonios', href: '#testimonios', sectionId: 'testimonios' },
];

export function BrandMark() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="h-[2.125rem] w-[2.125rem] shrink-0"
    >
      <circle cx="18" cy="18" r="18" fill="#10362A" />
      <path
        d="M9.5 19.5c0 4.8 3.8 8.5 8.5 8.5s8.5-3.7 8.5-8.5H9.5z"
        fill="#F4F6EE"
      />
      <path
        d="M18 8.5c2.9 0 5.3 2.1 5.6 5-2.9.3-5.3-1.8-5.6-5z"
        fill="#FFB547"
      />
      <path
        d="M18 11c-2.5 0-4.6 1.7-4.9 4.1 2.5.2 4.6-1.5 4.9-4.1z"
        fill="#E7EDDF"
      />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const sectionIds = ['etapas', 'ebook', 'testimonios', 'sobre-camila', 'faq', 'guia-gratuita'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#F4F6EE]/86 shadow-[0_1px_0_rgba(16,54,42,0.13)] backdrop-blur-md">
      <div className="mx-auto flex h-[4.875rem] max-w-[82.5rem] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          className="inline-flex min-h-[2.75rem] items-center gap-2.5 text-[#10362A] whitespace-nowrap shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
        >
          <BrandMark />
          <span className="font-display text-[1.45rem] font-semibold tracking-[-0.03em] leading-none sm:text-[1.6rem]">
            La Cami Nutri
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {NAV_LINKS.map((item) => {
            const isActive =
              activeSection === item.sectionId ||
              (activeSection === 'etapas' && item.sectionId === 'asesorias');
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[2.75rem] items-center rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 hover:bg-[#10362A]/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE] ${
                  isActive ? 'bg-[#10362A]/[0.08] font-semibold text-[#10362A]' : 'text-[#10362A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={LINKS.encuadradoProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press hidden sm:inline-flex min-h-[2.75rem] items-center justify-center gap-2 rounded-full bg-[#10362A] px-5 py-2 text-[0.9375rem] font-semibold text-[#F4F6EE] hover:bg-[#224437] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Agendar en Encuadrado</span>
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#10362A]/20 text-[#10362A] hover:bg-[#E7EDDF] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6EE]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="md:hidden">
        <Collapse open={mobileOpen} id="mobile-nav">
          <div className="border-t border-[#F4F6EE]/15 bg-[#10362A] px-5 py-5 text-[#F4F6EE]">
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center justify-between rounded-xl px-3 font-display text-lg font-medium text-[#F4F6EE] transition-colors hover:bg-[#F4F6EE]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB547]"
                >
                  <span>{item.label}</span>
                  <span className="text-[#FFB547]" aria-hidden="true">→</span>
                </a>
              ))}
              <a
                href={LINKS.encuadradoProfile}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-press mt-3 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFB547] px-5 py-3 text-sm font-bold text-[#10362A] hover:bg-[#DCA246] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB547]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Agendar en Encuadrado</span>
              </a>
            </nav>
          </div>
        </Collapse>
      </div>
    </header>
  );
}
