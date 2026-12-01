import { FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, BookOpen, CheckCircle2, Download, HeartHandshake, Loader2, Mail, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/content';
import { SafeImage } from './SafeImage';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LeadMagnet() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ name: string; email: string } | null>(null);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const validateName = (value: string) => {
    if (value.trim().length < 2) {
      return 'Ingresa tu nombre (al menos 2 letras).';
    }
    return undefined;
  };

  const validateEmail = (value: string) => {
    if (!EMAIL_REGEX.test(value.trim())) {
      return 'Ingresa un correo válido (ej. carolina@correo.cl).';
    }
    return undefined;
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (fieldErrors.name && !validateName(value)) {
      setFieldErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (fieldErrors.email && !validateEmail(value)) {
      setFieldErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nameError = validateName(name);
    const emailError = validateEmail(email);

    if (nameError || emailError) {
      setFieldErrors({ name: nameError, email: emailError });
      if (nameError) {
        nameInputRef.current?.focus();
      } else if (emailError) {
        emailInputRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ name: name.trim(), email: email.trim() });
    }, 300);
  };

  const handleDownloadGuideSummary = () => {
    const content = [
      'CLAVES PARA ACOMPAÑAR NIÑ@S SELECTIVOS — Nta. Camila Garrido (La Cami Nutri)',
      'Instagram: @caminutri_cocina | Agenda online: https://encuadrado.com/p/nta-camila-garrido',
      '',
      '1. DIVISIÓN DE ROLES EN LA MESA',
      '   Tú decides qué alimentos ofrecer, cuándo y dónde se come.',
      '   Tu hijo o hija decide si come y cuánto come, sin presiones ni premios.',
      '',
      '2. INCLUYE SIEMPRE UN ALIMENTO SEGURO',
      '   En cada plato combina 1 o 2 alimentos que ya acepta con 1 alimento nuevo o desafiante en porción pequeña.',
      '',
      '3. EXPOSICIÓN RESPETUOSA Y GRADUAL',
      '   Mirar, oler, tocar o chupar un alimento nuevo ya es un avance real en el proceso sensorial.',
      '',
      '4. BAJA EL ESTRÉS VISUAL',
      '   Sirve porciones pequeñas para no abrumar y evita distracciones de pantallas en la mesa.',
      '',
      '¿Necesitas acompañamiento personalizado para selectividad o alergias?',
      'Agenda tu asesoría 1 a 1 en https://encuadrado.com/p/nta-camila-garrido',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'guia-ninos-selectivos-la-cami-nutri.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloadedNotice(true);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setDownloadedNotice(false);
    }, 3500);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setDownloadedNotice(false);
    setName('');
    setEmail('');
    setFieldErrors({});
  };

  return (
    <section
      id="guia-gratuita"
      className="relative overflow-clip scroll-mt-24 bg-[#10362A] py-20 text-[#F4F6EE] sm:py-28"
    >
      {/* Equilia .fk-contact-ring Concentric Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="fk-contact-ring pointer-events-none absolute -top-[28%] -right-[22%] aspect-square w-[72vw] max-w-[68.75rem] rounded-full"
      />

      <div className="relative z-10 mx-auto max-w-[82.5rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* Left Column: Equilia .fk-contact-intro */}
          <div>
            <p className="text-sm font-semibold text-[#FFB547]">
              Recurso gratuito · Descarga inmediata <span className="tabular-nums">($0)</span>
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,1.45rem+2.8vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F4F6EE] [text-wrap:balance]">
              Claves para acompañar niñ@s selectivos
            </h2>
            <p className="mt-5 max-w-[40ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.58] text-[#B4C0B6]">
              Una guía breve y práctica para bajar la tensión a la hora de comer y sumar nuevos alimentos sin peleas en la mesa.
            </p>

            {/* Equilia .fk-contact-person Pill Chip */}
            <div className="mt-8 flex max-w-[34rem] items-center gap-4 rounded-[1.375rem] bg-[#F4F6EE]/[0.08] py-3.5 pr-5 pl-3.5 text-sm leading-[1.45] text-[#B4C0B6]">
              <div className="h-[3.25rem] w-[3.25rem] shrink-0 overflow-hidden rounded-full shadow-[0_0_0_3px_#FFB547]">
                <SafeImage
                  src={IMAGES.camilaPortrait}
                  alt="Nta. Camila Garrido"
                  fallbackTitle="Camila Garrido"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p>
                <strong className="block font-semibold text-[#F4F6EE]">
                  Creada por Nta. Camila Garrido (@caminutri_cocina).
                </strong>
                Estrategias reales que sí funcionan en casas con niños.
              </p>
            </div>

            {/* Equilia .fk-contact-list */}
            <ul className="mt-9 space-y-5 border-t border-[#F4F6EE]/16 pt-8">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F6EE]/10 text-[#FFB547]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <strong className="block text-sm font-semibold text-[#F4F6EE]">
                    División de roles en la mesa
                  </strong>
                  <span className="text-sm text-[#B4C0B6]">
                    Sin presiones, chantajes ni pantallas para comer.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F6EE]/10 text-[#FFB547]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <strong className="block text-sm font-semibold text-[#F4F6EE]">
                    Alimento seguro en cada plato
                  </strong>
                  <span className="text-sm text-[#B4C0B6]">
                    Cómo presentar nuevos alimentos de forma amigable.
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F6EE]/10 text-[#FFB547]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <strong className="block text-sm font-semibold text-[#F4F6EE]">
                    Acceso gratuito ($0 CLP)
                  </strong>
                  <span className="text-sm text-[#B4C0B6]">
                    Confirmación inmediata y descarga directa del resumen.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Equilia White .fk-form-card */}
          <div className="rounded-[2rem] bg-[#FFFFFF] p-7 text-[#375549] shadow-[0_2.25rem_4.375rem_-1.75rem_rgba(16,54,42,0.42)] sm:p-11">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-[clamp(1.4rem,1.15rem+0.8vw,1.9rem)] font-semibold tracking-[-0.02em] text-[#10362A]">
                  Descarga tu guía gratuita ($0)
                </h3>
                <p className="mt-1.5 text-sm text-[#4F695D]">
                  Completa estos dos datos y te la enviamos al instante.
                </p>
              </div>
              <div className="hidden h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#10362A]/12 sm:block">
                <SafeImage
                  src={IMAGES.guideKids}
                  alt="Plato colorido para niños selectivos"
                  fallbackTitle="Guía $0"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {!submittedData ? (
              <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-name" className="block text-sm font-semibold text-[#10362A]">
                      Tu nombre
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lead-name"
                      name="name"
                      type="text"
                      autoComplete="given-name"
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'lead-name-error' : undefined}
                      placeholder="Ej. Carolina"
                      value={name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      onBlur={() => {
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({ ...prev, name: validateName(name) }));
                        }
                      }}
                      className={`mt-1.5 w-full min-h-[3.25rem] rounded-[0.875rem] border bg-[#F4F6EE] px-4 py-3 text-base text-[#10362A] placeholder:text-[#4F695D] transition-colors duration-150 focus:outline-none focus:ring-2 ${
                        fieldErrors.name
                          ? 'border-[#945200] focus:border-[#945200] focus:ring-[#FFB547]'
                          : 'border-[#10362A]/15 focus:border-[#10362A] focus:ring-[#10362A]/20'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p
                        id="lead-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#945200]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lead-email" className="block text-sm font-semibold text-[#10362A]">
                      Correo electrónico
                    </label>
                    <input
                      ref={emailInputRef}
                      id="lead-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'lead-email-error' : undefined}
                      placeholder="carolina@correo.cl"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      onBlur={() => {
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: validateEmail(email) }));
                        }
                      }}
                      className={`mt-1.5 w-full min-h-[3.25rem] rounded-[0.875rem] border bg-[#F4F6EE] px-4 py-3 text-base text-[#10362A] placeholder:text-[#4F695D] transition-colors duration-150 focus:outline-none focus:ring-2 ${
                        fieldErrors.email
                          ? 'border-[#945200] focus:border-[#945200] focus:ring-[#FFB547]'
                          : 'border-[#10362A]/15 focus:border-[#10362A] focus:ring-[#10362A]/20'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="lead-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#945200]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-press inline-flex min-h-[3.5rem] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFB547] px-7 py-3 text-base font-bold text-[#10362A] shadow-[0_10px_24px_-12px_#cd9b45] hover:bg-[#DCA246] disabled:cursor-not-allowed disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Preparando tu guía...</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Descargar guía gratuita ($0)</span>
                      </>
                    )}
                  </button>
                  <span className="text-xs text-[#4F695D]">
                    Sin spam. Solo herramientas prácticas de mamá a mamá.
                  </span>
                </div>
              </form>
            ) : (
              <div
                role="status"
                aria-live="polite"
                className="animate-panel-enter mt-7 rounded-[1.375rem] border border-[#10362A]/15 bg-[#F4F6EE] p-6"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#10362A] text-[#FFB547]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="w-full">
                    <h4 className="font-display text-xl font-semibold text-[#10362A]">
                      ¡Listo, {submittedData.name}! Tu guía ya está disponible
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#375549]">
                      Enviamos el PDF <strong className="text-[#10362A]">&ldquo;Claves para acompañar niñ@s selectivos&rdquo;</strong> a{' '}
                      <span className="font-semibold text-[#10362A]">{submittedData.email}</span>.
                    </p>

                    <div className="mt-4 space-y-1.5 border-t border-[#10362A]/12 pt-3 text-xs text-[#10362A]">
                      <p className="font-bold text-[#945200]">Adelanto de las 3 primeras claves:</p>
                      <p>1. Separa roles: tú decides qué y cuándo ofrecer; tu hijo decide cuánto comer.</p>
                      <p>2. Incluye siempre al menos 1 alimento seguro que ya conozca en el plato.</p>
                      <p>3. Exposición sin presión: mirar, oler y tocar también cuenta como avance.</p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleDownloadGuideSummary}
                        className="btn-press inline-flex min-h-[2.75rem] cursor-pointer items-center gap-1.5 rounded-full bg-[#FFB547] px-5 py-2 text-xs font-bold text-[#10362A] hover:bg-[#DCA246] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Guardar resumen ahora</span>
                      </button>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10362A]">
                        <Mail className="h-4 w-4 text-[#4F695D]" aria-hidden="true" />
                        Envío confirmado
                      </span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="cursor-pointer rounded-sm text-xs font-semibold text-[#4F695D] underline underline-offset-4 hover:text-[#10362A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10362A]"
                      >
                        Enviar a otro correo
                      </button>
                    </div>

                    <p
                      aria-live="polite"
                      style={{
                        opacity: downloadedNotice ? 1 : 0,
                        transform: downloadedNotice ? 'translateY(0)' : 'translateY(4px)',
                        transition: 'opacity 250ms ease, transform 250ms var(--ease-out)',
                      }}
                      className="mt-3 text-xs font-semibold text-[#10362A]"
                    >
                      {downloadedNotice ? 'Archivo guardado: guia-ninos-selectivos-la-cami-nutri.txt' : '\u00A0'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
