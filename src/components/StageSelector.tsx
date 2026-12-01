import { KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LINKS, STAGES } from '../data/content';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function StageSelector() {
  const [[activeIndex, direction], setActive] = useState<[number, number]>([1, 0]);
  const [clipInset, setClipInset] = useState<string>('inset(0 33.33% 0 33.33% round 12px)');
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeStage = STAGES[activeIndex] ?? STAGES[0];

  const selectStage = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setActive([nextIndex, nextIndex > activeIndex ? 1 : -1]);
  };

  const updateClipPath = useCallback(() => {
    const container = containerRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!container || !activeTab) return;

    const top = activeTab.offsetTop;
    const left = activeTab.offsetLeft;
    const right = Math.max(0, container.clientWidth - (left + activeTab.offsetWidth));
    const bottom = Math.max(0, container.clientHeight - (top + activeTab.offsetHeight));
    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 12px)`);
  }, [activeIndex]);

  useEffect(() => {
    updateClipPath();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => updateClipPath());
    observer.observe(container);
    return () => observer.disconnect();
  }, [updateClipPath]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % STAGES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + STAGES.length) % STAGES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = STAGES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectStage(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const panelVariants = {
    initial: (dir: number) => ({
      opacity: 0,
      x: dir === 0 ? 0 : dir * 16,
      filter: 'blur(2px)',
    }),
    active: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.24, ease: EASE_OUT },
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir === 0 ? 0 : dir * -16,
      filter: 'blur(2px)',
      transition: { duration: 0.16, ease: EASE_OUT },
    }),
  };

  return (
    <section id="etapas" className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#F4ECE0]/70 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#3A533A]">
              Asesorías nutricionales 100% online · $20.000 a $60.000 CLP
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#2F2A26] sm:text-4xl [text-wrap:balance]">
              ¿En qué etapa están hoy?
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#5C534C]">
              Elige el momento que está viviendo tu familia para ver cómo te acompaño y cuál es la asesoría ideal para ti.
            </p>
          </div>
          <p className="text-xs font-medium text-[#5C534C] tabular-nums">
            Etapa 0{activeIndex + 1} de 0{STAGES.length}
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative mt-8 rounded-2xl border border-[#2F2A26]/12 bg-[#FFFBF5] p-2"
        >
          <div
            role="tablist"
            aria-label="Etapas de alimentación materno-infantil"
            className="grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            {STAGES.map((stage, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${stage.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`panel-${stage.id}`}
                  onClick={() => selectStage(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className="btn-press min-h-[52px] cursor-pointer rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#2F2A26] transition-colors duration-150 hover:bg-[#F4ECE0]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
                >
                  <span className="block text-xs font-medium text-[#5C534C] tabular-nums">
                    0{index + 1}. {stage.shortLabel}
                  </span>
                  <span className="mt-0.5 block leading-snug">{stage.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            style={{
              clipPath: clipInset,
              transition: 'clip-path 260ms var(--ease-in-out)',
            }}
            className="pointer-events-none absolute inset-0 grid grid-cols-1 gap-2 p-2 sm:grid-cols-3"
          >
            {STAGES.map((stage, index) => (
              <div
                key={stage.id}
                className="min-h-[52px] rounded-xl bg-[#3A533A] px-4 py-3 text-left text-sm font-semibold text-white"
              >
                <span className="block text-xs font-medium text-white/80 tabular-nums">
                  0{index + 1}. {stage.shortLabel}
                </span>
                <span className="mt-0.5 block leading-snug">{stage.tabLabel}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={activeStage.id}
              custom={direction}
              variants={panelVariants}
              initial="initial"
              animate="active"
              exit="exit"
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              tabIndex={0}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:rounded-2xl"
            >
              <div className="flex flex-col justify-between rounded-[24px] border border-[#2F2A26]/12 bg-[#FFFBF5] p-6 sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#A34E2B]">
                    En qué te ayudo en esta etapa
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.015em] text-[#2F2A26] [text-wrap:balance]">
                    {activeStage.headline}
                  </h3>
                  <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#5C534C]">
                    {activeStage.intro}
                  </p>

                  <ul className="mt-6 divide-y divide-[#2F2A26]/10 border-t border-[#2F2A26]/10">
                    {activeStage.howCamilaHelps.map((point) => (
                      <li key={point} className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-[#2F2A26]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3A533A]/12 text-[#3A533A]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2F2A26]/10 pt-6">
                  <p className="text-xs text-[#5C534C]">
                    Valores entre <span className="font-semibold text-[#2F2A26] tabular-nums">$20.000 y $60.000 CLP</span> según modalidad
                  </p>
                  <a
                    href={LINKS.encuadradoProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#3A533A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E432E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
                  >
                    <span>Agendar en Encuadrado</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div id="asesorias" className="scroll-mt-24 flex flex-col gap-5 lg:col-span-6">
                <article className="hover-surface rounded-[24px] border border-[#2F2A26]/12 bg-[#FFFBF5] p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-[#3A533A]">Servicio recomendado</p>
                    <span className="font-display text-2xl font-bold text-[#2F2A26] tabular-nums">
                      {activeStage.recommendedService.price}
                    </span>
                  </div>

                  <h4 className="mt-2 font-display text-xl font-bold text-[#2F2A26]">
                    {activeStage.recommendedService.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#5C534C]">
                    {activeStage.recommendedService.duration}
                  </p>
                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#5C534C]">
                    {activeStage.recommendedService.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#2F2A26]/10 pt-4 text-sm text-[#2F2A26]">
                    {activeStage.recommendedService.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3A533A]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <a
                      href={LINKS.encuadradoProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#E88D67] px-5 py-2.5 text-sm font-bold text-[#2F2A26] hover:bg-[#df7e55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
                    >
                      <span>Reservar hora para esta asesoría</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>

                <article className="hover-surface rounded-[24px] border border-[#2F2A26]/12 bg-[#FFFBF5] p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[#2F2A26]">
                      {activeStage.secondaryService.title}
                    </h4>
                    <span className="font-display text-lg font-bold text-[#3A533A] tabular-nums">
                      {activeStage.secondaryService.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C534C]">{activeStage.secondaryService.duration}</p>
                  <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#5C534C]">
                    {activeStage.secondaryService.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#2F2A26]/10 pt-4">
                    <span className="text-xs text-[#5C534C]">Pago y agenda directa online</span>
                    <a
                      href={LINKS.encuadradoProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-[#3A533A] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2"
                    >
                      <span>Ver horarios en Encuadrado</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
