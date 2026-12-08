// Oferta para imobiliárias.
import type { ContentTranslation } from '../content';

export const realEstate: NonNullable<ContentTranslation['realEstate']> = {
  realEstateSeo: {
    title: 'Diseño y Rediseño de Webs Inmobiliarias',
    description:
      'Diseño y rediseño de sitios web para inmobiliarias. Destaque sus propiedades, fortalezca su marca y facilite el contacto con posibles clientes.',
    serviceName: 'Sitios web para inmobiliarias',
    serviceType: 'Creación y modernización de sitios para inmobiliarias',
    audience: 'Inmobiliarias',
  },
  realEstateWhatsAppMessage:
    '¡Hola! Conocí las soluciones de 55 Tech para inmobiliarias y me gustaría conversar sobre la modernización o creación de un sitio.',
  demoDisclaimer: 'Demostración conceptual. No representa un cliente, inmueble o proyecto real.',
  realEstateHome: {
    eyebrow: 'Soluciones para inmobiliarias',
    title: 'Su inmobiliaria merece una presencia digital a la altura de sus inmuebles.',
    description:
      'Modernizamos sitios inmobiliarios y desarrollamos nuevas experiencias digitales para valorizar sus inmuebles, fortalecer su marca y facilitar el contacto con posibles clientes.',
    highlights: [
      'Modernización del sitio actual o desarrollo de uno nuevo.',
      'Presentación profesional de los inmuebles.',
      'Experiencia intuitiva en el móvil y en la computadora.',
    ],
    ctaLabel: 'Conozca nuestras soluciones para inmobiliarias',
  },
  realEstateHero: {
    breadcrumb: 'Para inmobiliarias',
    eyebrow: '55 Tech para inmobiliarias',
    titleStart: 'Transformamos sitios inmobiliarios en',
    titleHighlight: 'experiencias digitales de alto nivel.',
    description:
      'Modernizamos su sitio o desarrollamos una nueva presencia digital, valorizando sus inmuebles, fortaleciendo su marca y facilitando el contacto con posibles clientes.',
    primaryCta: 'Quiero modernizar mi sitio',
    secondaryCta: 'Hablar con un especialista',
    secondaryCtaHint: 'por WhatsApp',
    tags: ['Modernización de sitios', 'Desarrollo personalizado', 'Identidad visual'],
  },
  realEstateModernization: {
    eyebrow: 'Modernización',
    title: 'Su inmobiliaria no necesita empezar de cero.',
    description:
      'Si la inmobiliaria ya tiene un sitio, el primer paso es entender lo que existe hoy. Evaluamos la plataforma, el contenido y la experiencia actual e indicamos el camino más adecuado: modernizar lo que ya funciona o construir un sitio nuevo.',
    points: [
      {
        title: 'Evaluación de la plataforma actual',
        description:
          'Entendemos cómo se construyó el sitio, qué permite la plataforma y qué se puede aprovechar.',
      },
      {
        title: 'Presentación visual renovada',
        description:
          'Un diseño actual, coherente con la marca y con el nivel de los inmuebles ofrecidos.',
      },
      {
        title: 'Navegación más clara',
        description:
          'Menús, búsquedas y páginas reorganizados para que el visitante llegue más rápido a lo que busca.',
      },
      {
        title: 'Inmuebles valorizados',
        description: 'Fotos destacadas e información organizada en cada anuncio.',
      },
      {
        title: 'Lo que funciona puede quedarse',
        description:
          'Las estructuras y funciones existentes pueden conservarse cuando sea técnicamente viable.',
      },
      {
        title: 'Un sitio nuevo, cuando sea mejor',
        description:
          'Si modernizar no es el camino más adecuado, proponemos el desarrollo de un sitio nuevo.',
      },
    ],
    note: 'No toda plataforma permite cambios o reaprovechamiento. La viabilidad se evalúa caso por caso, antes de la propuesta.',
    auditLink: {
      lead: '¿Quiere un diagnóstico detallado del sitio actual?',
      label: 'Conozca la Auditoría Digital 55 →',
    },
  },
  realEstateShowcase: {
    eyebrow: 'Demostración',
    title: 'Cómo se pueden presentar los inmuebles.',
    description:
      'Una demostración de las posibilidades de un sitio inmobiliario moderno: fotos destacadas, información organizada y contacto a un toque, con identidad propia de la inmobiliaria.',
    homeImageLabel:
      'Demostración conceptual de un sitio inmobiliario: en la computadora, la página de inicio con una foto destacada y la búsqueda de inmuebles; en el móvil, la página de un inmueble con fotos, características y botones de contacto.',
    phoneLabel:
      'Demostración conceptual de un sitio inmobiliario en el móvil: la página de un inmueble con fotos, características y botones de contacto.',
    imageLabel:
      'Demostración conceptual de un sitio inmobiliario: en la computadora, página de inicio con búsqueda e inmuebles destacados; en el móvil, la página de un inmueble con fotos, características y botones de contacto.',
  },
  demoContent: {
    brand: 'Su Inmobiliaria',
    nav: ['Comprar', 'Alquilar', 'Estrenos', 'Contacto'],
    headerCta: 'Hable con un asesor',
    headline: 'Encuentre el inmueble que combina con su momento.',
    search: ['Comprar', 'Casa', 'Barrio', 'Cuartos'],
    searchButton: 'Buscar',
    featuredTitle: 'Inmuebles destacados',
    viewAll: 'Ver todos →',
    addressBar: 'demostración conceptual',
    listings: [
      { title: 'Casa con piscina', details: '4 cuartos · 3 cocheras · 320 m²' },
      { title: 'Casa de una planta', details: '3 cuartos · 2 cocheras · 240 m²' },
      { title: 'Apartamento con vista', details: '3 cuartos · 2 cocheras · 160 m²' },
    ],
    location: 'Barrio Ejemplo',
    price: 'Precio a consultar',
    detail: {
      title: 'Apartamento con balcón',
      location: 'Barrio Ejemplo',
      features: ['3 cuartos', '2 cocheras', '140 m²'],
      text: 'Sala integrada, balcón y mucha luz natural.',
      primary: 'Agendar visita',
      secondary: 'Conversar por WhatsApp',
    },
  },
  realEstateIssues: {
    eyebrow: 'Situaciones comunes',
    title: 'Cuando el sitio no está a la altura de la inmobiliaria.',
    description:
      'Buenos inmuebles y buena atención no siempre se reflejan en la presencia digital. Algunas señales de que puede estar quedando atrás:',
    items: [
      {
        title: 'Apariencia desactualizada',
        description: 'El diseño envejeció y ya no transmite la confianza que la inmobiliaria ganó.',
      },
      {
        title: 'Difícil de usar en el móvil',
        description:
          'Textos pequeños, botones apretados y páginas que no se ajustan a la pantalla, justo donde mucha gente busca inmuebles.',
      },
      {
        title: 'Inmuebles poco valorizados',
        description: 'Fotos pequeñas, información dispersa y anuncios que no despiertan interés.',
      },
      {
        title: 'Navegación confusa',
        description:
          'Quien visita no encuentra con facilidad el tipo de inmueble o la zona que busca.',
      },
      {
        title: 'Contacto escondido',
        description: 'Hablar con un asesor exige demasiados clics, o el camino no queda claro.',
      },
      {
        title: 'Una marca que no representa a la empresa',
        description:
          'La presencia digital no refleja el nivel de la atención y de los inmuebles ofrecidos.',
      },
    ],
  },
  realEstateSolutions: {
    eyebrow: 'Soluciones',
    title: 'Sitios para inmobiliarias, del diseño al contacto.',
    description:
      'Aplicamos los servicios de 55 Tech al día a día de una inmobiliaria. Cada proyecto se define según las necesidades y el momento de la empresa.',
    items: [
      {
        title: 'Diseño moderno y profesional',
        description: 'Un estilo actual y coherente, que transmite credibilidad desde el inicio.',
      },
      {
        title: 'Inmuebles destacados',
        description:
          'Páginas pensadas para presentar con claridad las fotos, características y ventajas de cada inmueble.',
      },
      {
        title: 'Experiencia en el móvil',
        description: 'Lectura, fotos y botones ajustados a cualquier tamaño de pantalla.',
      },
      {
        title: 'Navegación intuitiva',
        description:
          'Una organización que ayuda al visitante a encontrar lo que busca con menos clics.',
      },
      {
        title: 'Identidad visual',
        description:
          'Creación o actualización de la marca de la inmobiliaria, para una presentación coherente en todos los canales.',
      },
      {
        title: 'Contacto facilitado',
        description:
          'Caminos claros hasta el WhatsApp, el formulario o el teléfono de la inmobiliaria.',
      },
      {
        title: 'SEO y visibilidad digital',
        description:
          'Estructura técnica y contenido preparados para los buscadores, con indicadores que se pueden seguir.',
      },
      {
        title: 'Landing pages para estrenos',
        description: 'Páginas enfocadas en un emprendimiento o campaña, con contacto directo.',
      },
      {
        title: 'Soluciones personalizadas',
        description:
          'Alcance definido con usted: del ajuste de un sitio existente a un sitio nuevo conectado al sistema de la inmobiliaria.',
      },
    ],
    serviceLinkLabel: 'Conozca el servicio',
    note: 'Estos son los objetivos de cada proyecto, no garantías de resultado. La posición en Google, la cantidad de contactos y las ventas dependen de factores que ninguna empresa controla, como el mercado, la competencia y la atención.',
  },
  realEstateProcess: {
    related: [
      '¿Prefiere empezar con un diagnóstico? Conozca la Auditoría Digital 55 →',
      'Lea: 7 señales de que su inmobiliaria necesita modernizar el sitio web →',
    ],
    eyebrow: 'Cómo trabajamos',
    title: 'Del primer contacto a la entrega, con alcance acordado.',
    steps: [
      {
        title: 'Conocemos la inmobiliaria',
        description:
          'Conversamos sobre la empresa, el público y la presencia digital actual: sitio, redes sociales y canales de contacto.',
      },
      {
        title: 'Identificamos necesidades y oportunidades',
        description: 'Evaluamos lo que funciona, lo que puede mejorar y qué conviene priorizar.',
      },
      {
        title: 'Presentamos una propuesta personalizada',
        description:
          'Cuando hay sintonía, enviamos una propuesta con alcance, etapas, plazo e inversión definidos.',
      },
      {
        title: 'Desarrollamos la solución',
        description:
          'Con la propuesta aceptada, el contrato formalizado, el anticipo confirmado y los materiales disponibles, construimos por etapas, según el alcance aprobado.',
      },
      {
        title: 'Validamos y entregamos',
        description:
          'Revisamos con usted, publicamos y explicamos cómo usar y mantener lo entregado.',
      },
    ],
    conditions:
      'Las condiciones comerciales son las mismas de cualquier trabajo de 55 Tech: presupuesto personalizado y propuesta antes de empezar. En el proyecto puntual, el pago es por etapas; también es posible contratar en suscripción mensual.',
    conditionsLinkLabel: 'Vea cómo funciona la contratación →',
  },
  realEstateFaq: {
    eyebrow: 'Dudas',
    title: 'Preguntas frecuentes de inmobiliarias.',
    items: [
      {
        question: 'Mi inmobiliaria ya tiene un sitio. ¿Es posible modernizarlo?',
        answer:
          'Podemos evaluar esa posibilidad. Primero analizamos la plataforma, el acceso disponible y la estructura actual. Algunas plataformas limitan los cambios; cuando eso pasa, explicamos las opciones, incluida la de crear un sitio nuevo, antes de cualquier propuesta.',
      },
      {
        question: '¿Es posible crear un sitio desde cero?',
        answer:
          'Sí. También desarrollamos sitios nuevos, con estructura, diseño y contenido definidos a partir de los objetivos de la inmobiliaria.',
      },
      {
        question: '¿El sitio funcionará en móviles?',
        answer:
          'Los sitios que desarrollamos se piensan y prueban para móviles, tabletas y computadoras. En una modernización, la adaptación depende de lo que permita la plataforma actual, y eso se evalúa antes.',
      },
      {
        question: '¿Es posible conservar mi identidad visual?',
        answer:
          'Sí. Podemos mantener la marca actual, ajustar lo necesario para el entorno digital o, si tiene sentido, crear una nueva identidad visual. La decisión es suya.',
      },
      {
        question: '¿Desarrollan sistemas inmobiliarios?',
        answer:
          'No. Los inmuebles se siguen registrando en el sistema que la inmobiliaria ya usa, y el sitio muestra lo que está allí. Podemos modernizar el sitio actual, trabajar con el creador de sitios del propio sistema o crear un sitio nuevo conectado a él. La conexión depende de lo que ofrezca el sistema y se evalúa antes de la propuesta.',
      },
      {
        question: '¿Cómo se actualizan los inmuebles en el sitio?',
        answer:
          'Por el sistema de la inmobiliaria, como se hace hoy. El sitio no tiene un registro propio de inmuebles: muestra la información que viene del sistema, sin trabajo doble.',
      },
      {
        question: '¿Cuánto cuesta el desarrollo?',
        answer:
          'Cada proyecto tiene un presupuesto personalizado, porque la inversión depende del alcance, la complejidad y el plazo. Después de entender la necesidad de la inmobiliaria, enviamos una propuesta con la inversión y las condiciones.',
      },
      {
        question: '¿Cómo funciona el proceso?',
        answer:
          'Empieza con una conversación sobre la inmobiliaria y su presencia digital actual. Luego evaluamos las necesidades y, cuando hay sintonía, presentamos una propuesta personalizada. El desarrollo comienza cuando se cumplen cuatro condiciones: propuesta aprobada y aceptada, contrato formalizado, anticipo confirmado y materiales necesarios disponibles. A partir de ahí, avanzamos por etapas, con sus validaciones.',
      },
      {
        question: '¿Integran el sitio con cualquier plataforma inmobiliaria?',
        answer:
          'No lo prometemos antes de analizarlo. Cada sistema entrega los datos a su manera y algunos tienen limitaciones. La integración pasa por una evaluación técnica antes de la propuesta.',
      },
      {
        question: '¿Garantizan más ventas o el primer lugar en Google?',
        answer:
          'No. Trabajamos con buenas prácticas e indicadores que se pueden seguir, pero las ventas y la posición en los buscadores dependen de factores que ninguna empresa controla.',
      },
    ],
  },
  realEstateContact: {
    eyebrow: 'Contacto',
    title: '¿Transformamos la presencia digital de su inmobiliaria?',
    description:
      'Cuéntenos cómo está hoy la presencia digital de su inmobiliaria y qué le gustaría mejorar. La primera conversación es sin compromiso.',
    buttonLabel: 'Conversar con 55 Tech',
    buttonNote: 'Abre WhatsApp con un mensaje listo.',
    formLead: '¿Prefiere detallarlo por escrito? Use el formulario.',
  },
};
