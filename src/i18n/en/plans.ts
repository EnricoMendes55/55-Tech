// Planos mensais e informações comerciais junto dos preços.
import type { ContentTranslation } from '../content';

export const commercial: NonNullable<ContentTranslation['commercial']> = {
  subscriptionFrom: 'Subscription starting at',
  oneOffFrom: 'One-off project from',
  perMonth: '/month',
  oneOffNote:
    'Starting reference prices. The final investment is defined according to the scope and needs of each project.',
  subscriptionNote:
    'Starting reference monthly fees. Scope, setup, features and terms are defined in a tailored proposal.',
  setupNote:
    'Besides the monthly fee, there is an initial setup investment. A subscription is not a project paid in installments.',
  serviceNotes: {
    aplicativos:
      'The starting price refers to an installable web app with a small scope. Android and iOS apps are quoted according to the scope.',
  },
  monthlyMeaning: {
    'identidade-visual': 'In the subscription: follow-up and evolution of your brand.',
    'landing-pages': 'In the subscription: maintenance, adjustments and evolution of the page.',
    'sites-profissionais':
      'In the subscription: maintenance, updates and evolution of the website.',
    'sistemas-personalizados':
      'In the subscription: maintenance, support and evolution of the system.',
    aplicativos: 'In the subscription: maintenance, support and evolution of the app.',
    'crescimento-e-visibilidade-digital':
      'In the subscription: ongoing follow-up of digital visibility and metrics.',
  },
};

export const plans: NonNullable<ContentTranslation['plans']> = {
  eyebrow: 'Technology subscription',
  title: 'Your business evolves. Your technology keeps up.',
  description:
    'Count on an ongoing technology partnership to build, maintain and grow your digital solutions, with an investment suited to each stage of your business.',
  recommended: 'Recommended',
  cta: 'I want {plan}',
  detailsLink: 'Compare the plans in detail →',
  labels: {
    setup: 'At setup',
    recurring: 'Every month',
    setupFee: '+ initial setup, defined in the proposal',
    extras: 'Can be added to the plan',
    extrasNote:
      'Not included in the starting price: quoted by scope and capacity, and may change the monthly fee.',
  },
  limits: {
    one: 'Up to {requests} small adjustment per month, taking up to {time}',
    many: 'Up to {requests} small adjustments per month, {time} in total',
    minutes: '{n} minutes',
    hours: '{n} hours',
    short: '{requests} · up to {time}',
    shortMinutes: '{n}\u00A0min',
    shortHours: '{n}\u00A0h',
  },
  items: [
    {
      positioning: 'To get started',
      audience:
        'Small businesses and professionals who need to establish a professional digital presence.',
      setup: [
        'Basic visual identity: logo, colors, typography and essential digital files',
        'Institutional landing page',
        'Google Business Profile: initial setup, when eligible',
        'Basic technical SEO',
        'Google Search Console setup',
      ],
      recurring: ['Managed hosting and SSL certificate', 'Technical support'],
    },
    {
      positioning: 'To grow',
      audience:
        'Companies that want a more professional digital presence, to capture opportunities and track results.',
      setup: [
        'Full visual identity: logo and variations, colors, typography, usage guide and digital files',
        'Business website with up to 5 pages',
        '1 additional landing page for campaigns',
        'Google Business Profile: setup and optimization, when eligible',
        'Google Search Console',
        'Analytics, with privacy and consent where applicable',
        'Simple automations, according to the scope hired',
      ],
      recurring: [
        'Managed hosting and SSL certificate',
        'Monthly performance report',
        'Quarterly follow-up meeting',
        'Priority technical support',
        'Technical SEO and periodic optimizations, within the capacity hired',
      ],
    },
    {
      positioning: 'To go further',
      audience:
        'Companies that want to invest in digitalization, automation, systems and artificial intelligence.',
      setup: [
        'Full visual identity: logo and variations, colors, typography, usage guide and digital files',
        'Custom professional website',
        'Up to 2 additional landing pages for campaigns',
        'Google Business Profile: setup and optimization, when eligible',
        'Google Search Console and analytics',
      ],
      recurring: [
        'Managed hosting and SSL certificate',
        'Monthly performance report',
        'Monthly follow-up meeting',
        'Priority technical support',
        'SEO and digital visibility follow-up',
      ],
      extras: [
        'Custom systems',
        'Custom CRM',
        'Installable web apps',
        'Process automations',
        'Integrations between systems',
        'Artificial intelligence',
      ],
    },
  ],
  page: {
    seoTitle: 'Monthly Website & Technology Plans',
    seoDescription:
      'Meet the Essential, Growth and Prime plans. Websites and technology by subscription from {price}/month, with setup defined in a commercial proposal.',
    title: 'Monthly website and technology plans.',
    breadcrumb: 'Plans',
    plansLink: 'See the plans',
    compareLink: 'Compare plans',
    what: {
      eyebrow: 'How it works',
      title: 'You don’t need an in-house technology department.',
      description:
        'You can count on 55 Tech. With a technology subscription, a monthly fee covers ongoing follow-up, with scope and capacity defined in a proposal.',
      cards: [
        {
          title: 'Who it is for',
          description:
            'For companies and professionals who want to maintain and grow their digital presence without starting a new project for every need.',
        },
        {
          title: 'Ongoing follow-up',
          description:
            'Maintenance, updates and improvements by people who already know your business.',
        },
        {
          title: 'Planned evolution',
          description: 'Priorities are agreed over time, within the capacity hired.',
        },
      ],
    },
    list: { eyebrow: 'Plans', title: 'Three levels of follow-up.' },
    comparison: {
      eyebrow: 'Comparison',
      title: 'What changes between levels.',
      caption: 'Comparison of the monthly plans',
      feature: 'Feature',
      included: 'Included',
      notIncluded: 'Not included',
      adjustments: 'Small adjustments per month',
      note: 'General reference. The capacity and features of each contract are defined in a proposal.',
      rows: [
        { label: 'Visual identity', essential: 'Basic', growth: 'Full', prime: 'Full' },
        { label: 'Website', essential: 'Landing page', growth: 'Up to 5 pages', prime: 'Custom' },
        { label: 'Campaign landing pages', growth: '1', prime: 'Up to 2' },
        { label: 'Hosting and SSL' },
        {
          label: 'Google profile (if eligible)',
          essential: 'Setup',
          growth: 'Setup and optimi\u00ADzation',
          prime: 'Setup and optimi\u00ADzation',
        },
        {
          label: 'SEO',
          essential: 'Basic technical',
          growth: 'Technical, periodic',
          prime: 'With visibi\u00ADlity',
        },
        { label: 'Search Console' },
        { label: 'Analytics' },
        { label: 'Monthly report' },
        { label: 'Automations', growth: 'Simple', prime: 'By compo\u00ADsition' },
        { label: 'Systems, CRM, apps and AI', prime: 'By compo\u00ADsition' },
        { label: 'Meeting', growth: 'Quar\u00ADterly', prime: 'Monthly' },
        { label: 'Technical support' },
        { label: 'Priority support' },
      ],
    },
    modes: {
      eyebrow: 'Ways to hire',
      title: 'Monthly subscription or one-off project.',
      cards: [
        {
          title: 'Monthly subscription',
          description:
            'An ongoing relationship: services, follow-up, maintenance or evolution, according to the scope hired. It is not a project paid in installments.',
        },
        {
          title: 'One-off project',
          description:
            'A delivery with a start and an end, with scope, stages and investment defined in a proposal.',
        },
      ],
    },
    setup: {
      eyebrow: 'Setup',
      title: 'How we start.',
      description:
        'The initial setup is the creation, configuration and development of the solutions hired. It is a separate investment, defined in the proposal.',
      steps: [
        {
          title: 'Conversation and assessment',
          description: 'We understand the business, what already exists and what needs solving.',
        },
        {
          title: 'Proposal',
          description: 'We define scope, setup, monthly fee, support capacity and terms.',
        },
        {
          title: 'Setup',
          description:
            'It begins once the proposal is approved, the contract is signed, the down payment is confirmed and the necessary materials are available.',
        },
      ],
    },
    monthly: {
      eyebrow: 'Every month',
      title: 'How monthly evolution works.',
      description:
        'The monthly fee covers maintenance, managed hosting, support, follow-up and capacity for evolution according to the plan. What is created at setup is not delivered again every month.',
      steps: [
        {
          title: 'Agreed priorities',
          description: 'You tell us what you need and we decide what comes first.',
        },
        {
          title: 'Execution',
          description: 'We carry out updates and improvements within the plan’s capacity.',
        },
        { title: 'Follow-up', description: 'We review what was done and the next steps.' },
      ],
    },
    terms: {
      eyebrow: 'Terms',
      title: 'Limits and hiring terms.',
      cards: [
        {
          title: 'Small adjustments',
          description:
            'Specific changes to content, images, information or simple settings. The number of requests and the monthly time apply together. Larger demands are quoted separately.',
        },
        {
          title: 'Technical support',
          description:
            'Every plan includes support to fix problems in the solutions hired. New features and evolutive changes are a different kind of request.',
        },
        {
          title: 'Priority',
          description:
            'Priority support means priority in the request queue, on business days. It is not 24-hour service or immediate resolution.',
        },
        {
          title: 'Third-party costs',
          description:
            'Domain, additional infrastructure, licenses, APIs and third-party tools, including artificial intelligence, are clarified in the proposal when they apply.',
        },
        {
          title: 'What the plans do not cover',
          description:
            'Social media management, paid traffic management, unlimited development or support, and guaranteed search rankings or results.',
        },
        {
          title: 'Contract',
          description:
            'Minimum term, cancellation, intellectual property, price adjustments and other terms are set in the contract.',
        },
      ],
    },
    custom: {
      title: 'Need something different?',
      description:
        'Systems, CRM, installable web apps, automations, integrations and artificial intelligence can be added starting from Prime. Each is sized by scope and setup, and the monthly fee may be above the starting price.',
      cta: 'Request a custom proposal',
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions about the plans.',
      items: [
        {
          question: 'What is technology by subscription?',
          answer:
            'It is a monthly relationship in which 55 Tech builds the solutions at setup and then looks after them: managed hosting, maintenance, support and evolution within the limits of your plan.',
        },
        {
          question: 'Is hosting included in the monthly plans?',
          answer:
            'Yes. All monthly plans include managed hosting for the solutions covered by the agreed scope. Any additional costs for domain, infrastructure, licenses and third-party services will be stated in the commercial proposal.',
        },
        {
          question: 'Which plan fits my company?',
          answer:
            'Essential is for those who need to establish a professional presence. Growth is for those who want a company website, campaigns and follow-up of results. Prime is for those investing in digitalization, with systems and automations composed by scope.',
        },
        {
          question: 'Is the monthly fee a project paid in installments?',
          answer:
            'No. A subscription is an ongoing relationship of services, follow-up, maintenance or evolution. A one-off project is a different way to hire.',
        },
        {
          question: 'Is there a setup fee?',
          answer:
            'Yes. Besides the monthly fee, there is an initial setup investment, sized according to the scope and defined in a tailored proposal.',
        },
        {
          question: 'What defines my monthly fee?',
          answer:
            'Scope, complexity, monthly capacity for support and evolution, infrastructure, integrations, third-party services and, where applicable, the cost of tools and artificial intelligence.',
        },
        {
          question: 'Are updates unlimited?',
          answer:
            'No. Each plan has a number of small adjustments and a maximum time per month. Larger demands are assessed and quoted separately.',
        },
        {
          question: 'Does the Prime plan include a system or an app?',
          answer:
            'Not automatically. Systems, apps, integrations and artificial intelligence features have their scope and capacity defined in a proposal.',
        },
        {
          question: 'What about cancellation, ownership and price changes?',
          answer:
            'Minimum term, cancellation, intellectual property, code transfer, hosting, price adjustments and other terms are set in the contract.',
        },
      ],
    },
  },
};
