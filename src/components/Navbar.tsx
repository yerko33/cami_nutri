import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll } from 'motion/react';
import { LINKS } from '../data/content';
import { Collapse } from './Collapse';

const NAV_LINKS = [
  { label: 'Etapas', href: '#etapas', sectionId: 'etapas' },
  { label: 'Asesorías', href: '#asesorias', sectionId: 'asesorias' },
  { label: 'E-Book BLW', href: '#ebook', sectionId: 'ebook' },
  { label: 'Guía Gratuita', href: '#guia-gratuita', sectionId: 'guia-gratuita' },
  { label: 'Testimonios', href: '#testimonios', sectionId: 'testimonios' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();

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
    const sectionIds = ['etapas', 'ebook', 'guia-gratuita', 'testimonios'];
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
    <header className="sticky top-0 z-40 border-b border-[#2F2A26]/10 bg-[#FFFBF5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight text-[#2F2A26] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
        >
          La Cami Nutri
        </a>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive =
              activeSection === item.sectionId ||
              (activeSection === 'etapas' && item.sectionId === 'asesorias');
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`text-sm font-medium underline-offset-4 transition-colors duration-150 hover:text-[#2F2A26] hover:underline whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5] ${
                  isActive ? 'text-[#2F2A26] underline font-semibold' : 'text-[#5C534C]'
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
            className="btn-press hidden sm:inline-flex items-center justify-center rounded-xl bg-[#3A533A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2E432E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
          >
            Agendar en Encuadrado
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#2F2A26]/15 text-[#2F2A26] hover:bg-[#F4ECE0] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* GPU-only reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="h-[2px] w-full origin-left bg-[#A34E2B]/65"
      />

      <div className="md:hidden">
        <Collapse open={mobileOpen} id="mobile-nav">
          <div className="border-t border-[#2F2A26]/10 bg-[#FFFBF5] px-4 py-4">
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#2F2A26] transition-colors hover:bg-[#F4ECE0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={LINKS.encuadradoProfile}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-press mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#3A533A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2E432E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2"
              >
                Agendar en Encuadrado
              </a>
            </nav>
          </div>
        </Collapse>
      </div>
    </header>
  );
}
