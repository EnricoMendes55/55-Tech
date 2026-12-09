// Páginas, perguntas frequentes e contratação.
import type { ContentTranslation } from '../content';

export const pages: NonNullable<ContentTranslation['pages']> = {
  homePage: {
    seoTitle: 'Websites, Custom Software & App Development',
    seoDescription:
      'We build professional websites, custom software, apps and digital solutions. One-off projects and monthly plans. Online service in Brazil and abroad.',
  },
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
        'Your technology partner, from your first website to the growth of your business. 55 Tech brings together design, development and digital strategy to help companies build, modernize and grow their digital presence.',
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
    seoTitle: 'Contact & Request a Quote',
    seoDescription:
      'Talk to 55 Tech about your project. Request a quote for websites, custom software, apps, brand identity or monthly plans.',
    eyebrow: 'Contact',
    title: 'Request a quote.',
    description:
      'Tell us what you need and what your goal is. Our team will assess your request and, when there is a fit, prepare a tailored proposal. Our service is 100% online.',
    next: {
      eyebrow: 'After your request',
      title: 'What happens next.',
      description:
        'From the first contact to the start of the project, you know who is handling each step.',
    },
  },
  aboutPage: {
    seoTitle: 'About 55 Tech — Technology Solutions',
    seoDescription:
      'Meet 55 Tech, a Brazilian technology solutions company that brings together strategy, design and development, with 100% online service.',
    breadcrumb: 'About us',
    eyebrow: 'About 55 Tech',
    title: 'Technology at the service of business.',
    description:
      '55 Tech brings together strategy, design and development so that every delivery solves a real problem in your company.',
    storyTitle: 'Your technology partner, from your first website to the growth of your business.',
    intro: [
      '55 Tech is a Brazilian technology company, with 100% online service for clients in Brazil and abroad. We bring together design, development and digital strategy to help companies build, modernize and grow their digital presence.',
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
    seoTitle: 'Digital Solutions for Businesses',
    seoDescription:
      'Explore 55 Tech solutions: brand identity, websites, landing pages, custom software, apps and digital growth for businesses.',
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
    faqTitle: 'Questions about hiring this service.',
    auditOthersEyebrow: 'Services',
    auditOthersTitle: 'What 55 Tech does.',
  },
  insightsPage: {
    seoTitle: 'Insights 55: Technology for Business',
    seoDescription:
      'Practical articles about websites, technology subscriptions and digital presence to help companies and real estate agencies decide with clarity.',
    breadcrumb: 'Insights 55',
    eyebrow: 'Insights 55',
    title: 'Technology for business, made clear.',
    description:
      'Guides to help you make better decisions about your website, investment and digital presence, even if you never hire 55 Tech.',
    list: { eyebrow: 'Articles', title: 'Start here.' },
    author: 'By the 55 Tech team',
    reading: '{n} min read',
    updated: 'Updated on',
    pricesTitle: '55 Tech starting prices',
    pricesNote:
      'These are 55 Tech starting points, not a market average. The final investment depends on the scope and is defined in a proposal.',
    nextTitle: 'Next steps',
    relatedTitle: 'Keep reading.',
  },
  privacyPage: {
    seoTitle: 'Privacy Policy',
    seoDescription:
      'Read the 55 Tech privacy policy and learn how we handle information related to browsing and to our contact channels.',
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    collectsTitle: 'What this website collects',
    collects:
      'This website has no sign-up, uses no advertising cookies and does not keep the messages you write in the form: what happens to them is described under "Contact form". The technical data handled by hosting and usage statistics is described below.',
    currencyTitle: 'Price currency',
    currency:
      'When you choose the currency for prices, that choice is saved in your browser and is not sent to the website’s server. If you accept usage statistics, the currency that was on screen is recorded along with click events. If you ask for a quote, it may also appear in the message you yourself send through WhatsApp.',
    formTitle: 'Contact form',
    form: 'What you type in the form stays in your browser: it is not sent to the website’s server or to the analytics tools. The form only writes a message and opens WhatsApp on your device. Only when you confirm the sending in WhatsApp does the message reach 55 Tech, which may handle the data you sent (such as name, company and the need you described) for service, quotes and business relationship. That sending is also subject to WhatsApp’s privacy rules.',
    statsTitle: 'Usage statistics',
    cloudflare:
      'Cloudflare Web Analytics (Cloudflare): measures, in aggregate, pages visited and loading times. It uses no cookies. A Cloudflare script sends technical data such as the page accessed, the referring page (if you come from another site, only its address) and the browser and device type; Cloudflare also receives the IP address, as with any internet access.',
    google:
      'Google Analytics 4 (Google): records pages visited, referring page (if you come from another site, only its address), browser and device data, approximate location and clicks on contact, plan, service and article buttons. It uses first-party cookies (such as _ga) to tell visits apart. Advertising, remarketing and Google Signals features are turned off. Of the address parameters, only campaign ones (utm_*) and Google ad identifiers are recorded; the others are removed before sending.',
    noStats:
      'The website currently uses no usage statistics tools: no browsing information is sent to analytics services. If that changes, this policy will be updated.',
    consent:
      'We use analytics tools to understand which pages are visited, which buttons are used and how the site performs, so we can improve content and service. They are only loaded after you click "Accept" in the cookie notice. If you decline, nothing is sent to these tools and the site works normally.',
    choice:
      'Your choice is saved only in your browser. You can change it or withdraw consent at any time under "Cookie preferences", in the footer. When you withdraw, the Google Analytics cookies created by this site are deleted and the tools are no longer loaded.',
    sharingTitle: 'Sharing with providers',
    sharing:
      'The data described on this page is processed by the providers mentioned (Google, Cloudflare, GitHub and, when you start a conversation, WhatsApp), under each one’s privacy policy, and may be processed outside Brazil. 55 Tech does not sell visitor data.',
    hostingTitle: 'Hosting',
    hosting:
      'The website is hosted on Cloudflare, which provides hosting, content delivery and security infrastructure. During access, technical data such as IP address and request information may be processed to keep the website working, available and secure. The old address (enricomendes55.github.io/55-Tech) remains on GitHub Pages only to forward visitors here, and GitHub may also process this technical data on those visits.',
    questionsTitle: 'Questions and privacy requests',
    talk: {
      lead: 'For questions and requests about this policy or about your data, talk to us',
      email: 'by email at',
      byWhatsApp: 'on',
      or: 'or',
      instagram: 'on Instagram',
      pageName: 'Privacy',
    },
  },
  notFoundPage: {
    seoTitle: 'Page not found',
    seoDescription:
      'The page you were looking for does not exist. Go back home or explore 55 Tech services.',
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
        'For one-off projects, with a down payment and installments tied to deliveries. For subscriptions, with a monthly fee, besides an initial setup investment. Terms are defined in the proposal and contract.',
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
      question: 'Is hosting included in the monthly plans?',
      answer:
        'Yes. All monthly plans include managed hosting for the solutions covered by the agreed scope. Any additional costs for domain, infrastructure, licenses and third-party services will be stated in the commercial proposal.',
    },
    {
      question: 'For one-off projects, are hosting and domain included?',
      answer:
        'In one-off projects, these are third-party services, with costs listed separately. Whenever possible, they stay in your company’s name and under its control, with authorized technical access for 55 Tech.',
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
        'For one-off projects, a down payment and installments tied to deliveries. For subscriptions, an initial setup investment and a monthly fee. All as set out in the proposal.',
    },
    {
      title: 'Changes agreed first',
      description:
        'Requests outside the scope are assessed and quoted first, and only carried out with your approval.',
    },
    {
      title: 'Third-party services billed separately',
      description:
        'In the monthly plans, managed hosting for the contracted solutions is included. Domain, licenses, additional infrastructure and other third-party services, as well as hosting in one-off projects, are listed separately. Whenever possible, they stay in your company’s name.',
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
