import { KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookText, Check, ChevronDown, PlayCircle } from 'lucide-react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  EBOOK_BENEFITS,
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
  const [clipInset, setClipInset] = useState<string>('inset(0 50% 50% 0 round 12px)');
  const [showChapters, setShowChapters] = useState(false);

  const previewListRef = useRef<HTMLDivElement>(null);
  const previewTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const momentRef = useRef<HTMLDivElement>(null);
  const step1Ref = useRef<HTMLLIElement>(null);
  const step2Ref = useRef<HTMLLIElement>(null);
  const step3Ref = useRef<HTMLLIElement>(null);

  const shouldReduceMotion = useReducedMotion();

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
    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 12px)`);
  }, [activeIndex]);

  useEffect(() => {
    updatePreviewClip();
    const container = previewListRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => updatePreviewClip());
    observer.observe(container);
    return () => observer.disconnect();
  }, [updatePreviewClip]);

  // Equilia Sticky Stacking Step Scale-Down (1 -> 0.96 as next card stacks above)
  const { scrollYProgress: step1Progress } = useScroll({
    target: step1Ref,
    offset: ['start 140px', 'end 100px'],
  });
  const { scrollYProgress: step2Progress } = useScroll({
    target: step2Ref,
    offset: ['start 160px', 'end 100px'],
  });
  const { scrollYProgress: step3Progress } = useScroll({
    target: step3Ref,
    offset: ['start 180px', 'end 100px'],
  });

  const step1Scale = useTransform(step1Progress, [0, 1], [1, shouldReduceMotion ? 1 : 0.96]);
  const step2Scale = useTransform(step2Progress, [0, 1], [1, shouldReduceMotion ? 1 : 0.96]);
  const step3Scale = useTransform(step3Progress, [0, 1], [1, shouldReduceMotion ? 1 : 0.96]);

  // Equilia .fk-moment Full-Bleed Frame Scrub
  const { scrollYProgress: momentProgress } = useScroll({
    target: momentRef,
    offset: ['start 95%', 'center 55%'],
  });

  useMotionValueEvent(momentProgress, 'change', (latest) => {
    const el = momentRef.current;
    if (!el || shouldReduceMotion) return;
    const clamped = Math.min(1, Math.max(0.15, latest));
    el.style.setProperty('--moment-frame-progress', clamped.toFixed(3));
  });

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
    <>
      {/* Equilia .fk-process Sticky 2-Column Showcase */}
      <section id="ebook" className="scroll-mt-24 bg-[#F4F6EE] py-20 sm:py-28">
        <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,4.8fr)_minmax(0,7.2fr)] lg:gap-16">
            {/* Sticky Left Column: Headline + Interactive E-Book Preview + $9.990 Checkout */}
            <div className="lg:sticky lg:top-24">
              <p className="text-sm font-semibold text-[#945200]">
                E-Book estrella · Más elegido en Chile
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.2rem,1.45rem+2.8vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#10362A] [text-wrap:balance]">
                Papillas y BLW sin estrés
              </h2>
              <p className="mt-3 text-sm font-semibold text-[#10362A]">
                <span className="tabular-nums">8</span> secciones prácticas
                <span className="mx-2 text-[#10362A]/25" aria-hidden="true">·</span>
                <span className="tabular-nums">42</span> recetas reales
                <span className="mx-2 text-[#10362A]/25" aria-hidden="true">·</span>
                Enfoque flexible
              </p>

              {/* Interactive Preview Container */}
              <div className="mt-7 rounded-[2rem] bg-[#E7EDDF] p-5 sm:p-6">
                <div
                  key={selectedPageId}
                  role="tabpanel"
                  id={`ebook-panel-${selectedPageId}`}
                  aria-labelledby={`ebook-tab-${selectedPageId}`}
                  className="animate-panel-enter"
                >
                  {selectedPageId === 'portada' ? (
                    <div className="group relative mx-auto overflow-hidden rounded-[1.375rem] border border-[#10362A]/12 bg-[#FFFFFF] shadow-sm">
                      <div className="relative aspect-[16/11]">
                        <SafeImage
                          src={IMAGES.ebookCover}
                          alt="Portada del E-Book Papillas y BLW sin estrés de La Cami Nutri"
                          fallbackTitle="E-Book Papillas y BLW sin estrés"
                          className="photo-zoom h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#10362A]/92 via-[#10362A]/35 to-[#10362A]/75 p-5 text-[#F4F6EE]">
                          <p className="text-xs font-semibold text-[#FFB547]">
                            Nta. Camila Garrido · @caminutri_cocina
                          </p>
                          <div>
                            <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">
                              Papillas y BLW sin estrés
                            </h3>
                            <p className="mt-1 text-xs text-[#F4F6EE]/90">
                              PDF descargable · 8 secciones · 42 recetas reales
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="group overflow-hidden rounded-[1.375rem] border border-[#10362A]/12 bg-[#FFFFFF] shadow-sm">
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#10362A]/12">
                        <SafeImage
                          src={selectedPageId === 'receta' ? IMAGES.ebookSpread : IMAGES.ebookCover}
                          alt={activePage.title}
                          fallbackTitle={activePage.title}
                          className="photo-zoom h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-4 sm:p-5">
                        <p className="text-xs font-semibold text-[#945200]">{activePage.sectionTag}</p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#10362A]">
                          {activePage.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#375549]">
                          {activePage.subtitle}
                        </p>

                        {selectedPageId === 'cortes' && (
                          <div className="mt-3 space-y-1.5 border-t border-[#10362A]/12 pt-2.5 text-xs text-[#10362A]">
                            <p><strong className="font-semibold">6–8 meses:</strong> Bastones blandos del tamaño de tu dedo índice.</p>
                            <p><strong className="font-semibold">9+ meses:</strong> Trozos pequeños tipo garbanzo para pinza fina.</p>
                          </div>
                        )}

                        {selectedPageId === 'menu' && (
                          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#10362A]/12 pt-2.5 text-xs text-[#10362A]">
                            <div className="rounded-xl bg-[#F4F6EE] p-2">
                              <p className="font-semibold">Lunes · Mixto</p>
                              <p className="mt-0.5 text-[#375549]">Crema de zapallo + palta</p>
                            </div>
                            <div className="rounded-xl bg-[#F4F6EE] p-2">
                              <p className="font-semibold">Martes · BLW</p>
                              <p className="mt-0.5 text-[#375549]">Tortita de lentejas + camote</p>
                            </div>
                          </div>
                        )}

                        {selectedPageId === 'receta' && (
                          <p className="mt-3 border-t border-[#10362A]/12 pt-2.5 text-xs text-[#375549]">
                            <strong className="text-[#10362A]">Ingredientes:</strong> 1 plátano maduro · 1 huevo · 4 cdas avena molida · canela.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* 2x2 Page Selector Tabs */}
                <div ref={previewListRef} className="relative mt-4">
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
                          className="btn-press flex min-h-[42px] w-full min-w-0 cursor-pointer items-center justify-center rounded-xl border border-[#10362A]/15 bg-[#FFFFFF] px-3 py-2 text-center text-xs font-semibold text-[#10362A] hover:bg-[#F4F6EE] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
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
                        className="flex min-h-[42px] w-full min-w-0 items-center justify-center rounded-xl bg-[#10362A] px-3 py-2 text-center text-xs font-semibold text-[#F4F6EE] whitespace-nowrap"
                      >
                        {page.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 border-t border-[#10362A]/12 pt-3">
                  <button
                    type="button"
                    aria-expanded={showChapters}
                    aria-controls="ebook-chapters-list"
                    onClick={() => setShowChapters((prev) => !prev)}
                    className="btn-press flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-xs font-semibold text-[#10362A] hover:bg-[#FFFFFF]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <BookText className="h-4 w-4" aria-hidden="true" />
                      <span>Ver índice de las 8 secciones</span>
                    </span>
                    <ChevronDown
                      style={{ transition: 'transform 200ms var(--ease-out)' }}
                      className={`h-4 w-4 ${showChapters ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <Collapse open={showChapters} id="ebook-chapters-list">
                    <ul className="mt-2 space-y-1.5 rounded-xl bg-[#FFFFFF] p-4 text-xs text-[#10362A] tabular-nums">
                      {EBOOK_CHAPTERS.map((chapter) => (
                        <li key={chapter}>{chapter}</li>
                      ))}
                    </ul>
                  </Collapse>
                </div>
              </div>

              {/* Sticky Offer Bar ($9.990 CLP) */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-[#10362A] p-5 text-[#F4F6EE] shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)]">
                <div>
                  <span className="block text-xs font-medium text-[#B4C0B6]">
                    PDF digital · Descarga inmediata
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F6EE] tabular-nums">
                      $9.990
                    </span>
                    <span className="text-xs font-semibold text-[#B4C0B6]">CLP</span>
                  </div>
                </div>
                <a
                  href={LINKS.encuadradoEbook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex min-h-[3.1rem] items-center justify-center gap-2 rounded-full bg-[#FFB547] px-6 py-2.5 text-sm font-bold text-[#10362A] shadow-[0_10px_24px_-12px_#cd9b45] hover:bg-[#DCA246] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB547] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10362A]"
                >
                  <span>Comprar ahora en Encuadrado</span>
                  <ArrowUpRight className="btn-arrow-up-right h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Equilia 4 Sticky-Stacking .fk-step Cards */}
            <ol className="grid grid-cols-1 gap-8">
              {/* Step 1: Qué vas a lograr */}
              <motion.li
                ref={step1Ref}
                style={{ scale: step1Scale }}
                className="lg:sticky lg:top-[6.875rem] grid grid-cols-1 overflow-hidden rounded-[2rem] bg-[#FFFFFF] shadow-[0_-1px_0_0_rgba(16,54,42,0.13),0_0.875rem_2.125rem_-0.875rem_rgba(16,54,42,0.28)] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              >
                <div className="relative min-h-[220px] bg-[#E7EDDF]">
                  <SafeImage
                    src={IMAGES.ebookCover}
                    alt="E-Book Papillas y BLW sin estrés sobre mesa de cocina"
                    fallbackTitle="Qué vas a lograr con el E-Book"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="flex items-center gap-2.5 text-sm font-semibold text-[#4F695D]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10362A] font-display text-sm font-bold text-[#FFB547]">
                        1
                      </span>
                      <span>Qué vas a lograr</span>
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#10362A]">
                      Empezar con seguridad desde el primer bocado
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {EBOOK_BENEFITS.slice(0, 3).map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#375549]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10362A]" aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 pt-3 text-xs font-semibold text-[#10362A]">
                    <span className="rounded-full bg-[#F4F6EE] px-3 py-1.5">Desde 6 meses</span>
                    <span className="rounded-full bg-[#F4F6EE] px-3 py-1.5">Papillas y BLW</span>
                  </div>
                </div>
              </motion.li>

              {/* Step 2: Enfoque flexible + Organización */}
              <motion.li
                ref={step2Ref}
                style={{ scale: step2Scale }}
                className="lg:sticky lg:top-[8.125rem] grid grid-cols-1 overflow-hidden rounded-[2rem] bg-[#FFFFFF] shadow-[0_-1px_0_0_rgba(16,54,42,0.13),0_0.875rem_2.125rem_-0.875rem_rgba(16,54,42,0.28)] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              >
                <div className="relative min-h-[220px] bg-[#E7EDDF]">
                  <SafeImage
                    src={IMAGES.heroKitchen}
                    alt="Preparación práctica de alimentos para bebé en cocina familiar"
                    fallbackTitle="Organización familiar"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="flex items-center gap-2.5 text-sm font-semibold text-[#4F695D]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10362A] font-display text-sm font-bold text-[#FFB547]">
                        2
                      </span>
                      <span>Organización y tranquilidad</span>
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#10362A]">
                      Cero estrés eligiendo texturas, hierro y alérgenos
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {EBOOK_BENEFITS.slice(3).map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#375549]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10362A]" aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 pt-3 text-xs font-semibold text-[#10362A]">
                    <span className="rounded-full bg-[#F4F6EE] px-3 py-1.5">Cortes seguros</span>
                    <span className="rounded-full bg-[#F4F6EE] px-3 py-1.5">Menú semanal</span>
                  </div>
                </div>
              </motion.li>

              {/* Step 3: 42 Recetas Reales */}
              <motion.li
                ref={step3Ref}
                style={{ scale: step3Scale }}
                className="lg:sticky lg:top-[9.375rem] grid grid-cols-1 overflow-hidden rounded-[2rem] bg-[#FFFFFF] shadow-[0_-1px_0_0_rgba(16,54,42,0.13),0_0.875rem_2.125rem_-0.875rem_rgba(16,54,42,0.28)] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              >
                <div className="relative min-h-[220px] bg-[#E7EDDF]">
                  <SafeImage
                    src={IMAGES.ebookSpread}
                    alt="Páginas interiores con recetas ilustradas de panqueques y preparaciones saludables"
                    fallbackTitle="42 recetas reales"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="flex items-center gap-2.5 text-sm font-semibold text-[#4F695D]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10362A] font-display text-sm font-bold text-[#FFB547]">
                        3
                      </span>
                      <span>42 recetas probadas</span>
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#10362A]">
                      Ingredientes de feria y supermercado chileno
                    </h3>
                    <p className="mt-3 text-sm leading-[1.62] text-[#375549]">
                      Desayunos, almuerzos, snacks y opciones dulces sin azúcar añadida que disfruta tu guagua y también el resto de la familia, sin cocinar doble ni gastar de más.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 pt-3 text-xs font-semibold text-[#10362A]">
                    <span className="rounded-full bg-[#F4F6EE] px-3 py-1.5">42 recetas</span>
                    <span className="rounded-full bg-[#F4F6EE] px-3 py-1.5">Sin azúcar añadida</span>
                  </div>
                </div>
              </motion.li>

              {/* Step 4: Upsell Talleres y Clase de Galletas */}
              <li className="lg:sticky lg:top-[10.625rem] rounded-[2rem] bg-[#10362A] p-7 text-[#F4F6EE] shadow-[0_-1px_0_0_rgba(244,246,238,0.16),0_0.875rem_2.125rem_-0.875rem_rgba(16,54,42,0.38)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="flex items-center gap-2.5 text-sm font-semibold text-[#B4C0B6]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFB547] font-display text-sm font-bold text-[#10362A]">
                      4
                    </span>
                    <span>Compleméntalo con talleres prácticos</span>
                  </p>
                  <span className="text-xs font-bold text-[#FFB547] tabular-nums">
                    $9.990 – $10.990 CLP
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#F4F6EE]">
                  Talleres grabados y clase de galletas saludables
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {UPSELL_WORKSHOPS.map((item) => (
                    <div
                      key={item.title}
                      className="flex flex-col justify-between rounded-[1.375rem] border border-[#F4F6EE]/16 bg-[#174234] p-5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#FFB547]">{item.tag}</p>
                        <h4 className="mt-1 font-display text-base font-semibold text-[#F4F6EE]">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#B4C0B6]">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F4F6EE]/16 pt-3">
                        <span className="font-display text-base font-bold text-[#F4F6EE] tabular-nums">
                          {item.price}
                        </span>
                        <a
                          href={LINKS.encuadradoProfile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-[#FFB547] hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB547]"
                        >
                          <PlayCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Ver en Encuadrado</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Equilia .fk-moment Full-Bleed Expanding Philosophy Curtain */}
      <section aria-label="Filosofía de alimentación familiar" className="bg-[#F4F6EE] pb-6 sm:pb-10">
        <div
          ref={momentRef}
          className="moment-frame relative flex min-h-[28rem] items-end overflow-hidden bg-[#10362A] text-[#F4F6EE] sm:min-h-[36rem]"
        >
          <SafeImage
            src={IMAGES.heroKitchen}
            alt="Cocina cálida familiar preparando comida real para bebés y niños"
            fallbackTitle="Alimentación familiar sin culpas"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10362A]/95 via-[#10362A]/65 to-[#10362A]/20"
          />
          <div className="relative z-10 mx-auto w-full max-w-[82.5rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
            <blockquote className="max-w-[26ch] font-display text-[clamp(1.75rem,1.1rem+2.2vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F4F6EE]">
              &ldquo;Comer no es un examen que apruebas o repruebas. Es la forma en que cuidamos a nuestra familia todos los días.&rdquo;
            </blockquote>
            <p className="mt-5 flex items-center gap-3 text-sm font-semibold text-[#F4F6EE]">
              <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-[#FFB547]" />
              <span>Nta. Camila Garrido</span>
              <span className="font-normal text-[#B4C0B6]">La Cami Nutri · @caminutri_cocina</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
