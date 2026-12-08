// Home e seções compartilhadas: hero, diferenciais, guia, soluções integradas, processo e equipe.
import type { ContentTranslation } from '../content';

export const home: ContentTranslation = {
  homeHero: {
    eyebrow: 'Custom digital solutions',
    titleStart: 'Websites, systems and digital solutions',
    titleHighlight: 'for your company.',
    description:
      'We build technology that strengthens your digital presence, simplifies processes and keeps up with your business as it grows.',
    solutionsCta: { label: 'Explore our solutions' },
    highlights: [
      { text: 'Scope and investment agreed before we start' },
      { text: 'Close support, from start to finish' },
      { text: 'Serving clients in Brazil and abroad' },
    ],
    mockup: {
      alt: 'Concept demo of 55 Tech solutions: on the laptop, the website of a fictional company; on the tablet, a management dashboard with the day’s orders and deliveries; on the phone, an app tracking one of those orders.',
      caption: 'Concept demo: website, management system and app.',
    },
  },
  differentiators: [
    {
      title: 'Strategy before screens',
      description: 'First we understand the business goal. Only then do we decide what to build.',
    },
    { title: 'Clear scope', description: 'Scope, timeline and investment agreed before we start.' },
    {
      title: 'Measurable results',
      description:
        'We work with indicators and improvements you can follow, without promising the top spot on Google or guaranteed sales.',
    },
    {
      title: 'Plain language',
      description: 'We explain every decision without jargon, so you know what you are hiring.',
    },
  ],
  guide: {
    eyebrow: 'Where to start',
    title: 'Which solution makes sense for your company?',
    description:
      'You don’t need to know the name of the service. Find the situation closest to yours.',
    situations: [
      {
        situation:
          'My company has no defined brand yet, or the current one no longer represents the business.',
      },
      {
        situation:
          'I am launching a campaign, product or offer and need a page to collect contacts.',
      },
      { situation: 'I need a website that presents the company with credibility.' },
      { situation: 'We run our processes on spreadsheets, paper or scattered messages.' },
      { situation: 'Customers or staff need an app in their daily routine.' },
      { situation: 'The company is hard to find online or gets few contacts from it.' },
      { situation: 'I already have a website, but I don’t know what to improve first.' },
      { situation: 'I need more than one of these solutions.' },
    ],
    closing: {
      lead: 'Still unsure?',
      linkLabel: 'Request a quote',
      trail: 'and tell us your case.',
    },
    heroLink: { lead: 'Not sure where to start?', label: 'See which solution makes sense →' },
  },
  integratedSolutions: {
    eyebrow: 'Integrated solutions',
    title: 'Hire one service or combine several in a single project.',
    description:
      '55 Tech services work on their own or together. When the project calls for it, website, system and app can share data and processes, so your team stops typing the same information in different places.',
    example:
      'An order placed on the website or app goes straight to the management system, and the customer follows its progress in the app.',
    scopeNote:
      'Integration is not automatic: it is defined in the scope of each project, and you only hire what makes sense for your company.',
    diagram: {
      nodes: [{ label: 'Website' }, { label: 'System' }, { label: 'App' }],
      hub: 'Shared data and processes',
    },
    quoteLinkLabel: 'Request a quote for an integrated solution →',
    benefits: [
      {
        title: 'One team from start to finish',
        description: 'Those who plan are the ones who follow delivery and growth.',
      },
      {
        title: 'Connected information',
        description: 'Data entered once and used wherever it is needed.',
      },
      {
        title: 'Growth in stages',
        description: 'Start with one service and integrate the others when it makes sense.',
      },
    ],
  },
  steps: [
    {
      title: 'First conversation',
      description: 'We get to know your business, where the company is and what you need to solve.',
    },
    {
      title: 'Assessment and proposal',
      description:
        'We assess your needs and, when there is a fit, present a proposal with defined scope, timeline and investment.',
    },
    {
      title: 'Design and development',
      description: 'We build the solution in stages, with your approval along the way.',
    },
    {
      title: 'Delivery',
      description: 'We publish, test and explain how to use and maintain what was delivered.',
    },
    {
      title: 'Follow-up',
      description: 'If it makes sense, we continue with improvements, maintenance and analysis.',
    },
  ],
  afterRequestSteps: [
    {
      title: 'We receive your request',
      description:
        'Crislaine, from Service and Customer Success, organizes the information and gets back to you.',
    },
    {
      title: 'We understand the need',
      description:
        'We talk about the goal, the desired timeline and what your company already has. Technical questions are assessed by Enrico, from Product and Technology.',
    },
    {
      title: 'Tailored proposal',
      description:
        'When there is a fit, we prepare a proposal with scope, stages, timeline, investment and payment terms.',
    },
    {
      title: 'The project starts',
      description:
        'Work begins once the proposal is approved, the contract is signed, the down payment is confirmed and the necessary materials are available. From there, we move in stages and deliveries.',
    },
  ],
  negotiationNote: 'Negotiation is led by Dr. Michel, from Business.',
  workFormats: [
    {
      title: 'Monthly subscription',
      description:
        'Ongoing development, maintenance and evolution, in the 55 Essential, Growth and Prime plans or tailored, with scope and capacity defined in a proposal.',
    },
    {
      title: 'One-off projects',
      description:
        'Website, landing page, visual identity, system or app, with scope, stages and investment defined in a proposal.',
    },
    {
      title: 'Consulting and optimization',
      description:
        'Website audit, technical SEO, UX and analytics, with scope defined in a proposal.',
    },
  ],
  members: [
    {
      role: 'CEO · Product and Technology',
      description:
        'Responsible for product and technology direction, development, quality and delivery of the solutions.',
    },
    {
      name: 'Dr. Michel Balvedi',
      role: 'Partner · Business',
      description:
        'Responsible for business development, networking, commercial relationships, prospecting and sales.',
    },
    {
      role: 'Service and Customer Success',
      description:
        'Responsible for administrative service, client relationships, follow-up and support.',
    },
  ],
  teamSection: { eyebrow: 'Team', title: 'The people behind every project.' },
  teamPreview: { title: 'Who is behind 55 Tech', linkLabel: 'Meet the team →' },
};
