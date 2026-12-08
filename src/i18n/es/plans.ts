// Planos mensais e informações comerciais junto dos preços.
import type { ContentTranslation } from '../content';

export const commercial: NonNullable<ContentTranslation['commercial']> = {
  subscriptionFrom: 'Suscripción desde',
  oneOffFrom: 'Proyecto puntual desde',
  perMonth: '/mes',
  oneOffNote:
    'Valores iniciales de referencia. La inversión final se define según el alcance y las necesidades de cada proyecto.',
  subscriptionNote:
    'Mensualidades iniciales de referencia. El alcance, la implementación, los recursos y las condiciones se definen en una propuesta personalizada.',
  setupNote:
    'Además de la mensualidad, hay una inversión inicial de implementación. La suscripción no es un proyecto pagado en cuotas.',
  serviceNotes: {
    aplicativos:
      'El valor inicial considera una aplicación web instalable de alcance reducido. Las aplicaciones para Android e iOS se presupuestan según el alcance.',
  },
  monthlyMeaning: {
    'identidade-visual': 'En la suscripción: acompañamiento y evolución de la marca.',
    'landing-pages': 'En la suscripción: mantenimiento, ajustes y evolución de la página.',
    'sites-profissionais':
      'En la suscripción: mantenimiento, actualizaciones y evolución del sitio.',
    'sistemas-personalizados': 'En la suscripción: mantenimiento, soporte y evolución del sistema.',
    aplicativos: 'En la suscripción: mantenimiento, soporte y evolución de la aplicación.',
    'crescimento-e-visibilidade-digital':
      'En la suscripción: seguimiento continuo de la visibilidad digital y de las métricas.',
  },
};

export const plans: NonNullable<ContentTranslation['plans']> = {
  eyebrow: 'Tecnología por suscripción',
  title: 'Su negocio evoluciona. Su tecnología lo acompaña.',
  description:
    'Cuente con una alianza tecnológica continua para desarrollar, mantener y hacer evolucionar sus soluciones digitales, con una inversión adecuada a cada momento de su negocio.',
  recommended: 'Recomendado',
  cta: 'Quiero el {plan}',
  detailsLink: 'Compare los planes en detalle →',
  labels: {
    setup: 'En la implementación',
    recurring: 'Cada mes',
    setupFee: '+ implementación inicial, definida en la propuesta',
    extras: 'Se pueden sumar al plan',
    extrasNote:
      'No incluidos en el valor inicial: se presupuestan por alcance y capacidad, y pueden cambiar la mensualidad.',
  },
  limits: {
    one: 'Hasta {requests} pequeño ajuste al mes, con hasta {time}',
    many: 'Hasta {requests} pequeños ajustes al mes, sumando hasta {time}',
    minutes: '{n} minutos',
    hours: '{n} horas',
    short: '{requests} · hasta {time}',
    shortMinutes: '{n}\u00A0min',
    shortHours: '{n}\u00A0h',
  },
  items: [
    {
      positioning: 'Para empezar',
      audience:
        'Pequeños negocios y profesionales que necesitan establecer una presencia digital profesional.',
      setup: [
        'Identidad visual básica: logotipo, colores, tipografía y archivos digitales esenciales',
        'Landing page institucional',
        'Perfil de Empresa en Google: configuración inicial, cuando sea elegible',
        'SEO técnico básico',
        'Configuración de Google Search Console',
      ],
      recurring: ['Alojamiento gestionado y certificado SSL', 'Soporte técnico'],
    },
    {
      positioning: 'Para crecer',
      audience:
        'Empresas que desean profesionalizar su presencia digital, captar oportunidades y seguir sus resultados.',
      setup: [
        'Identidad visual completa: logotipo y variaciones, colores, tipografía, guía de uso y archivos digitales',
        'Sitio institucional de hasta 5 páginas',
        '1 landing page adicional para campañas',
        'Perfil de Empresa en Google: configuración y optimización, cuando sea elegible',
        'Google Search Console',
        'Analytics, con privacidad y consentimiento cuando corresponda',
        'Automatizaciones simples, según el alcance contratado',
      ],
      recurring: [
        'Alojamiento gestionado y certificado SSL',
        'Informe mensual de desempeño',
        'Reunión trimestral de seguimiento',
        'Soporte técnico prioritario',
        'SEO técnico y optimizaciones periódicas, según la capacidad contratada',
      ],
    },
    {
      positioning: 'Para ir más allá',
      audience:
        'Empresas que desean invertir en digitalización, automatización, sistemas e inteligencia artificial.',
      setup: [
        'Identidad visual completa: logotipo y variaciones, colores, tipografía, guía de uso y archivos digitales',
        'Sitio profesional personalizado',
        'Hasta 2 landing pages adicionales para campañas',
        'Perfil de Empresa en Google: configuración y optimización, cuando sea elegible',
        'Google Search Console y analytics',
      ],
      recurring: [
        'Alojamiento gestionado y certificado SSL',
        'Informe mensual de desempeño',
        'Reunión mensual de seguimiento',
        'Soporte técnico prioritario',
        'SEO y seguimiento de la visibilidad digital',
      ],
      extras: [
        'Sistemas personalizados',
        'CRM personalizado',
        'Aplicaciones web instalables',
        'Automatizaciones de procesos',
        'Integraciones entre sistemas',
        'Inteligencia artificial',
      ],
    },
  ],
  page: {
    seoTitle: 'Páginas Web y Tecnología por Suscripción',
    seoDescription:
      'Conozca los planes Essential, Growth y Prime. Páginas web y tecnología por suscripción desde {price}/mes, con implementación definida en propuesta.',
    title: 'Planes mensuales de páginas web y soluciones tecnológicas.',
    breadcrumb: 'Planes',
    plansLink: 'Ver los planes',
    compareLink: 'Comparar los planes',
    what: {
      eyebrow: 'Cómo funciona',
      title: 'No necesita tener un departamento de tecnología.',
      description:
        'Puede contar con 55 Tech. En la tecnología por suscripción, una mensualidad cubre el acompañamiento continuo, con alcance y capacidad definidos en propuesta.',
      cards: [
        {
          title: 'Para quién es',
          description:
            'Para empresas y profesionales que quieren mantener y mejorar su presencia digital sin empezar un proyecto nuevo ante cada necesidad.',
        },
        {
          title: 'Acompañamiento continuo',
          description:
            'Mantenimiento, actualizaciones y mejoras hechas por quien ya conoce su negocio.',
        },
        {
          title: 'Evolución planificada',
          description:
            'Las prioridades se acuerdan con el tiempo, dentro de la capacidad contratada.',
        },
      ],
    },
    list: { eyebrow: 'Planes', title: 'Tres niveles de acompañamiento.' },
    comparison: {
      eyebrow: 'Comparación',
      title: 'Qué cambia entre los niveles.',
      caption: 'Comparación entre los planes mensuales',
      feature: 'Recurso',
      included: 'Incluido',
      notIncluded: 'No incluido',
      adjustments: 'Pequeños ajustes al mes',
      note: 'Referencia general. La capacidad y los recursos de cada contratación se definen en propuesta.',
      rows: [
        { label: 'Identidad visual', essential: 'Básica', growth: 'Completa', prime: 'Completa' },
        {
          label: 'Sitio',
          essential: 'Landing page',
          growth: 'Hasta 5 páginas',
          prime: 'Persona\u00ADlizado',
        },
        { label: 'Landing pages de campaña', growth: '1', prime: 'Hasta 2' },
        { label: 'Aloja\u00ADmiento y SSL' },
        {
          label: 'Perfil en Google (si es elegible)',
          essential: 'Configu\u00ADración',
          growth: 'Configu\u00ADración y optimi\u00ADzación',
          prime: 'Configu\u00ADración y optimi\u00ADzación',
        },
        {
          label: 'SEO',
          essential: 'Técnico básico',
          growth: 'Técnico y periódico',
          prime: 'Con visibi\u00ADlidad',
        },
        { label: 'Search Console' },
        { label: 'Analytics' },
        { label: 'Informe mensual' },
        { label: 'Automatiza\u00ADciones', growth: 'Simples', prime: 'Por compo\u00ADsición' },
        { label: 'Sistemas, CRM, apps e IA', prime: 'Por compo\u00ADsición' },
        { label: 'Reunión', growth: 'Trimes\u00ADtral', prime: 'Mensual' },
        { label: 'Soporte técnico' },
        { label: 'Soporte prioritario' },
      ],
    },
    modes: {
      eyebrow: 'Modalidades',
      title: 'Suscripción mensual o proyecto puntual.',
      cards: [
        {
          title: 'Suscripción mensual',
          description:
            'Relación continua: servicios, acompañamiento, mantenimiento o evolución, según el alcance contratado. No es un proyecto pagado en cuotas.',
        },
        {
          title: 'Proyecto puntual',
          description:
            'Una entrega con principio y fin, con alcance, etapas e inversión definidos en propuesta.',
        },
      ],
    },
    setup: {
      eyebrow: 'Implementación',
      title: 'Cómo empezamos.',
      description:
        'La implementación inicial es la creación, la configuración y el desarrollo de las soluciones contratadas. Es una inversión propia, definida en la propuesta.',
      steps: [
        {
          title: 'Conversación y diagnóstico',
          description: 'Entendemos el negocio, lo que ya existe y lo que hay que resolver.',
        },
        {
          title: 'Propuesta',
          description:
            'Definimos alcance, implementación, mensualidad, capacidad de atención y condiciones.',
        },
        {
          title: 'Implementación',
          description:
            'Comienza con la propuesta aprobada, el contrato formalizado, el anticipo confirmado y los materiales necesarios disponibles.',
        },
      ],
    },
    monthly: {
      eyebrow: 'Cada mes',
      title: 'Cómo funciona la evolución mensual.',
      description:
        'La mensualidad cubre mantenimiento, alojamiento gestionado, soporte, seguimiento y capacidad de evolución según el plan. Lo creado en la implementación no se repite cada mes.',
      steps: [
        {
          title: 'Prioridades acordadas',
          description: 'Usted indica lo que necesita y definimos qué va primero.',
        },
        {
          title: 'Ejecución',
          description: 'Hacemos las actualizaciones y mejoras dentro de la capacidad del plan.',
        },
        { title: 'Seguimiento', description: 'Revisamos lo realizado y los próximos pasos.' },
      ],
    },
    terms: {
      eyebrow: 'Condiciones',
      title: 'Límites y condiciones de contratación.',
      cards: [
        {
          title: 'Pequeños ajustes',
          description:
            'Cambios puntuales de contenido, imágenes, información o configuraciones simples. El número de solicitudes y el tiempo del mes se aplican juntos. Las demandas mayores se presupuestan aparte.',
        },
        {
          title: 'Soporte técnico',
          description:
            'Todos los planes tienen soporte para corregir problemas en las soluciones contratadas. Las nuevas funciones y los cambios evolutivos son otro tipo de pedido.',
        },
        {
          title: 'Prioridad',
          description:
            'El soporte prioritario es prioridad en la fila de solicitudes, en días hábiles. No es atención las 24 horas ni resolución inmediata.',
        },
        {
          title: 'Costos de terceros',
          description:
            'Dominio, infraestructura adicional, licencias, APIs y herramientas de terceros, incluida la inteligencia artificial, se aclaran en la propuesta cuando corresponda.',
        },
        {
          title: 'Lo que los planes no incluyen',
          description:
            'Gestión de redes sociales, gestión de tráfico pago, desarrollo o soporte ilimitados y garantía de posición en buscadores o de resultados.',
        },
        {
          title: 'Contrato',
          description:
            'La permanencia, la cancelación, la propiedad intelectual, los reajustes y demás condiciones se establecen en el contrato.',
        },
      ],
    },
    custom: {
      title: '¿Necesita algo diferente?',
      description:
        'Sistemas, CRM, aplicaciones web instalables, automatizaciones, integraciones e inteligencia artificial se pueden sumar a partir de Prime. Cada uno se dimensiona por alcance e implementación, y la mensualidad puede superar el valor inicial.',
      cta: 'Pedir una propuesta personalizada',
    },
    faq: {
      eyebrow: 'Dudas',
      title: 'Preguntas sobre los planes.',
      items: [
        {
          question: '¿Qué es la tecnología por suscripción?',
          answer:
            'Es una relación mensual en la que 55 Tech crea las soluciones en la implementación y después las cuida: alojamiento gestionado, mantenimiento, soporte y evolución dentro de los límites del plan contratado.',
        },
        {
          question: '¿El alojamiento está incluido en los planes mensuales?',
          answer:
            'Sí. Todos los planes mensuales incluyen alojamiento gestionado para las soluciones contempladas en el alcance contratado. Los eventuales costos adicionales de dominio, infraestructura, licencias y servicios de terceros se informarán en la propuesta comercial.',
        },
        {
          question: '¿Qué plan se ajusta a mi empresa?',
          answer:
            'Essential atiende a quien necesita establecer una presencia profesional. Growth es para quien quiere un sitio institucional, campañas y seguimiento de resultados. Prime es para quien invertirá en digitalización, con sistemas y automatizaciones compuestos según el alcance.',
        },
        {
          question: '¿La mensualidad es un proyecto pagado en cuotas?',
          answer:
            'No. La suscripción es una relación continua de servicios, acompañamiento, mantenimiento o evolución. El proyecto puntual es otra modalidad.',
        },
        {
          question: '¿Hay un costo de implementación?',
          answer:
            'Sí. Además de la mensualidad, hay una inversión inicial de implementación, dimensionada según el alcance y definida en una propuesta personalizada.',
        },
        {
          question: '¿Qué define el valor de mi mensualidad?',
          answer:
            'El alcance, la complejidad, la capacidad mensual de atención y evolución, la infraestructura, las integraciones, los servicios de terceros y, cuando corresponda, los costos de herramientas e inteligencia artificial.',
        },
        {
          question: '¿Las actualizaciones son ilimitadas?',
          answer:
            'No. Cada plan tiene un número de pequeños ajustes y un tiempo máximo al mes. Las demandas mayores se evalúan y presupuestan aparte.',
        },
        {
          question: '¿El plan Prime incluye sistema o aplicación?',
          answer:
            'No de forma automática. Los sistemas, aplicaciones, integraciones y recursos de inteligencia artificial tienen alcance y capacidad definidos en propuesta.',
        },
        {
          question: '¿Cómo quedan la cancelación, la propiedad y los reajustes?',
          answer:
            'La permanencia, la cancelación, la propiedad intelectual, la transferencia del código, el alojamiento, los reajustes y demás condiciones se establecen en el contrato.',
        },
      ],
    },
  },
};
