// Home e seções compartilhadas: hero, diferenciais, guia, soluções integradas, processo e equipe.
import type { ContentTranslation } from '../content';

export const home: ContentTranslation = {
  homeHero: {
    eyebrow: 'Soluciones digitales a medida',
    titleStart: 'Sitios, sistemas y soluciones digitales',
    titleHighlight: 'para su empresa.',
    description:
      'Desarrollamos soluciones tecnológicas que fortalecen su presencia digital, simplifican procesos y acompañan la evolución de su negocio.',
    solutionsCta: { label: 'Conozca nuestras soluciones' },
    highlights: [
      { text: 'Alcance e inversión definidos antes de empezar' },
      { text: 'Atención cercana, de principio a fin' },
      { text: 'Atención en Brasil y en el exterior' },
    ],
    mockup: {
      alt: 'Demostración conceptual de soluciones de 55 Tech: en el portátil, el sitio de una empresa ficticia; en la tableta, un panel de gestión con los pedidos y entregas del día; en el móvil, una aplicación que sigue uno de esos pedidos.',
      caption: 'Demostración conceptual: sitio, sistema de gestión y aplicación.',
    },
  },
  differentiators: [
    {
      title: 'Estrategia antes de la pantalla',
      description:
        'Primero entendemos el objetivo del negocio. Solo después decidimos qué construir.',
    },
    {
      title: 'Alcance claro',
      description: 'Alcance, plazo e inversión acordados antes de empezar.',
    },
    {
      title: 'Resultados medibles',
      description:
        'Trabajamos con indicadores y mejoras que se pueden seguir, sin prometer el primer puesto en Google ni ventas garantizadas.',
    },
    {
      title: 'Lenguaje accesible',
      description:
        'Explicamos cada decisión sin tecnicismos, para que sepa lo que está contratando.',
    },
  ],
  guide: {
    eyebrow: 'Por dónde empezar',
    title: '¿Qué solución conviene a su empresa?',
    description:
      'No necesita saber el nombre del servicio. Encuentre la situación más parecida a la suya.',
    situations: [
      {
        situation:
          'Mi empresa aún no tiene una marca definida, o la actual ya no representa el negocio.',
      },
      {
        situation:
          'Voy a lanzar una campaña, un producto o una oferta y necesito una página para recibir contactos.',
      },
      { situation: 'Necesito un sitio que presente la empresa con credibilidad.' },
      { situation: 'Organizamos procesos en hojas de cálculo, papeles o mensajes sueltos.' },
      { situation: 'Los clientes o el equipo necesitan una aplicación en el día a día.' },
      { situation: 'La empresa se encuentra poco en internet o recibe pocos contactos por ahí.' },
      { situation: 'Ya tengo un sitio, pero no sé qué mejorar primero.' },
      { situation: 'Necesito más de una de estas soluciones.' },
    ],
    closing: {
      lead: '¿Todavía tiene dudas?',
      linkLabel: 'Pida un presupuesto',
      trail: 'y cuéntenos su caso.',
    },
    heroLink: { lead: '¿No sabe por dónde empezar?', label: 'Vea qué solución le conviene →' },
  },
  integratedSolutions: {
    eyebrow: 'Soluciones integradas',
    title: 'Contrate un servicio o combine varios en un solo proyecto.',
    description:
      'Los servicios de 55 Tech funcionan solos o juntos. Cuando el proyecto lo requiere, sitio, sistema y aplicación pueden compartir datos y procesos, y su equipo deja de repetir la misma información en lugares distintos.',
    example:
      'Un pedido hecho en el sitio o en la aplicación llega directo al sistema de gestión, y el cliente sigue su estado desde la aplicación.',
    scopeNote:
      'La integración no es automática: se define en el alcance de cada proyecto, y usted contrata solo lo que tiene sentido para su empresa.',
    diagram: {
      nodes: [{ label: 'Sitio' }, { label: 'Sistema' }, { label: 'App' }],
      hub: 'Datos y procesos compartidos',
    },
    quoteLinkLabel: 'Pedir presupuesto de una solución integrada →',
    benefits: [
      {
        title: 'Un equipo de principio a fin',
        description: 'Quien planifica es quien acompaña la entrega y la evolución.',
      },
      {
        title: 'Información conectada',
        description: 'Datos registrados una vez y usados donde se necesiten.',
      },
      {
        title: 'Evolución por etapas',
        description: 'Empiece por un servicio e integre los demás cuando tenga sentido.',
      },
    ],
  },
  steps: [
    {
      title: 'Conversación inicial',
      description: 'Entendemos su negocio, el momento de la empresa y lo que necesita resolver.',
    },
    {
      title: 'Diagnóstico y propuesta',
      description:
        'Evaluamos su necesidad y, cuando hay sintonía, presentamos una propuesta con alcance, plazo e inversión definidos.',
    },
    {
      title: 'Diseño y desarrollo',
      description: 'Construimos la solución por etapas, con sus validaciones en el camino.',
    },
    {
      title: 'Entrega',
      description: 'Publicamos, probamos y explicamos cómo usar y mantener lo entregado.',
    },
    {
      title: 'Seguimiento',
      description:
        'Si tiene sentido, seguimos con mejoras, mantenimiento y análisis de resultados.',
    },
  ],
  afterRequestSteps: [
    {
      title: 'Recibimos su solicitud',
      description:
        'Crislaine, de Atención y Éxito del Cliente, organiza la información y le responde para dar continuidad.',
    },
    {
      title: 'Entendemos la necesidad',
      description:
        'Conversamos sobre el objetivo, el plazo deseado y lo que ya existe en su empresa. Las cuestiones técnicas las evalúa Enrico, de Producto y Tecnología.',
    },
    {
      title: 'Propuesta personalizada',
      description:
        'Cuando hay sintonía, preparamos una propuesta con alcance, etapas, plazo, inversión y condiciones de pago.',
    },
    {
      title: 'Comienza el proyecto',
      description:
        'El trabajo comienza con la propuesta aprobada, el contrato formalizado, el anticipo confirmado y los materiales necesarios disponibles. A partir de ahí, avanzamos por etapas y entregas.',
    },
  ],
  negotiationNote: 'La negociación la conduce el Dr. Michel, de Negocios.',
  workFormats: [
    {
      title: 'Suscripción mensual',
      description:
        'Desarrollo, mantenimiento y evolución continuos, en los planes 55 Essential, Growth y Prime o a medida, con alcance y capacidad definidos en propuesta.',
    },
    {
      title: 'Proyectos puntuales',
      description:
        'Sitio, landing page, identidad visual, sistema o aplicación, con alcance, etapas e inversión definidos en la propuesta.',
    },
    {
      title: 'Consultoría y optimización',
      description:
        'Auditoría de sitio, SEO técnico, UX y analítica, con alcance definido en la propuesta.',
    },
  ],
  members: [
    {
      role: 'CEO · Producto y Tecnología',
      description:
        'Responsable de la dirección de producto y tecnología, el desarrollo, la calidad y la entrega de las soluciones.',
    },
    {
      name: 'Dr. Michel Balvedi',
      role: 'Socio · Negocios',
      description:
        'Responsable del desarrollo de negocios, networking, relación comercial, prospección y ventas.',
    },
    {
      role: 'Atención y Éxito del Cliente',
      description:
        'Responsable de la atención administrativa, la relación con clientes, el seguimiento y el soporte.',
    },
  ],
  teamSection: { eyebrow: 'Equipo', title: 'Las personas detrás de cada proyecto.' },
  teamPreview: { title: 'Quién está detrás de 55 Tech', linkLabel: 'Conozca al equipo →' },
};
