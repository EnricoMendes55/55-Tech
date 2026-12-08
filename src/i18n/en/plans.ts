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
    'Besides the monthly fee, there may be an initial setup investment. A subscription is not a project paid in installments.',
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
  items: [
    {
      positioning: 'To get started',
      audience:
        'Small businesses, independent professionals and companies that need to establish a professional digital presence.',
      features: [
        'Professional digital presence',
        'Basic website or landing page, according to the setup hired',
        'Managed hosting within the agreed limits',
        'Basic technical SEO',
        'Technical support',
        'Small monthly updates',
      ],
    },
    {
      positioning: 'To grow',
      audience:
        'Companies that want to keep improving their digital presence, streamline processes and expand business opportunities.',
      features: [
        'Everything in Essential',
        'Room for a more complete digital presence',
        'SEO and growing digital visibility',
        'Metrics follow-up',
        'Simple automations, within the agreed capacity',
        'More capacity for updates and improvements',
        'Priority support',
      ],
    },
    {
      positioning: 'To go further',
      audience:
        'Companies that want to invest continuously in technology, innovation, automation and artificial intelligence.',
      features: [
        'Everything in Growth',
        'Integrated digital solutions',
        'Advanced automations, according to the scope',
        'Artificial intelligence applied to the business, according to the scope',
        'Integrations between tools and systems, according to the scope',
        'Expanded capacity for technological evolution',
        'Strategic follow-up',
        'Priority support',
      ],
    },
  ],
  page: {
    seoTitle: 'Monthly plans',
    seoDescription:
      'Technology subscription: 55 Essential, Growth and Prime plans to build, maintain and grow your company’s digital solutions.',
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
      note: 'General reference. The capacity and features of each contract are defined in a proposal.',
      rows: [
        {
          label: 'Digital presence',
          essential: 'Basic',
          growth: 'More complete',
          prime: 'Integrated',
        },
        { label: 'Managed hosting' },
        { label: 'Technical support' },
        { label: 'SEO', essential: 'Basic technical', growth: 'Evolving', prime: 'Evolving' },
        { label: 'Updates', essential: 'Small', growth: 'More room', prime: 'Expanded' },
        { label: 'Metrics' },
        { label: 'Automations', growth: 'Simple', prime: 'Advanced' },
        { label: 'Artificial intelligence' },
        { label: 'Integrations' },
        { label: 'Strategic follow-up' },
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
        'The setup is sized according to the project, and its price is stated in the proposal.',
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
        'Updates and improvements follow the capacity hired. There is no unlimited development, revisions or support.',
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
    custom: {
      title: 'Need something different?',
      description:
        'Larger projects or specific needs get a custom contract, which may have a monthly fee above the starting prices.',
      cta: 'Request a custom proposal',
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Questions about the plans.',
      items: [
        {
          question: 'Is the monthly fee a project paid in installments?',
          answer:
            'No. A subscription is an ongoing relationship of services, follow-up, maintenance or evolution. A one-off project is a different way to hire.',
        },
        {
          question: 'Is there a setup fee?',
          answer:
            'There may be an initial setup investment besides the monthly fee. It is sized according to the project and stated in the proposal.',
        },
        {
          question: 'What defines my monthly fee?',
          answer:
            'Scope, complexity, monthly capacity for support and evolution, infrastructure, integrations, third-party services and, where applicable, the cost of tools and artificial intelligence.',
        },
        {
          question: 'Are updates unlimited?',
          answer: 'No. The monthly capacity for support and evolution is defined in the proposal.',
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
