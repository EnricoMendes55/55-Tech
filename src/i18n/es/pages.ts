// Páginas, perguntas frequentes e contratação.
import type { ContentTranslation } from '../content';

export const pages: NonNullable<ContentTranslation['pages']> = {
  homePage: {
    seoTitle: 'Diseño Web, Software y Apps para Empresas',
    seoDescription:
      'Desarrollamos sitios web profesionales, software a medida, aplicaciones y soluciones digitales. Proyectos puntuales y planes mensuales. Atención en línea.',
  },
  homeSections: {
    services: {
      eyebrow: 'Servicios',
      title: 'Soluciones digitales completas, del logotipo a la aplicación.',
      description:
        'Contrate un servicio específico o combine varios en un proyecto integrado. Cada uno parte de un problema concreto de su empresa.',
    },
    process: {
      eyebrow: 'Proceso',
      title: 'Cómo funciona, de la primera conversación a la entrega.',
      description:
        'Un camino simple, con el alcance acordado antes de empezar y sin sorpresas a mitad.',
      formatsTitle: 'Formatos de trabajo',
    },
    about: {
      eyebrow: 'Sobre 55 Tech',
      title: 'Tecnología al servicio del negocio.',
      paragraphs: [
        'Su socio de tecnología, desde el primer sitio web hasta la evolución de su negocio. 55 Tech integra diseño, desarrollo y estrategia digital para ayudar a las empresas a construir, modernizar y hacer crecer su presencia digital.',
        'Hacemos bien un conjunto definido de cosas, con atención de cerca en cada proyecto y conversación franca sobre lo que la tecnología puede ofrecer.',
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Conversamos sobre su proyecto?',
      description:
        'Cuéntenos qué necesita y cuál es su objetivo. La primera conversación es sin compromiso.',
    },
  },
  contactPage: {
    seoTitle: 'Contacto y Presupuesto',
    seoDescription:
      'Converse con 55 Tech sobre su proyecto. Pida un presupuesto de sitios web, software, aplicaciones, identidad visual o planes mensuales.',
    eyebrow: 'Contacto',
    title: 'Pida un presupuesto.',
    description:
      'Cuéntenos qué necesita y cuál es su objetivo. Nuestro equipo evaluará su solicitud y, cuando haya afinidad, preparará una propuesta personalizada. La atención es 100% en línea.',
    next: {
      eyebrow: 'Después de la solicitud',
      title: 'Qué sucede después.',
      description:
        'Desde el primer contacto hasta el inicio del proyecto, usted sabe quién se ocupa de cada etapa.',
    },
  },
  aboutPage: {
    seoTitle: 'Sobre 55 Tech — Soluciones Tecnológicas',
    seoDescription:
      'Conozca 55 Tech, empresa brasileña de soluciones tecnológicas que integra estrategia, diseño y desarrollo, con atención 100% en línea.',
    breadcrumb: 'Quiénes somos',
    eyebrow: 'Sobre 55 Tech',
    title: 'Tecnología al servicio del negocio.',
    description:
      '55 Tech une estrategia, diseño y desarrollo para que cada entrega resuelva un problema real de su empresa.',
    storyTitle:
      'Su socio de tecnología, desde el primer sitio web hasta la evolución de su negocio.',
    intro: [
      '55 Tech es una empresa brasileña de tecnología, con atención 100% en línea para clientes en Brasil y en el exterior. Integramos diseño, desarrollo y estrategia digital para ayudar a las empresas a construir, modernizar y hacer crecer su presencia digital.',
      'Trabajamos con una estructura independiente y una actuación cercana, acompañando cada proyecto desde la comprensión del problema hasta la entrega de la solución.',
      'Nuestro trabajo se organiza en seis servicios: identidad visual, landing pages, sitios profesionales, sistemas a medida, aplicaciones y crecimiento y visibilidad digital, que se pueden contratar por separado o combinados, en suscripción mensual o como proyecto puntual.',
    ],
    quote:
      'Creemos que un buen proyecto empieza con una conversación clara, objetivos bien definidos y decisiones técnicas que tengan sentido para cada negocio.',
    closing: [
      'Por eso valoramos la transparencia, el cuidado por los detalles y la construcción de soluciones útiles, eficientes y posibles de mantener y evolucionar.',
      'El propio sitio de 55 Tech refleja esta filosofía: una experiencia rápida, accesible, adaptable y construida con atención a la calidad técnica.',
    ],
    servicesLink: 'Conozca los servicios →',
    guideTitle: 'Lo que nos guía',
  },
  servicesPage: {
    seoTitle: 'Soluciones Digitales para Empresas',
    seoDescription:
      'Conozca las soluciones de 55 Tech: identidad visual, sitios web, landing pages, software a medida, aplicaciones y crecimiento digital.',
    eyebrow: 'Servicios',
    title: 'Soluciones digitales completas, del logotipo a la aplicación.',
    description:
      'Contrate un servicio específico o combine varios en un proyecto integrado. Cada uno parte de un problema concreto de su empresa.',
    formats: {
      eyebrow: 'Formatos de trabajo',
      title: 'Del proyecto puntual al acompañamiento continuo.',
      description:
        'Cada servicio se puede contratar en el formato que tenga más sentido para el momento de su empresa.',
    },
  },
  servicePage: {
    auditEyebrow: 'Diagnóstico inicial',
    serviceEyebrow: 'Servicio {number}',
    goal: 'Objetivo',
    combinesWith: 'Combina con',
    combinesNote: 'Contratados por separado o en un proyecto integrado, según el alcance.',
    howItWorks: 'Cómo funciona',
    othersEyebrow: 'Otros servicios',
    othersTitle: 'Vea también.',
    faqTitle: 'Preguntas sobre la contratación.',
    auditOthersEyebrow: 'Servicios',
    auditOthersTitle: 'Lo que hace 55 Tech.',
  },
  insightsPage: {
    seoTitle: 'Insights 55: Tecnología para Negocios',
    seoDescription:
      'Artículos prácticos sobre sitios web, suscripción de tecnología y presencia digital para que empresas e inmobiliarias decidan con claridad.',
    breadcrumb: 'Insights 55',
    eyebrow: 'Insights 55',
    title: 'Tecnología para los negocios, sin complicaciones.',
    description:
      'Guías para decidir mejor sobre su sitio web, la inversión y la presencia digital, aunque no contrate a 55 Tech.',
    list: { eyebrow: 'Artículos', title: 'Para empezar.' },
    author: 'Por el equipo de 55 Tech',
    reading: '{n} min de lectura',
    updated: 'Actualizado el',
    pricesTitle: 'Precios iniciales de 55 Tech',
    pricesNote:
      'Son los puntos de partida de 55 Tech, no un promedio del mercado. La inversión final depende del alcance y se define en propuesta.',
    nextTitle: 'Próximos pasos',
    relatedTitle: 'Siga leyendo.',
  },
  privacyPage: {
    seoTitle: 'Política de Privacidad',
    seoDescription:
      'Conozca la política de privacidad de 55 Tech y cómo tratamos la información relacionada con la navegación y los canales de contacto.',
    eyebrow: 'Privacidad',
    title: 'Política de privacidad',
    collectsTitle: 'Qué recopila este sitio',
    collects:
      'Este sitio no tiene registro, no usa cookies publicitarias y no guarda los mensajes que usted escribe en el formulario: lo que ocurre con ellos se describe en "Formulario de contacto". Los datos técnicos tratados en el alojamiento y en las estadísticas de uso se describen a continuación.',
    currencyTitle: 'Moneda de los precios',
    currency:
      'Cuando usted elige la moneda de los precios, esa elección se guarda en su navegador y no se envía al servidor del sitio. Si acepta las estadísticas de uso, la moneda que estaba en pantalla se registra junto con los eventos de clic. Si pide un presupuesto, también puede constar en el mensaje que usted mismo envía por WhatsApp.',
    formTitle: 'Formulario de contacto',
    form: 'Lo que usted escribe en el formulario permanece en su navegador: no se envía al servidor del sitio ni a las herramientas de estadística. El formulario solo arma un mensaje y abre WhatsApp en su dispositivo. Solo cuando usted confirma el envío en WhatsApp el mensaje llega a 55 Tech, que podrá tratar los datos enviados (como nombre, empresa y la necesidad descrita) para atención, presupuesto y relación comercial. Ese envío también sigue las reglas de privacidad de WhatsApp.',
    statsTitle: 'Estadísticas de uso',
    cloudflare:
      'Cloudflare Web Analytics (Cloudflare): mide de forma agregada las páginas visitadas y los tiempos de carga. No usa cookies. Un script de Cloudflare envía datos técnicos, como la página visitada, la página de origen (si usted llega desde otro sitio, solo su dirección) y el tipo de navegador y de dispositivo; Cloudflare también recibe la dirección IP, como en cualquier acceso por internet.',
    google:
      'Google Analytics 4 (Google): registra las páginas visitadas, la página de origen (si usted llega desde otro sitio, solo su dirección), datos del navegador y del dispositivo, la ubicación aproximada y los clics en botones de contacto, planes, servicios y artículos. Usa cookies propias (como _ga) para distinguir visitas. Las funciones de publicidad, remarketing y Google Signals están desactivadas. De los parámetros de la dirección, solo se registran los de campaña (utm_*) y los identificadores de anuncios de Google; los demás se eliminan antes del envío.',
    noStats:
      'Hoy el sitio no usa herramientas de estadística de uso: no se envía ninguna información de navegación a servicios de análisis. Si esto cambia, esta política se actualizará.',
    consent:
      'Usamos herramientas de estadística para entender qué páginas se visitan, qué botones se usan y cómo se comporta el sitio, y así mejorar el contenido y la atención. Solo se cargan después de que usted hace clic en "Aceptar" en el aviso de cookies. Si rechaza, no se envía nada a esas herramientas y el sitio funciona con normalidad.',
    choice:
      'Su elección se guarda solo en su navegador. Puede cambiarla o retirar el consentimiento en cualquier momento en "Preferencias de cookies", en el pie de página. Al retirarlo, se borran las cookies de Google Analytics creadas por este sitio y las herramientas dejan de cargarse.',
    sharingTitle: 'Compartición con proveedores',
    sharing:
      'Los datos descritos en esta página son tratados por los proveedores mencionados (Google, Cloudflare, GitHub y, cuando usted inicia una conversación, WhatsApp), según la política de privacidad de cada uno, y pueden procesarse fuera de Brasil. 55 Tech no vende datos de visitantes.',
    hostingTitle: 'Alojamiento',
    hosting:
      'El sitio está alojado en Cloudflare, que ofrece infraestructura de alojamiento, distribución de contenido y seguridad. Durante el acceso, datos técnicos como la dirección IP e información de la solicitud pueden tratarse para garantizar el funcionamiento, la disponibilidad y la seguridad del sitio. La dirección antigua (enricomendes55.github.io/55-Tech) sigue en GitHub Pages solo para redirigir a los visitantes hasta aquí, y GitHub también puede tratar esos datos técnicos en esos accesos.',
    questionsTitle: 'Dudas y solicitudes de privacidad',
    talk: {
      lead: 'Para dudas y solicitudes sobre esta política o sobre sus datos, hable con nosotros',
      email: 'por el correo',
      byWhatsApp: 'por',
      or: 'o',
      instagram: 'por Instagram',
      pageName: 'Privacidad',
    },
  },
  notFoundPage: {
    seoTitle: 'Página no encontrada',
    seoDescription:
      'La página que buscaba no existe. Vuelva al inicio o conozca los servicios de 55 Tech.',
    title: 'Esta página no existe.',
    description: 'La dirección puede haber cambiado o estar mal escrita.',
    home: 'Volver al inicio',
    services: 'Servicios',
    contact: 'Contacto',
  },
};

export const faq: NonNullable<ContentTranslation['faq']> = {
  eyebrow: 'Dudas',
  title: 'Preguntas frecuentes.',
  items: [
    {
      question: '¿Cuánto cuesta?',
      answer:
        'Los valores mostrados son el punto de partida, tanto en la suscripción mensual como en el proyecto puntual. La inversión depende del alcance, la complejidad y el plazo. Evaluamos su necesidad y, cuando hay sintonía, enviamos una propuesta con la inversión y las condiciones.',
    },
    {
      question: '¿Puedo contratar solo un servicio?',
      answer:
        'Sí. Cada servicio se puede contratar por separado o combinado con otros en una solución integrada, según la necesidad de su empresa.',
    },
    {
      question: '¿Cómo funciona el pago?',
      answer:
        'En el proyecto puntual, con un anticipo y cuotas ligadas a las entregas. En la suscripción, con una mensualidad, además de una inversión inicial de implementación. Las condiciones se definen en la propuesta y en el contrato.',
    },
    {
      question: '¿Cuántas revisiones están incluidas?',
      answer:
        'La cantidad de revisiones se define en la propuesta de cada proyecto, según el servicio y el alcance.',
    },
    {
      question: '¿Y si quiero cambiar algo durante el proyecto?',
      answer:
        'Lo que está en el alcance sigue lo acordado. Los pedidos fuera del alcance se evalúan y presupuestan antes, y solo se hacen con su aprobación.',
    },
    {
      question: '¿El alojamiento está incluido en los planes mensuales?',
      answer:
        'Sí. Todos los planes mensuales incluyen alojamiento gestionado para las soluciones contempladas en el alcance contratado. Los eventuales costos adicionales de dominio, infraestructura, licencias y servicios de terceros se informarán en la propuesta comercial.',
    },
    {
      question: '¿Y en el proyecto puntual, están incluidos el alojamiento y el dominio?',
      answer:
        'En el proyecto puntual son servicios de terceros, con costos informados por separado. Siempre que sea posible, quedan a nombre y bajo el control de su empresa, con acceso técnico autorizado para 55 Tech.',
    },
    {
      question: '¿Atienden empresas de otros países?',
      answer:
        'Sí. 55 Tech atiende en Brasil y en el exterior, en portugués, inglés y español, con atención consultiva y personalizada, de lunes a viernes.',
    },
    {
      question: '¿Hay mantenimiento después de la entrega?',
      answer:
        'El mantenimiento evolutivo y el acompañamiento continuo se pueden contratar en una suscripción mensual, desde el inicio o después de la entrega. La corrección de defectos sigue las condiciones del contrato y la legislación aplicable.',
    },
    {
      question: '¿Cómo funciona la Auditoría Digital 55?',
      answer:
        'Es un diagnóstico de su sitio actual, con un informe de prioridades y una reunión de presentación. El alcance y las condiciones se definen en la propuesta, antes de empezar.',
    },
    {
      question: '¿Garantizan resultados?',
      answer:
        'No. Trabajamos con diagnósticos, buenas prácticas e indicadores que se pueden seguir, pero la posición en Google, las recomendaciones de la inteligencia artificial y las ventas dependen de factores que ninguna empresa controla.',
    },
  ],
};

export const hiring: NonNullable<ContentTranslation['hiring']> = {
  eyebrow: 'Contratación',
  title: 'Cómo funciona la contratación.',
  description:
    'Condiciones claras desde el primer contacto. Los detalles de cada proyecto quedan en la propuesta y en el contrato.',
  terms: [
    {
      title: 'Presupuesto personalizado',
      description:
        'Cada proyecto o suscripción recibe su propio presupuesto. Los valores mostrados son el punto de partida: la propuesta final depende del alcance.',
    },
    {
      title: 'Propuesta antes de empezar',
      description:
        'Cada solicitud se evalúa antes. Cuando hay sintonía, la propuesta incluye alcance, etapas, plazo, inversión y número de revisiones. El trabajo comienza con la propuesta aprobada, el contrato formalizado, el anticipo confirmado y los materiales necesarios disponibles.',
    },
    {
      title: 'Pago según la modalidad',
      description:
        'En el proyecto puntual, un anticipo y cuotas ligadas a las entregas. En la suscripción, inversión inicial de implementación y mensualidad. Todo según la propuesta.',
    },
    {
      title: 'Cambios acordados',
      description:
        'Los pedidos fuera del alcance se evalúan y presupuestan antes, y solo se hacen con su aprobación.',
    },
    {
      title: 'Servicios de terceros aparte',
      description:
        'En los planes mensuales, el alojamiento gestionado de las soluciones contratadas está incluido. El dominio, las licencias, la infraestructura adicional y otros servicios de terceros, así como el alojamiento en proyectos puntuales, se informan por separado. Siempre que sea posible, quedan a nombre de su empresa.',
    },
    {
      title: 'Evolución continua',
      description:
        'Con la suscripción mensual, el acompañamiento continúa. En el proyecto puntual, se puede contratar después de la entrega, si tiene sentido.',
    },
  ],
  faqLink: { lead: '¿Tiene otra duda?', label: 'Vea las preguntas frecuentes →' },
  linkLabel: 'Vea cómo funciona la contratación →',
};
