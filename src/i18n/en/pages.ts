// Páginas, perguntas frequentes e contratação.
import type { ContentTranslation } from '../content';

export const pages: NonNullable<ContentTranslation['pages']> = {
  homeSections: {
    services: {
      eyebrow: 'Services',
      title: 'Complete digital solutions, from logo to app.',
      description:
        'Hire a specific service or combine several in an integrated project. Each one starts from a concrete problem in your company.',
    },
    process: {
      eyebrow: 'Process',
      title: 'How it works, from the first conversation to delivery.',
      description: 'A simple path, with the scope agreed before we start and no surprises midway.',
      formatsTitle: 'Ways of working',
    },
    about: {
      eyebrow: 'About 55 Tech',
      title: 'Technology at the service of business.',
      paragraphs: [
        '55 Tech brings together strategy, design and development so that every delivery solves a real problem in your company.',
        'We do a defined set of things well, with close attention to each project and honest talk about what technology can deliver.',
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Shall we talk about your project?',
      description:
        'Tell us what you need and what your goal is. The first conversation comes with no commitment.',
    },
  },
  contactPage: {
    seoTitle: 'Contact',
    seoDescription:
      'Request a quote from 55 Tech: tell us your need and your goal. We assess each request and, when there is a fit, prepare a proposal.',
    eyebrow: 'Contact',
    title: 'Request a quote.',
    description:
      'Tell us what you need and what your goal is. Our team will assess your request and, when there is a fit, prepare a tailored proposal.',
    next: {
      eyebrow: 'After your request',
      title: 'What happens next.',
      description:
        'From the first contact to the start of the project, you know who is handling each step.',
    },
  },
  aboutPage: {
    seoTitle: 'About us',
    seoDescription:
      '55 Tech brings together strategy, design and development so every delivery solves a real problem in your company. See how we work.',
    breadcrumb: 'About us',
    eyebrow: 'About 55 Tech',
    title: 'Technology at the service of business.',
    description:
      '55 Tech brings together strategy, design and development so that every delivery solves a real problem in your company.',
    storyTitle: 'Technology with purpose. Projects with real attention.',
    intro: [
      '55 Tech is a Brazilian company offering complete digital solutions, with consultative, tailored support in Brazil and abroad. We combine strategy, design and development to help companies grow through technology.',
      'We work with an independent structure and a close approach, following each project from understanding the problem to delivering the solution.',
      'Our work is organized into six services: visual identity, landing pages, professional websites, custom systems, apps, and digital growth and visibility, which can be hired individually or combined, as a monthly subscription or a one-off project.',
    ],
    quote:
      'We believe a good project starts with a clear conversation, well-defined goals and technical choices that make sense for each business.',
    closing: [
      'That is why we value transparency, attention to detail and solutions that are useful, efficient and possible to maintain and grow.',
      'The 55 Tech website itself reflects this philosophy: a fast, accessible, responsive experience built with care for technical quality.',
    ],
    servicesLink: 'See our services →',
    guideTitle: 'What guides us',
  },
  servicesPage: {
    seoTitle: 'Services',
    seoDescription:
      'Visual identity, landing pages, websites, systems, apps and digital growth: 55 Tech services, hired separately or combined.',
    eyebrow: 'Services',
    title: 'Complete digital solutions, from logo to app.',
    description:
      'Hire a specific service or combine several in an integrated project. Each one starts from a concrete problem in your company.',
    formats: {
      eyebrow: 'Ways of working',
      title: 'From one-off projects to ongoing support.',
      description:
        'Each service can be hired in the format that makes most sense for your company right now.',
    },
  },
  servicePage: {
    auditEyebrow: 'First assessment',
    serviceEyebrow: 'Service {number}',
    goal: 'Goal',
    combinesWith: 'Pairs well with',
    combinesNote: 'Hired separately or in an integrated project, depending on the scope.',
    howItWorks: 'How it works',
    othersEyebrow: 'Other services',
    othersTitle: 'See also.',
    auditOthersEyebrow: 'Services',
    auditOthersTitle: 'What 55 Tech does.',
  },
  privacyPage: {
    seoTitle: 'Privacy',
    seoDescription:
      'How the 55 Tech website handles your data: what is collected, the form, WhatsApp and hosting.',
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    collectsTitle: 'What this website collects',
    collects:
      'This website has no sign-up, uses no advertising cookies and does not store the messages you write. The technical data handled by hosting and usage statistics is described below.',
    currencyTitle: 'Price currency',
    currency:
      'When you choose the currency for viewing prices, that choice is saved only in your browser. It is not sent to 55 Tech, except inside the quote message you send yourself through WhatsApp.',
    formTitle: 'Contact form',
    form: 'The form only puts together a message and opens WhatsApp on your device. Sending happens through WhatsApp, when you confirm, and follows that service’s privacy rules.',
    statsTitle: 'Usage statistics',
    cloudflare:
      'We use Cloudflare Web Analytics to measure, in aggregate, which pages are visited and how long they take to load. It uses no cookies and stores nothing in your browser. On each visit, a Cloudflare script sends technical data, such as the page visited, the referring page, the type of browser and device and loading times. Cloudflare also receives your IP address, as in any internet access.',
    google:
      'When enabled, we use Google Analytics to understand which pages are visited and which buttons are clicked. It is only loaded after you accept it in the cookie notice. If you decline, no browsing information is sent. Your choice is saved only in your browser and can be changed under "Cookie preferences", in the footer.',
    noStats:
      'The website currently uses no usage statistics tools: no browsing information is sent to analytics services. If that changes, this policy will be updated.',
    hostingTitle: 'Hosting',
    hosting:
      'The website is hosted on Cloudflare, which provides hosting, content delivery and security infrastructure. During access, technical data such as IP address and request information may be processed to keep the website working, available and secure. The old address (enricomendes55.github.io/55-Tech) remains on GitHub Pages only to forward visitors here, and GitHub may also process this technical data on those visits.',
    questionsTitle: 'Questions',
    talk: {
      lead: 'Talk to us',
      email: 'by email at',
      byWhatsApp: 'on',
      or: 'or',
      instagram: 'on Instagram',
      pageName: 'Privacy',
    },
  },
  notFoundPage: {
    seoTitle: 'Page not found',
    title: 'This page does not exist.',
    description: 'The address may have changed or been typed incorrectly.',
    home: 'Back to home',
    services: 'Services',
    contact: 'Contact',
  },
};

export const faq: NonNullable<ContentTranslation['faq']> = {
  eyebrow: 'Questions',
  title: 'Frequently asked questions.',
  items: [
    {
      question: 'How much does it cost?',
      answer:
        'The prices shown are the starting point, both for the monthly subscription and for one-off projects. The investment depends on scope, complexity and timeline. We assess your needs and, when there is a fit, send a proposal with the investment and terms.',
    },
    {
      question: 'Can I hire just one service?',
      answer:
        'Yes. Each service can be hired on its own or combined with others in an integrated solution, depending on what your company needs.',
    },
    {
      question: 'How does payment work?',
      answer:
        'For one-off projects, with a down payment and installments tied to deliveries. For subscriptions, with a monthly fee, and there may be an initial setup investment. Terms are defined in the proposal and contract.',
    },
    {
      question: 'How many revisions are included?',
      answer:
        'The number of revisions is defined in each project’s proposal, according to the service and scope.',
    },
    {
      question: 'What if I want to change something during the project?',
      answer:
        'What is in scope goes as agreed. Requests outside the scope are assessed and quoted first, and only carried out with your approval.',
    },
    {
      question: 'Are hosting and domain included?',
      answer:
        'For one-off projects, these are third-party services, with costs listed separately. In the monthly plans, managed hosting may be part of it, within the agreed limits. Whenever possible, services stay in your company’s name and under its control, with authorized technical access for 55 Tech.',
    },
    {
      question: 'Do you work with companies in other countries?',
      answer:
        'Yes. 55 Tech serves clients in Brazil and abroad, in Portuguese, English and Spanish, with consultative, tailored support, Monday to Friday.',
    },
    {
      question: 'Is there maintenance after delivery?',
      answer:
        'Evolving maintenance and ongoing support can be hired as a monthly subscription, from the start or after delivery. Fixing defects follows the contract terms and applicable law.',
    },
    {
      question: 'How does the Digital Audit 55 work?',
      answer:
        'It is an assessment of your current website, with a report of priorities and a meeting to present it. Scope and terms are defined in a proposal before we start.',
    },
    {
      question: 'Do you guarantee results?',
      answer:
        'No. We work with assessments, good practices and indicators you can follow, but Google rankings, recommendations by artificial intelligence and sales depend on factors no company controls.',
    },
  ],
};

export const hiring: NonNullable<ContentTranslation['hiring']> = {
  eyebrow: 'Hiring',
  title: 'How hiring works.',
  description:
    'Clear terms from the first contact. The details of each project are in the proposal and contract.',
  terms: [
    {
      title: 'Tailored quote',
      description:
        'Each project or subscription gets its own quote. The prices shown are the starting point: the final proposal depends on the scope.',
    },
    {
      title: 'Proposal before starting',
      description:
        'Each request is assessed first. When there is a fit, the proposal sets out scope, stages, timeline, investment and number of revisions. Work begins once the proposal is approved, the contract is signed, the down payment is confirmed and the necessary materials are available.',
    },
    {
      title: 'Payment by type',
      description:
        'For one-off projects, a down payment and installments tied to deliveries. For subscriptions, a monthly fee and, where applicable, a setup investment. All as set out in the proposal.',
    },
    {
      title: 'Changes agreed first',
      description:
        'Requests outside the scope are assessed and quoted first, and only carried out with your approval.',
    },
    {
      title: 'Third-party services billed separately',
      description:
        'Domain, licenses, hosting and other third-party services are listed separately, except what the proposal includes in the subscription. Whenever possible, they stay in your company’s name.',
    },
    {
      title: 'Ongoing evolution',
      description:
        'With a monthly subscription, the follow-up continues. For one-off projects, it can be hired after delivery, if it makes sense.',
    },
  ],
  faqLink: { lead: 'Have another question?', label: 'See frequently asked questions →' },
  linkLabel: 'See how hiring works →',
};
