import { KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Check } from 'lucide-react';
import { LINKS, STAGES } from '../data/content';

export function StageSelector() {
  const [activeId, setActiveId] = useState<'embarazo' | 'complementaria' | 'selectivos'>('complementaria');
  const [clipInset, setClipInset] = useState<string>('inset(0 33.33% 0 33.33% round 9999px)');
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    STAGES.findIndex((stage) => stage.id === activeId)
  );
  const activeStage = STAGES[activeIndex] ?? STAGES[0];

  const updateClipPath = useCallback(() => {
    const container = containerRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!container || !activeTab) return;

    const top = activeTab.offsetTop;
    const left = activeTab.offsetLeft;
    const right = Math.max(0, container.clientWidth - (left + activeTab.offsetWidth));
    const bottom = Math.max(0, container.clientHeight - (top + activeTab.offsetHeight));
    setClipInset(`inset(${top}px ${right}px ${bottom}px ${left}px round 9999px)`);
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
      const nextStage = STAGES[nextIndex];
      setActiveId(nextStage.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="etapas"
      className="scroll-mt-24 bg-[#E7EDDF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        {/* Equilia .fk-section-head + full-room .fk-billing capsule */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-[#4F695D]">
              Asesorías nutricionales 100% online · <span className="tabular-nums text-[#10362A]">$20.000 a $60.000 CLP</span>
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,1.45rem+2.8vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#10362A] [text-wrap:balance]">
              ¿En qué etapa están hoy?
            </h2>
          </div>

          <p className="max-w-[46ch] text-[clamp(1.0625rem,1rem+0.25vw,1.2rem)] leading-[1.55] text-[#375549]">
            Precios claros y soluciones pensadas para el momento real que vive tu familia, sin minutas rígidas ni culpas.
          </p>
        </div>

        <div className="mt-8">
          <div
            ref={containerRef}
            className="relative grid w-full grid-cols-1 rounded-[1.5rem] bg-[#FFFFFF] p-1.5 shadow-[0_1px_2px_rgba(16,54,42,0.08),0_4px_14px_-6px_rgba(16,54,42,0.14)] sm:inline-grid sm:w-auto sm:grid-cols-3 sm:rounded-full"
          >
            <div
              role="tablist"
              aria-label="Etapas de alimentación materno-infantil"
              className="contents"
            >
              {STAGES.map((stage, index) => {
                const isSelected = stage.id === activeId;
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
                    onClick={() => setActiveId(stage.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className="relative z-10 min-h-[2.85rem] cursor-pointer rounded-full px-5 py-2 text-center text-sm font-semibold text-[#4F695D] transition-colors duration-200 hover:text-[#10362A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                  >
                    {stage.shortLabel}
                  </button>
                );
              })}
            </div>

            <div
              aria-hidden="true"
              style={{
                clipPath: clipInset,
                transition: 'clip-path 300ms var(--ease-equilia)',
              }}
              className="pointer-events-none absolute inset-0 z-20 grid grid-cols-1 p-1.5 sm:grid-cols-3"
            >
              {STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="flex min-h-[2.85rem] items-center justify-center rounded-full bg-[#10362A] px-5 py-2 text-center text-sm font-semibold text-[#F4F6EE] whitespace-nowrap"
                >
                  {stage.shortLabel}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Equilia .fk-plans 3-Column Contrast Grid */}
        <div
          key={activeStage.id}
          role="tabpanel"
          id={`panel-${activeStage.id}`}
          aria-labelledby={`tab-${activeStage.id}`}
          tabIndex={0}
          className="animate-panel-enter mt-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:rounded-[2rem]"
        >
          {/* Card 1: Stage Overview & How Camila Helps (White Card) */}
          <article className="hover-surface flex flex-col rounded-[2rem] bg-[#FFFFFF] p-7 shadow-[inset_0_0_0_1px_rgba(16,54,42,0.13)] sm:p-8">
            <p className="text-xs font-bold tracking-wide text-[#945200]">
              {activeStage.tabLabel}
            </p>
            <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-[1.18] tracking-[-0.02em] text-[#10362A] [text-wrap:balance]">
              {activeStage.headline}
            </h3>
            <p className="mt-3 text-sm leading-[1.6] text-[#4F695D]">
              {activeStage.intro}
            </p>

            <a
              href={LINKS.encuadradoProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press mt-6 inline-flex min-h-[3.1rem] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#10362A]/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#10362A] hover:border-[#10362A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
            >
              <span>Agendar en Encuadrado</span>
              <ArrowUpRight className="btn-arrow-up-right h-4 w-4" aria-hidden="true" />
            </a>

            <ul className="mt-7 space-y-3 border-t border-[#10362A]/13 pt-6">
              {activeStage.howCamilaHelps.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-[1.48] text-[#10362A]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10362A]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 2: Featured Recommended 1:1 Service (Equilia .fk-plan.is-featured Dark Forest) */}
          <article
            id="asesorias"
            className="hover-surface relative scroll-mt-24 flex flex-col rounded-[2rem] bg-[#10362A] p-7 text-[#F4F6EE] shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)] sm:p-8"
          >
            <span className="self-start rounded-full bg-[#FFB547] px-3 py-1 text-xs font-bold text-[#10362A]">
              Más elegida
            </span>

            <h3 className="mt-4 font-display text-[1.5rem] font-semibold leading-[1.18] tracking-[-0.02em] text-[#F4F6EE]">
              {activeStage.recommendedService.title}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.55] text-[#B4C0B6]">
              {activeStage.recommendedService.description}
            </p>

            <div className="my-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-display text-[clamp(2.35rem,3vw,3.15rem)] font-semibold leading-none tracking-[-0.04em] text-[#F4F6EE] tabular-nums">
                {activeStage.recommendedService.price.replace(' CLP', '')}
              </span>
              <span className="text-sm font-semibold text-[#B4C0B6]">CLP · sesión</span>
              <span className="basis-full text-xs font-semibold text-[#FFB547]">
                {activeStage.recommendedService.duration}
              </span>
            </div>

            <a
              href={LINKS.encuadradoProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-[#FFB547] px-6 py-3 text-sm font-bold text-[#10362A] shadow-[0_10px_24px_-12px_#cd9b45] hover:bg-[#DCA246] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB547] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10362A]"
            >
              <span>Reservar hora en Encuadrado</span>
              <ArrowUpRight className="btn-arrow-up-right h-4 w-4" aria-hidden="true" />
            </a>

            <ul className="mt-7 space-y-3 border-t border-[#F4F6EE]/16 pt-6">
              {activeStage.recommendedService.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.48] text-[#F4F6EE]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB547]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Card 3: Secondary Service / Pack (White Card) */}
          <article className="hover-surface flex flex-col rounded-[2rem] bg-[#FFFFFF] p-7 shadow-[inset_0_0_0_1px_rgba(16,54,42,0.13)] sm:p-8">
            <h3 className="font-display text-[1.45rem] font-semibold leading-[1.18] tracking-[-0.02em] text-[#10362A]">
              {activeStage.secondaryService.title}
            </h3>
            <p className="mt-2.5 text-sm leading-[1.55] text-[#4F695D]">
              {activeStage.secondaryService.description}
            </p>

            <div className="my-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-display text-[clamp(2.2rem,2.8vw,2.95rem)] font-semibold leading-none tracking-[-0.04em] text-[#10362A] tabular-nums">
                {activeStage.secondaryService.price.replace(' CLP', '')}
              </span>
              <span className="text-sm font-semibold text-[#4F695D]">CLP</span>
              <span className="basis-full text-xs font-semibold text-[#4F695D]">
                {activeStage.secondaryService.duration}
              </span>
            </div>

            <a
              href={LINKS.encuadradoProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#10362A]/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#10362A] hover:border-[#10362A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
            >
              <span>Ver horarios en Encuadrado</span>
              <ArrowUpRight className="btn-arrow-up-right h-4 w-4" aria-hidden="true" />
            </a>

            <ul className="mt-7 space-y-3 border-t border-[#10362A]/13 pt-6">
              {activeStage.secondaryService.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.48] text-[#10362A]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10362A]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Equilia .fk-services-cta Warm Amber-Soft Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-[#FFEDD4] px-6 py-7 sm:px-10 sm:py-8">
          <p className="max-w-[36ch] font-display text-[clamp(1.25rem,1.05rem+0.75vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[#10362A]">
            ¿Tienes dudas de qué modalidad elegir? Todos los servicios tienen valores entre $20.000 y $60.000 CLP.
          </p>
          <a
            href={LINKS.encuadradoProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-[#10362A] px-6 py-3 text-sm font-semibold text-[#F4F6EE] hover:bg-[#224437] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFEDD4]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Agendar en Encuadrado</span>
          </a>
        </div>
      </div>
    </section>
  );
}
