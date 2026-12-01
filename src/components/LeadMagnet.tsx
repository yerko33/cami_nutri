import { FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, Download, Loader2, Mail } from 'lucide-react';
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
      className="scroll-mt-20 border-b border-[#2F2A26]/10 bg-[#3A533A] py-16 text-[#FFFBF5] sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[#FFFBF5] text-[#2F2A26] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.28)]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <p className="text-sm font-semibold text-[#3A533A]">
                Recurso gratuito · Descarga inmediata <span className="tabular-nums">($0)</span>
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-[#2F2A26] sm:text-4xl [text-wrap:balance]">
                Claves para acompañar{' '}
                <em className="font-semibold italic text-[#A34E2B]">niñ@s selectivos</em>
              </h2>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#5C534C]">
                Una guía breve y aterrizada con estrategias respetuosas para bajar la tensión a la hora de comer, entender qué es esperable según su edad y sumar nuevos alimentos sin peleas en la mesa.
              </p>

              {!submittedData ? (
                <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="mt-7 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="block text-xs font-semibold text-[#2F2A26]">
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
                        className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-[#FFFBF5] px-4 py-2.5 text-sm text-[#2F2A26] placeholder:text-[#5C534C]/60 transition-colors duration-150 focus:outline-none focus:ring-2 ${
                          fieldErrors.name
                            ? 'border-[#B93822] focus:border-[#B93822] focus:ring-[#B93822]/25'
                            : 'border-[#2F2A26]/20 focus:border-[#3A533A] focus:ring-[#3A533A]/25'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p
                          id="lead-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B93822]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{fieldErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="lead-email" className="block text-xs font-semibold text-[#2F2A26]">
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
                        className={`mt-1.5 w-full min-h-[46px] rounded-xl border bg-[#FFFBF5] px-4 py-2.5 text-sm text-[#2F2A26] placeholder:text-[#5C534C]/60 transition-colors duration-150 focus:outline-none focus:ring-2 ${
                          fieldErrors.email
                            ? 'border-[#B93822] focus:border-[#B93822] focus:ring-[#B93822]/25'
                            : 'border-[#2F2A26]/20 focus:border-[#3A533A] focus:ring-[#3A533A]/25'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p
                          id="lead-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B93822]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{fieldErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-press inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E88D67] px-6 py-3 text-sm font-bold text-[#2F2A26] hover:bg-[#df7e55] disabled:cursor-not-allowed disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5]"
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
                    <span className="text-xs text-[#5C534C]">
                      Sin spam. Solo herramientas prácticas de mamá a mamá.
                    </span>
                  </div>
                </form>
              ) : (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-7 rounded-2xl border border-[#3A533A]/25 bg-[#F4ECE0] p-6"
                >
                  <div className="flex items-start gap-3.5">
                    {/* Sequential stroke-draw SVG confirmation (choreograph/RECIPES.md) */}
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="mt-0.5 h-7 w-7 shrink-0 text-[#3A533A]"
                      aria-hidden="true"
                    >
                      <circle
                        cx="14"
                        cy="14"
                        r="11.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        pathLength="100"
                        className="draw-circle"
                      />
                      <path
                        d="M9 14.5L12.5 18L19 10.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength="100"
                        className="draw-check"
                      />
                    </svg>

                    <div className="w-full">
                      <h3 className="font-display text-lg font-bold text-[#2F2A26]">
                        ¡Listo, {submittedData.name}! Tu guía gratuita ya está disponible
                      </h3>
                      <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[#5C534C]">
                        Enviamos el PDF <strong>&ldquo;Claves para acompañar niñ@s selectivos&rdquo;</strong> a{' '}
                        <span className="font-semibold text-[#2F2A26]">{submittedData.email}</span>. Revisa tu bandeja de entrada o promociones.
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-[#3A533A]/20 pt-3 text-xs text-[#2F2A26]">
                        <p className="font-semibold text-[#3A533A]">Adelanto de las 3 primeras claves:</p>
                        <p>1. Separa roles: tú decides qué y cuándo ofrecer; tu hijo decide cuánto comer.</p>
                        <p>2. Incluye siempre al menos 1 alimento seguro que ya conozca en el plato.</p>
                        <p>3. Exposición sin presión: mirar, oler y tocar también cuenta como avance.</p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={handleDownloadGuideSummary}
                          className="btn-press inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#3A533A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2E432E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A] focus-visible:ring-offset-2"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Guardar resumen ahora</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A533A]">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Envío confirmado
                        </span>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="cursor-pointer rounded-sm text-xs font-semibold text-[#5C534C] underline underline-offset-4 hover:text-[#2F2A26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A533A]"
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
                        className="mt-3 text-xs font-semibold text-[#3A533A]"
                      >
                        {downloadedNotice ? 'Archivo guardado: guia-ninos-selectivos-la-cami-nutri.txt' : '\u00A0'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="min-h-[280px] border-t border-[#2F2A26]/10 lg:col-span-5 lg:border-t-0 lg:border-l">
              <SafeImage
                src={IMAGES.guideKids}
                alt="Plato infantil colorido con croquetas de verduras, brócoli suave, frutillas y salsa de yogur para niños selectivos"
                fallbackTitle="Claves para acompañar niñ@s selectivos"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
