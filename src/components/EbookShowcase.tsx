import { KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookText, Check, ChevronDown, PlayCircle } from 'lucide-react';
import {
  EBOOK_BENEFITS,
  EBOOK_FAQS,
  EBOOK_PREVIEW_PAGES,
  IMAGES,
  LINKS,
  UPSELL_WORKSHOPS,
} from '../data/content';
import { Collapse } from './Collapse';
import { SafeImage } from './SafeImage';

const EBOOK_CHAPTERS = [
  '01. Señales reales de preparación (6 meses)',
  '02. Papillas, BLW o método mixto sin culpas',
  '03. Cortes seguros, texturas y arcada vs. atoramiento',
  '04. Introducción temprana de alérgenos frecuentes',
  '05. Nutrientes clave: hierro, grasas y vitamina C',
  '06. Organización semanal y menús familiares',
  '07. 42 recetas reales paso a paso (dulces y saladas)',
  '08. Ideas de colaciones, congelado y salidas fuera de casa',
];

export function EbookShowcase() {
  const [selectedPageId, setSelectedPageId] = useState<'portada' | 'cortes' | 'menu' | 'receta'>('portada');
  const [clipInset, setClipInset] = useState<string>('inset(0 75% 0 0 round 8px)');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showChapters, setShowChapters] = useState(false);

  const previewListRef = useRef<HTMLDivElement>(null);
  const previewTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    EBOOK_PREVIEW_PAGES.findIndex((page) => page.id === selectedPageId)
  );
  const activePage = EBOOK_PREVIEW_PAGES[activeIndex] ?? EBOOK_PREVIEW_PAGES[0];

  const updatePreviewClip = useCallback(() => {
    const container = previewListRef.current;
    const activeTab = previewTabRefs.current[activeIndex];
    if (!container || !activeTab) return;

    const top = activeTab.offsetTop;
    const left = activeTab.offsetLeft;
    const right = Math.max(0, container.clientWidth - (left + activeTab.offsetWidth));
    const bottom = Math.max(0, container.clientHeight - (top + activeTab.offsetHeight));
    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 8px)`);
  }, [activeIndex]);

  useEffect(() => {
    updatePreviewClip();
    const container = previewListRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => updatePreviewClip());
    observer.observe(container);
    return () => observer.disconnect();
  }, [updatePreviewClip]);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handlePreviewKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % EBOOK_PREVIEW_PAGES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + EBOOK_PREVIEW_PAGES.length) % EBOOK_PREVIEW_PAGES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = EBOOK_PREVIEW_PAGES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextPage = EBOOK_PREVIEW_PAGES[nextIndex];
      setSelectedPageId(nextPage.id);
      previewTabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="ebook" className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#FFFBF5] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive E-Book Mockup & Internal Page Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#2F2A26]/10 bg-[#F7F1E7] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 pb-4">
                <span className="text-xs font-semibold text-[#436143]">
                  Vista previa del E-Book
                </span>
                <span className="text-xs text-[#5C534C] tabular-nums">PDF · Descarga inmediata</span>
              </div>

              <div
                key={selectedPageId}
                role="tabpanel"
                id={`ebook-panel-${selectedPageId}`}
                aria-labelledby={`ebook-tab-${selectedPageId}`}
                className="animate-panel-enter"
              >
                {selectedPageId === 'portada' ? (
                  <div className="relative mx-auto max-w-[340px] overflow-hidden rounded-xl border border-[#2F2A26]/15 bg-[#FFFBF5] shadow-md">
                    <div className="relative aspect-[3/4]">
                      <SafeImage
                        src={IMAGES.ebookCover}
                        alt="Portada del E-Book Papillas y BLW sin estrés de La Cami Nutri"
                        fallbackTitle="E-Book Papillas y BLW sin estrés"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-[#2F2A26]/85 via-[#2F2A26]/20 to-[#2F2A26]/85 p-6 text-white">
                        <div>
                          <p className="text-xs font-semibold tracking-wide text-[#FFFBF5]/90">
                            Nta. Camila Garrido · @caminutri_cocina
                          </p>
                          <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] [text-wrap:balance]">
                            Papillas y BLW sin estrés
                          </h3>
                        </div>
                        <div className="border-t border-white/25 pt-3 text-xs text-[#FFFBF5]/95">
                          8 secciones prácticas · 42 recetas reales · Enfoque flexible
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mx-auto max-w-[380px] overflow-hidden rounded-xl border border-[#2F2A26]/15 bg-[#FFFBF5] shadow-md">
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#2F2A26]/10">
                      <SafeImage
                        src={selectedPageId === 'receta' ? IMAGES.ebookSpread : IMAGES.ebookCover}
                        alt={activePage.title}
                        fallbackTitle={activePage.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold text-[#A34E2B]">{activePage.sectionTag}</p>
                      <h4 className="mt-1 font-display text-lg font-extrabold text-[#2F2A26]">
                        {activePage.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C534C]">
                        {activePage.subtitle}
                      </p>

                      {selectedPageId === 'cortes' && (
                        <div className="mt-4 space-y-2 border-t border-[#2F2A26]/10 pt-3 text-xs text-[#2F2A26]">
                          <p><span className="font-semibold">6–8 meses:</span> Bastones blandos del tamaño de tu dedo índice (al aplastar entre dos dedos cede fácil).</p>
                          <p><span className="font-semibold">9+ meses:</span> Trozos pequeños tipo garbanzo para fomentar pinza fina y autonomía.</p>
                        </div>
                      )}

                      {selectedPageId === 'menu' && (
                        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#2F2A26]/10 pt-3 text-xs text-[#2F2A26]">
                          <div className="rounded-lg bg-[#F7F1E7] p-2.5">
                            <p className="font-semibold text-[#436143]">Lunes · Mixto</p>
                            <p className="mt-0.5 text-[#5C534C]">Crema de zapallo + palta en tiras con sésamo</p>
                          </div>
                          <div className="rounded-lg bg-[#F7F1E7] p-2.5">
                            <p className="font-semibold text-[#436143]">Martes · BLW</p>
                            <p className="mt-0.5 text-[#5C534C]">Tortita de lentejas + bastones de camote</p>
                          </div>
                        </div>
                      )}

                      {selectedPageId === 'receta' && (
                        <div className="mt-4 space-y-1.5 border-t border-[#2F2A26]/10 pt-3 text-xs text-[#2F2A26]">
                          <p className="font-semibold text-[#436143]">Ingredientes (6 mini panqueques):</p>
                          <p className="text-[#5C534C]">1 plátano maduro · 1 huevo (o 1 cda linaza) · 4 cdas avena molida · pizca de canela.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Synchronized clip-path tab bar for preview pages */}
              <div ref={previewListRef} className="relative mt-5">
                <div
                  className="grid grid-cols-2 gap-2"
                  role="tablist"
                  aria-label="Páginas de muestra del E-Book"
                >
                  {EBOOK_PREVIEW_PAGES.map((page, index) => {
                    const isCurrent = page.id === selectedPageId;
                    return (
                      <button
                        key={page.id}
                        ref={(el) => {
                          previewTabRefs.current[index] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`ebook-tab-${page.id}`}
                        tabIndex={isCurrent ? 0 : -1}
                        aria-selected={isCurrent}
                        aria-controls={`ebook-panel-${page.id}`}
                        onClick={() => setSelectedPageId(page.id)}
                        onKeyDown={(e) => handlePreviewKeyDown(e, index)}
                        className="btn-press flex min-h-[42px] w-full min-w-0 cursor-pointer items-center justify-center rounded-lg border border-[#2F2A26]/15 bg-[#FFFBF5] px-3 py-2 text-center text-xs font-semibold text-[#2F2A26] hover:bg-[#EFE5D5] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F1E7]"
                      >
                        {page.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  aria-hidden="true"
                  style={{
                    clipPath: clipInset,
                    transition: 'clip-path 240ms var(--ease-in-out)',
                  }}
                  className="pointer-events-none absolute inset-0 grid grid-cols-2 gap-2"
                >
                  {EBOOK_PREVIEW_PAGES.map((page) => (
                    <div
                      key={page.id}
                      className="flex min-h-[42px] w-full min-w-0 items-center justify-center rounded-lg bg-[#2F2A26] px-3 py-2 text-center text-xs font-semibold text-[#FFFBF5] whitespace-nowrap"
                    >
                      {page.label}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-[#2F2A26]/10 pt-4">
                <button
                  type="button"
                  aria-expanded={showChapters}
                  aria-controls="ebook-chapters-list"
                  onClick={() => setShowChapters((prev) => !prev)}
                  className="btn-press flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#436143] hover:bg-[#FFFBF5]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <BookText className="h-4 w-4" aria-hidden="true" />
                    <span>Ver índice de las 8 secciones prácticas</span>
                  </span>
                  <ChevronDown
                    style={{ transition: 'transform 200ms var(--ease-out)' }}
                    className={`h-4 w-4 ${showChapters ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <Collapse open={showChapters} id="ebook-chapters-list">
                  <ul className="mt-2 space-y-1.5 rounded-xl bg-[#FFFBF5] p-3.5 text-xs text-[#2F2A26] tabular-nums">
                    {EBOOK_CHAPTERS.map((chapter) => (
                      <li key={chapter}>{chapter}</li>
                    ))}
                  </ul>
                </Collapse>
              </div>
            </div>
          </div>

          {/* Right: Sales Copy, Benefits & Direct Encuadrado Checkout */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#A34E2B]">
              E-Book estrella · Más elegido por familias en Chile
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.02em] text-[#2F2A26] sm:text-4xl [text-wrap:balance]">
              Papillas y BLW sin estrés
            </h2>
            <p className="mt-3 text-sm font-semibold text-[#436143] sm:text-base">
              <span className="tabular-nums">8</span> secciones prácticas
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              <span className="tabular-nums">42</span> recetas reales
              <span className="mx-2 text-[#2F2A26]/30" aria-hidden="true">·</span>
              Enfoque flexible (papillas + BLW)
            </p>

            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#5C534C]">
              Diseñado de mamá a mamá para que no gastes energía buscando consejos contradictorios en internet. Todo lo que necesitas para empezar la alimentación complementaria con tranquilidad, en un solo lugar y con recetas que tu guagua realmente disfruta.
            </p>

            <div className="mt-7">
              <h3 className="font-display text-lg font-bold text-[#2F2A26]">
                Qué vas a lograr con esta guía:
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {EBOOK_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2F2A26]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5A7D5A]/15 text-[#436143]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#2F2A26]/12 bg-[#F7F1E7] p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#5C534C]">
                  Acceso digital de por vida · Descarga inmediata
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold text-[#2F2A26] tabular-nums">
                    $9.990
                  </span>
                  <span className="text-sm font-semibold text-[#5C534C]">CLP</span>
                </div>
              </div>

              <a
                href={LINKS.encuadradoEbook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#436143] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#354E35] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F1E7]"
              >
                <span>Comprar ahora en Encuadrado</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Mini Upsell Section */}
            <div className="mt-8 border-t border-[#2F2A26]/10 pt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#2F2A26]">
                  Compleméntalo con talleres prácticos y clase de galletas
                </h3>
                <span className="text-xs font-semibold text-[#436143] tabular-nums">
                  $9.990 – $10.990 CLP
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {UPSELL_WORKSHOPS.map((item) => (
                  <div
                    key={item.title}
                    className="hover-surface flex flex-col justify-between rounded-xl border border-[#2F2A26]/10 bg-[#FFFBF5] p-4"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#A34E2B]">{item.tag}</p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#2F2A26]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C534C]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#2F2A26]/10 pt-3">
                      <span className="font-display text-base font-extrabold text-[#2F2A26] tabular-nums">
                        {item.price}
                      </span>
                      <a
                        href={LINKS.encuadradoProfile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-[#436143] hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#436143] focus-visible:ring-offset-2"
                      >
                        <PlayCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Ver en Encuadrado</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Measured-height FAQ Accordion (Emil Kowalski RECIPES.md) */}
        <div className="mt-14 border-t border-[#2F2A26]/10 pt-12">
          <div className="max-w-3xl">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.015em] text-[#2F2A26]">
              Preguntas frecuentes sobre el E-Book
            </h3>
            <p className="mt-1.5 text-sm text-[#5C534C]">
              Resuelve tus dudas antes de descargar tu copia en Encuadrado.
            </p>

            <div className="mt-6 divide-y divide-[#2F2A26]/10 rounded-2xl border border-[#2F2A26]/10 bg-[#FFFBF5]">
              {EBOOK_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => handleToggleFaq(index)}
                      className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#2F2A26] transition-colors duration-150 hover:bg-[#F7F1E7]/60 sm:px-6 sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#436143]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        style={{ transition: 'transform 200ms var(--ease-out)' }}
                        className={`h-5 w-5 shrink-0 text-[#5C534C] ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <Collapse
                      open={isOpen}
                      id={`faq-panel-${index}`}
                      role="region"
                      ariaLabelledBy={`faq-button-${index}`}
                    >
                      <div className="max-w-[65ch] px-5 pb-5 text-sm leading-relaxed text-[#5C534C] sm:px-6">
                        {faq.answer}
                      </div>
                    </Collapse>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
