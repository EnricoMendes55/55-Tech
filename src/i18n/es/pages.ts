// Páginas, perguntas frequentes e contratação.
import type { ContentTranslation } from '../content';

export const pages: NonNullable<ContentTranslation['pages']> = {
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
        '55 Tech une estrategia, diseño y desarrollo para que cada entrega resuelva un problema real de su empresa.',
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
    seoTitle: 'Contacto',
    seoDescription:
      'Pida un presupuesto a 55 Tech: cuente su necesidad y su objetivo. Evaluamos cada solicitud y, si hay sintonía, preparamos una propuesta.',
    eyebrow: 'Contacto',
    title: 'Pida un presupuesto.',
    description:
      'Cuéntenos qué necesita y cuál es su objetivo. Nuestro equipo evaluará su solicitud y, cuando haya sintonía, preparará una propuesta personalizada.',
    next: {
      eyebrow: 'Después de la solicitud',
      title: 'Qué sucede después.',
      description:
        'Desde el primer contacto hasta el inicio del proyecto, usted sabe quién se ocupa de cada etapa.',
    },
  },
  aboutPage: {
    seoTitle: 'Quiénes somos',
    seoDescription:
      '55 Tech une estrategia, diseño y desarrollo para que cada entrega resuelva un problema real de su empresa. Conozca cómo trabajamos.',
    breadcrumb: 'Quiénes somos',
    eyebrow: 'Sobre 55 Tech',
    title: 'Tecnología al servicio del negocio.',
    description:
      '55 Tech une estrategia, diseño y desarrollo para que cada entrega resuelva un problema real de su empresa.',
    storyTitle: 'Tecnología con propósito. Proyectos con atención de verdad.',
    intro: [
      '55 Tech es una empresa brasileña de soluciones digitales completas, con atención consultiva y personalizada en Brasil y en el exterior. Unimos estrategia, diseño y desarrollo para ayudar a las empresas a evolucionar con la tecnología.',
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
    seoTitle: 'Servicios',
    seoDescription:
      'Identidad visual, landing pages, sitios, sistemas, aplicaciones y crecimiento digital: servicios de 55 Tech, por separado o combinados.',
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
    auditOthersEyebrow: 'Servicios',
    auditOthersTitle: 'Lo que hace 55 Tech.',
  },
  privacyPage: {
    seoTitle: 'Privacidad',
    seoDescription:
      'Cómo el sitio de 55 Tech trata sus datos: qué se recopila, el formulario, WhatsApp y el alojamiento.',
    eyebrow: 'Privacidad',
    title: 'Política de privacidad',
    collectsTitle: 'Qué recopila este sitio',
    collects:
      'Este sitio no tiene registro, no usa cookies publicitarias y no almacena los mensajes que usted escribe. Los datos técnicos tratados en el alojamiento y en las estadísticas de uso se describen a continuación.',
    currencyTitle: 'Moneda de los precios',
    currency:
      'Cuando usted elige la moneda en la que quiere ver los precios, esa elección se guarda solo en su navegador. No se envía a 55 Tech, salvo dentro del mensaje de presupuesto que usted mismo envía por WhatsApp.',
    formTitle: 'Formulario de contacto',
    form: 'El formulario solo arma un mensaje y abre WhatsApp en su dispositivo. El envío se hace por WhatsApp, cuando usted confirma, y sigue las reglas de privacidad de ese servicio.',
    statsTitle: 'Estadísticas de uso',
    cloudflare:
      'Usamos Cloudflare Web Analytics para medir, de forma agregada, qué páginas se visitan y cuánto tardan en cargar. No usa cookies ni guarda información en su navegador. En cada visita, un script de Cloudflare envía datos técnicos, como la página visitada, la página de origen, el tipo de navegador y de dispositivo y los tiempos de carga. Cloudflare también recibe la dirección IP, como en cualquier acceso por internet.',
    google:
      'Cuando está activado, usamos Google Analytics para entender qué páginas se visitan y en qué botones se hace clic. Solo se carga después de que usted acepta en el aviso de cookies. Si rechaza, no se envía ninguna información de navegación. Su elección se guarda solo en su navegador y puede cambiarse en "Preferencias de cookies", en el pie de página.',
    noStats:
      'Hoy el sitio no usa herramientas de estadística de uso: no se envía ninguna información de navegación a servicios de análisis. Si esto cambia, esta política se actualizará.',
    hostingTitle: 'Alojamiento',
    hosting:
      'El sitio está alojado en Cloudflare, que ofrece infraestructura de alojamiento, distribución de contenido y seguridad. Durante el acceso, datos técnicos como la dirección IP e información de la solicitud pueden tratarse para garantizar el funcionamiento, la disponibilidad y la seguridad del sitio. La dirección antigua (enricomendes55.github.io/55-Tech) sigue en GitHub Pages solo para redirigir a los visitantes hasta aquí, y GitHub también puede tratar esos datos técnicos en esos accesos.',
    questionsTitle: 'Dudas',
    talk: {
      lead: 'Hable con nosotros',
      email: 'por el correo',
      byWhatsApp: 'por',
      or: 'o',
      instagram: 'por Instagram',
      pageName: 'Privacidad',
    },
  },
  notFoundPage: {
    seoTitle: 'Página no encontrada',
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
        'En el proyecto puntual, con un anticipo y cuotas ligadas a las entregas. En la suscripción, con una mensualidad, y puede haber una inversión inicial de implementación. Las condiciones se definen en la propuesta y en el contrato.',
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
      question: '¿El alojamiento y el dominio están incluidos?',
      answer:
        'En el proyecto puntual son servicios de terceros, con costos informados por separado. En los planes mensuales, el alojamiento gestionado puede formar parte, dentro de los límites contratados. Siempre que sea posible, los servicios quedan a nombre y bajo control de su empresa, con acceso técnico autorizado para 55 Tech.',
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
        'En el proyecto puntual, un anticipo y cuotas ligadas a las entregas. En la suscripción, mensualidad y, cuando corresponda, inversión de implementación. Todo según la propuesta.',
    },
    {
      title: 'Cambios acordados',
      description:
        'Los pedidos fuera del alcance se evalúan y presupuestan antes, y solo se hacen con su aprobación.',
    },
    {
      title: 'Servicios de terceros aparte',
      description:
        'El dominio, las licencias, el alojamiento y otros servicios de terceros se informan por separado, salvo lo que la propuesta incluya en la suscripción. Siempre que sea posible, quedan a nombre de su empresa.',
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
