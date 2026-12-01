export const LINKS = {
  encuadradoProfile: 'https://encuadrado.com/p/nta-camila-garrido',
  encuadradoEbook: 'https://encuadrado.com/s/nta-camila-garrido/e-book-papillas-y-blw-sin-estres',
  instagram: 'https://www.instagram.com/caminutri_cocina/',
} as const;

export const IMAGES = {
  heroKitchen: '/src/assets/images/hero_camila_kitchen_1795922542622.jpg',
  ebookCover: '/src/assets/images/ebook_cover_blw_1795922541904.jpg',
  ebookSpread: '/src/assets/images/ebook_spread_recipes_1795922542886.jpg',
  camilaPortrait: '/src/assets/images/camila_portrait_about_1795922543605.jpg',
  guideKids: '/src/assets/images/guide_selective_kids_1795922543894.jpg',
} as const;

export interface StageService {
  title: string;
  price: string;
  duration: string;
  description: string;
  includes: string[];
}

export interface StageData {
  id: 'embarazo' | 'complementaria' | 'selectivos';
  tabLabel: string;
  shortLabel: string;
  headline: string;
  intro: string;
  howCamilaHelps: string[];
  recommendedService: StageService;
  secondaryService: StageService;
}

export const STAGES: StageData[] = [
  {
    id: 'embarazo',
    tabLabel: 'Embarazo, Lactancia y Puerperio',
    shortLabel: 'Embarazo y Lactancia',
    headline: 'Nutrición real para sostener tu energía, tu embarazo y tu lactancia sin dietas rígidas',
    intro:
      'En esta etapa tu cuerpo hace un trabajo enorme y las dudas sobre qué comer, los exámenes o cómo organizar tus comidas en el puerperio pueden abrumar. Trabajamos juntas con pautas prácticas que se adaptan a tu rutina diaria.',
    howCamilaHelps: [
      'Adecuación nutricional trimestre a trimestre (hierro, calcio, omega 3, yodo y ácido fólico con alimentos reales).',
      'Manejo respetuoso de náuseas, acidez, diabetes gestacional o aumento de peso saludable sin culpas.',
      'Planificación de comidas rápidas para el puerperio y lactancia materna, incluyendo alimentación compatible con APLV materna si es necesario.',
    ],
    recommendedService: {
      title: 'Asesoría Nutricional 1 a 1 · Embarazo o Lactancia',
      price: '$35.000 CLP',
      duration: '60 min · Videollamada online',
      description:
        'Evaluación completa de tu alimentación actual, revisión de exámenes y diseño de un plan práctico con ideas de desayunos, almuerzos y colaciones reales.',
      includes: [
        'Minuta flexible y lista de compras pensada para tu casa',
        'Guía de suplementación basada en evidencia',
        'Seguimiento de dudas por WhatsApp durante 15 días',
      ],
    },
    secondaryService: {
      title: 'Pack Acompañamiento Materno (2 sesiones)',
      price: '$60.000 CLP',
      duration: '2 sesiones de 60 min · Online',
      description:
        'Ideal si quieres acompañamiento continuo durante el embarazo o en la transición del postparto y lactancia.',
      includes: [
        'Primera evaluación + control de ajuste a las 4 semanas',
        'Recetario práctico de comidas congelables para el puerperio',
        'Material descargable en PDF personalizado',
      ],
    },
  },
  {
    id: 'complementaria',
    tabLabel: 'Inicio de Alimentación Complementaria (Papillas y BLW)',
    shortLabel: 'Papillas y BLW (6m+)',
    headline: 'Empieza la alimentación de tu guagua con seguridad, calma y cero miedo a que se atore',
    intro:
      'No tienes que elegir entre un bando rígido ni cocinar dos comidas distintas. Te enseño a combinar papillas, texturas machacadas y BLW según el ritmo de tu guagua y la tranquilidad de tu familia.',
    howCamilaHelps: [
      'Evaluamos juntos las señales de preparación de tu guagua alrededor de los 6 meses y elegimos el método más cómodo para ustedes.',
      'Aprendes cortes seguros por edad, diferencia entre arcada y atoramiento, e introducción temprana de alérgenos.',
      'Organizas platos nutritivos (hierro, grasas saludables, energía) con lo mismo que cocinan en casa, sin sal ni azúcar añadida.',
    ],
    recommendedService: {
      title: 'Asesoría Inicio de Alimentación Complementaria (Papillas / BLW)',
      price: '$35.000 CLP',
      duration: '60 min · Videollamada con mamá y papá',
      description:
        'Sesión 1 a 1 donde resolvemos todas tus dudas antes o al comenzar los 6 meses, para que el primer bocado sea un momento feliz y seguro.',
      includes: [
        'Guía visual de cortes seguros y progresión de texturas',
        'Calendario práctico de introducción de alimentos y alérgenos',
        'Ideas de menú semanal real + acompañamiento 15 días',
      ],
    },
    secondaryService: {
      title: 'Control de Seguimiento o Taller Grabado',
      price: 'Desde $20.000 CLP',
      duration: 'Control 30 min · Online',
      description:
        'Perfecto para ajustar texturas entre los 8 y 12 meses, revisar porciones o resolver dudas puntuales si ya compraste el E-Book.',
      includes: [
        'Revisión de avances, apetito y evolución de texturas',
        'Ajuste de comidas al ritmo familiar después del año',
        'Acceso a consulta puntual o pack con talleres desde $20.000 a $60.000 CLP',
      ],
    },
  },
  {
    id: 'selectivos',
    tabLabel: 'Niños Selectivos y Alergias Alimentarias (hasta 10 años)',
    shortLabel: 'Selectivos y Alergias',
    headline: 'Recupera la paz en la mesa y acompaña alergias o selectividad sin peleas ni presiones',
    intro:
      'Si cada almuerzo se siente como una negociación eterna o te preocupa que tu hijo coma pocos alimentos o tenga APLV/alergias múltiples, trabajamos con estrategias respetuosas que sí funcionan en la vida real.',
    howCamilaHelps: [
      'Estrategias sensoriales y conductuales respetuosas para ampliar el repertorio de alimentos sin premios, castigos ni pantallas.',
      'Reemplazos nutricionales seguros en alergias alimentarias (APLV, huevo, frutos secos, alergias múltiples) cuidando su crecimiento.',
      'Menús familiares, colaciones escolares saludables y recetas amigables para que no termines cocinando cuatro platos distintos.',
    ],
    recommendedService: {
      title: 'Asesoría Selectividad Alimentaria o Alergias (1 a 10 años)',
      price: '$38.000 CLP',
      duration: '60 min · Videollamada online',
      description:
        'Analizamos la historia alimentaria de tu hijo o hija, sus texturas preferidas y armamos un plan paso a paso para bajar el estrés en la mesa.',
      includes: [
        'Plan de exposición gradual sin presión adaptado a su edad',
        'Guía de reemplazos nutricionales y colaciones reales',
        'Control de seguimiento o plan continuo según evolución',
      ],
    },
    secondaryService: {
      title: 'Programa Integral Familia Sin Estrés (2 sesiones)',
      price: '$60.000 CLP',
      duration: '2 sesiones + seguimiento · Online',
      description:
        'Acompañamiento cercano para casos de selectividad marcada o alergias múltiples donde necesitamos ajustar avances semana a semana.',
      includes: [
        'Evaluación inicial profunda + sesión de control y ajustes',
        'Recetario adaptado a sus gustos y restricciones',
        'Soporte directo por mensajería entre sesiones',
      ],
    },
  },
];

export interface EbookPreviewPage {
  id: 'portada' | 'cortes' | 'menu' | 'receta';
  label: string;
  sectionTag: string;
  title: string;
  subtitle: string;
}

export const EBOOK_PREVIEW_PAGES: EbookPreviewPage[] = [
  {
    id: 'portada',
    label: 'Portada',
    sectionTag: 'E-Book Digital · PDF Descargable',
    title: 'Papillas y BLW sin estrés',
    subtitle: 'Guía práctica con 8 secciones y 42 recetas reales para acompañar desde los 6 meses.',
  },
  {
    id: 'cortes',
    label: 'Cortes seguros',
    sectionTag: 'Sección 03 · Seguridad en el plato',
    title: 'Cómo ofrecer cada alimento según su edad',
    subtitle: 'Texturas blandas, tamaño dedo índice y señales claras para distinguir arcada de atoramiento.',
  },
  {
    id: 'menu',
    label: 'Menú semanal',
    sectionTag: 'Sección 05 · Organización familiar',
    title: 'Menús mixtos sin cocinar doble',
    subtitle: 'Combinaciones completas con hierro, vitamina C y grasas saludables para toda la semana.',
  },
  {
    id: 'receta',
    label: 'Receta real',
    sectionTag: 'Sección 07 · 42 Recetas probadas',
    title: 'Panqueques suaves de plátano y avena',
    subtitle: 'Sin azúcar añadida, textura tierna para encías y listos en 10 minutos.',
  },
];

export const EBOOK_BENEFITS = [
  'Elegir con confianza entre papillas, BLW o un enfoque mixto adaptado a tu guagua.',
  'Preparar 42 recetas reales, económicas y con ingredientes fáciles de encontrar en Chile.',
  'Diferenciar una arcada normal de un atoramiento y ofrecer cortes seguros desde el día uno.',
  'Dejar de improvisar cada almuerzo gracias a ideas de menú y organización semanal.',
  'Incluir alérgenos y fuentes de hierro de manera simple, sin miedo ni tablas imposibles.',
  'Disfrutar las comidas en familia sin culpa, sin presiones y sin pasar horas en la cocina.',
];

export const UPSELL_WORKSHOPS = [
  {
    title: 'Clase Grabada: Galletas Saludables y Snacks para Peques',
    price: '$9.990 CLP',
    description: 'Recetas paso a paso sin azúcar añadida, blanditas para guaguas y ricas para colaciones escolares.',
    tag: 'Acceso inmediato · Video + Recetario PDF',
  },
  {
    title: 'Taller Online: Inicio Seguro de Alimentación Complementaria',
    price: '$10.990 CLP',
    description: 'Masterclass práctica grabada donde te muestro cortes reales, consistencias de papillas y manejo de arcadas.',
    tag: 'Ideal para complementar tu E-Book',
  },
];

export const EBOOK_FAQS = [
  {
    question: '¿En qué formato viene el E-Book y cómo lo descargo?',
    answer:
      'Es un libro digital en formato PDF de alta calidad, diseñado para que puedas leerlo cómodamente desde tu celular, tablet o computador, e incluso imprimir las hojas de menú o recetas si prefieres tenerlas pegadas en el refrigerador. Apenas realizas el pago en Encuadrado, recibes el enlace de descarga inmediata en tu correo.',
  },
  {
    question: '¿Para qué edades está recomendado?',
    answer:
      'Está pensado principalmente para familias con guaguas entre los 5 y 18 meses (antes de empezar o ya iniciada la alimentación complementaria), aunque muchas de sus 42 recetas siguen siendo favoritas de niños de 2, 3 o más años y de toda la familia.',
  },
  {
    question: '¿Sirve si prefiero dar papillas tradicionales o si quiero hacer BLW?',
    answer:
      '¡Sí, sirve para ambos! El enfoque es 100% flexible y libre de culpas: te explico cómo preparar papillas nutritivas con progresión real de texturas, cómo hacer BLW seguro con trozos blandos, y cómo combinar ambos métodos (método mixto) según el día y la comodidad de tu guagua.',
  },
  {
    question: '¿Necesito ingredientes raros o muy caros para las 42 recetas?',
    answer:
      'Para nada. Todas las preparaciones están hechas con alimentos reales de feria y supermercado chileno: zapallo, avena, lentejas, palta, plátano, huevo, pollo, brócoli y harinas simples. Son recetas pensadas de mamá a mamá para ahorrar tiempo y presupuesto.',
  },
  {
    question: '¿Qué pasa si mi guagua tiene alergia alimentaria (como APLV)?',
    answer:
      'Muchas recetas del E-Book son naturalmente libres de lácteos o incluyen sugerencias prácticas de reemplazo. Si tu hijo tiene alergias múltiples o necesitas un plan médico-nutricional específico, te recomiendo complementar con una asesoría 1 a 1.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Valentina Contreras',
    context: 'Mamá de León (7 meses) · Santiago',
    service: 'Asesoría Inicio AC + E-Book Papillas y BLW',
    quote:
      'Llegué muerta de miedo a los 6 meses por el tema del atoramiento. La Cami me explicó todo con tanta calma y claridad que salí tranquila y empoderada. El PDF de cortes y las recetas del E-Book los usamos literalmente todos los días.',
  },
  {
    name: 'Francisca Muñoz',
    context: 'Mamá de Emilia (3 años) · Viña del Mar',
    service: 'Asesoría Niños Selectivos',
    quote:
      'Las horas de almuerzo eran un llanto constante. Con los cambios pequeños que nos propuso Camila dejamos de presionar y hoy mi hija vuelve a probar verduras y legumbres a su ritmo. Se nota demasiado su experiencia y su cercanía de mamá.',
  },
  {
    name: 'Javiera Riquelme',
    context: 'Embarazo y Lactancia APLV · Concepción',
    service: 'Pack Acompañamiento Materno',
    quote:
      'Cuando me diagnosticaron APLV con mi segundo hijo sentí que no podía comer nada. Camila me armó minutas reales, ricas y súper fáciles de resolver con el poco tiempo que deja un recién nacido. Su material de apoyo vale oro.',
  },
  {
    name: 'Camila & Tomás',
    context: 'Papás de Mateo (10 meses) · Puerto Varas',
    service: 'E-Book Papillas y BLW sin estrés',
    quote:
      'Compramos el E-Book sin saber si hacer papilla o BLW y nos salvó. Las 42 recetas son rápidas, ricas hasta para nosotros y nos quitaron la carga mental de pensar qué cocinar todos los días.',
  },
];
