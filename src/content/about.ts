import { Team1, Team2, Team3, Team4, Team5, Team6, AboutHero } from '../asset';

export const aboutHeroContent = {
  title: 'About Us',
  imageAlt: 'People watching sunset',
  imageSrc: AboutHero,
  overlayText: 'Built for Execution',
  description:
    'SprintLab Digital delivers enterprise-grade technology without the overhead. We unify product management, business analysis, architecture, and engineering into one team so what gets built aligns with your business. From end-to-end product delivery and AI workflows to embedded specialists, we own execution from discovery through launch.',
  ctaLabel: 'Explore Services',
  ctaHref: '/#services',
};

export const aboutMissionContent =
  'Our mission is to give growing organizations enterprise-grade technology delivery without the enterprise cost and complexity, taking every solution from discovery through engineering to delivery and continuous improvement, while building the right way.';

export const aboutApproachCards = [
  {
    number: '01',
    title: 'Define',
    description:
      'We work through your business, users, market and constraints to agree what success looks like before any code is written. Workshops and research become prioritized requirements and measured goals.',
    items: [
      'Stakeholder and user insight',
      'Competitive analysis',
      'Solution scope and product vision',
      'Measurable success metrics',
    ],
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We design the solution and the infrastructure, and plan delivery around your budget and timeline. You get a clear blueprint, a realistic roadmap and full visibility of what will be delivered, and when.',
    items: [
      'Solution architecture and technical blueprint',
      'Delivery roadmap and timeline',
      'Budget and resource plan',
      'Clear visibility of scope and milestones',
    ],
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Our designers and engineers deliver UX, engineering and AI integration in short sprints, with a working demo at the end of each one. We release with a controlled go-live and train your team so they are using it from day one.',
    items: [
      'A working demo every sprint',
      'Acceptance testing and QA',
      'A controlled, low disruption launch',
      'A trained team, ready on day one',
    ],
  },
  {
    number: '04',
    title: 'Run',
    description:
      'After launch, we measure performance against the metrics agreed in Define and keep improving with ongoing support. As your business grows, we help the product evolve with it.',
    items: [
      'Performance reporting against agreed metrics',
      'Ongoing support and maintenance',
      'A continuous improvement roadmap',
      'Product evolution as you grow',
    ],
  },
] as const;

export const aboutTeamContent = {
  description:
    'At SprintLab Digital, we gather creatives, strategists and deep tech developers who are dedicated to bringing your vision to life. With years of experience and a passion for innovation, we deliver stunning websites, functional software solutions, and effective marketing strategies to make a lasting impact on your business. Get to know the team.',
  members: [
    { name: 'Stephanie Liverani', role: 'Backend Developer', image: Team1 },
    { name: 'Phillip Martin', role: 'Senior Product Designer', image: Team2 },
    { name: 'Eugene Romanovski', role: 'Growth & Marketing', image: Team3 },
    { name: 'Mark Farias', role: 'Fullstack Developer', image: Team4 },
    { name: 'Grace Makum', role: 'Brand Designer', image: Team5 },
    { name: 'David Smith', role: 'Game Designer', image: Team6 },
  ],
};
