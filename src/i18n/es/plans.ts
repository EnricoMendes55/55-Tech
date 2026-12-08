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
    'Además de la mensualidad, puede haber una inversión inicial de implementación. La suscripción no es un proyecto pagado en cuotas.',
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
  items: [
    {
      positioning: 'Para empezar',
      audience:
        'Pequeños negocios, profesionales independientes y empresas que necesitan establecer una presencia digital profesional.',
      features: [
        'Presencia digital profesional',
        'Sitio o landing page de alcance básico, según la implementación contratada',
        'Alojamiento gestionado dentro de los límites contratados',
        'SEO técnico básico',
        'Soporte técnico',
        'Pequeñas actualizaciones mensuales',
      ],
    },
    {
      positioning: 'Para crecer',
      audience:
        'Empresas que desean mejorar continuamente su presencia digital, sus procesos y ampliar oportunidades comerciales.',
      features: [
        'Recursos del Essential',
        'Posibilidad de una presencia digital más completa',
        'SEO y evolución de la visibilidad digital',
        'Seguimiento de métricas',
        'Automatizaciones simples, según la capacidad contratada',
        'Mayor capacidad de actualizaciones y mejoras',
        'Atención prioritaria',
      ],
    },
    {
      positioning: 'Para ir más allá',
      audience:
        'Empresas que desean invertir de forma continua en tecnología, innovación, automatización e inteligencia artificial.',
      features: [
        'Recursos del Growth',
        'Soluciones digitales integradas',
        'Automatizaciones avanzadas, según el alcance',
        'Inteligencia artificial aplicada al negocio, según el alcance',
        'Integraciones entre herramientas y sistemas, según el alcance',
        'Capacidad ampliada de evolución tecnológica',
        'Acompañamiento estratégico',
        'Atención prioritaria',
      ],
    },
  ],
  page: {
    seoTitle: 'Planes mensuales',
    seoDescription:
      'Tecnología por suscripción: planes 55 Essential, Growth y Prime para desarrollar, mantener y hacer evolucionar las soluciones digitales de su empresa.',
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
      note: 'Referencia general. La capacidad y los recursos de cada contratación se definen en propuesta.',
      rows: [
        {
          label: 'Presencia digital',
          essential: 'Básica',
          growth: 'Más completa',
          prime: 'Integrada',
        },
        { label: 'Alojamiento gestionado' },
        { label: 'Soporte técnico' },
        {
          label: 'SEO',
          essential: 'Técnico básico',
          growth: 'En evolución',
          prime: 'En evolución',
        },
        {
          label: 'Actualiza­ciones',
          essential: 'Peque­ñas',
          growth: 'Más margen',
          prime: 'Amplia­das',
        },
        { label: 'Métricas' },
        { label: 'Automatiza­ciones', growth: 'Simples', prime: 'Avan­zadas' },
        { label: 'Inteligencia artificial' },
        { label: 'Integra­ciones' },
        { label: 'Acompaña­miento estratégico' },
        { label: 'Atención prioritaria' },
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
        'La implementación se dimensiona según el proyecto, y su valor se informa en la propuesta.',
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
        'Las actualizaciones y mejoras respetan la capacidad contratada. No hay desarrollo, revisiones ni soporte ilimitados.',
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
    custom: {
      title: '¿Necesita algo diferente?',
      description:
        'Los proyectos más grandes o con necesidades propias reciben una contratación personalizada, que puede tener una mensualidad superior a los valores iniciales.',
      cta: 'Pedir una propuesta personalizada',
    },
    faq: {
      eyebrow: 'Dudas',
      title: 'Preguntas sobre los planes.',
      items: [
        {
          question: '¿La mensualidad es un proyecto pagado en cuotas?',
          answer:
            'No. La suscripción es una relación continua de servicios, acompañamiento, mantenimiento o evolución. El proyecto puntual es otra modalidad.',
        },
        {
          question: '¿Hay un costo de implementación?',
          answer:
            'Puede haber una inversión inicial de implementación además de la mensualidad. Se dimensiona según el proyecto y se informa en la propuesta.',
        },
        {
          question: '¿Qué define el valor de mi mensualidad?',
          answer:
            'El alcance, la complejidad, la capacidad mensual de atención y evolución, la infraestructura, las integraciones, los servicios de terceros y, cuando corresponda, los costos de herramientas e inteligencia artificial.',
        },
        {
          question: '¿Las actualizaciones son ilimitadas?',
          answer: 'No. La capacidad mensual de atención y evolución se define en la propuesta.',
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
