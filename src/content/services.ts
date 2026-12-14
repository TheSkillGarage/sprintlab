import { homeServiceCards } from './home';

type ServiceColumn = { title: string; items: string[] };
type ServiceDetail = { stage: string; columns: ServiceColumn[] };

const details: ServiceDetail[] = [
  {
    stage: 'Define',
    columns: [
      {
        title: 'Understand',
        items: [
          'Business context assessment',
          'Stakeholder interviews and consultation',
          'Collaborative workshops (facilitation)',
          'Customer and user research',
          'Competitive and market analysis',
          'Current-state and digital maturity assessment',
          'Risk assessment',
        ],
      },
      {
        title: 'Analyze',
        items: [
          'Business objectives and success metrics',
          'Requirements elicitation and management',
          'Business and functional requirements',
          'User stories and acceptance criteria',
          'Process, journey and service mapping',
          'Epic decomposition',
          'Persona development',
        ],
      },
      {
        title: 'Plan',
        items: [
          'Hypothesis definition',
          'Solution scope definition',
          'Prioritized feature sets',
          'Product vision',
          'Business case',
          'Measurement strategy',
          'Change and adoption planning',
        ],
      },
    ],
  },
  {
    stage: 'Design',
    columns: [
      {
        title: 'Product',
        items: [
          'Product strategy and vision',
          'Product roadmapping',
          'Product ownership',
          'Backlog management and prioritization',
          'Scope and trade-off management',
          'Sprint planning support',
          'KPI and metrics definition',
        ],
      },
      {
        title: 'Architecture',
        items: [
          'Solution architecture',
          'Infrastructure and cloud architecture',
          'Technology selection',
          'Integration and API design',
          'Security and compliance design',
          'Scalability and performance planning',
          'Build-versus-buy assessment',
        ],
      },
      {
        title: 'Experience and planning',
        items: [
          'UX direction and prototyping',
          'Information architecture',
          'User and task flows',
          'Design principles',
          'Concept testing',
          'Delivery plan and estimates',
          'Stakeholder collaboration',
        ],
      },
    ],
  },
  {
    stage: 'Build',
    columns: [
      {
        title: 'Build',
        items: [
          'Websites',
          'Web applications',
          'Mobile apps (iOS and Android)',
          'Platforms and marketplaces',
          'APIs and integrations',
          'Legacy modernization',
          'Data and reporting',
        ],
      },
      {
        title: 'Test and release',
        items: [
          'QA and test automation',
          'Acceptance testing',
          'Security and performance testing',
          'CI/CD and DevOps',
          'Cloud deployment',
          'Working demo every sprint',
          'Controlled go-live',
        ],
      },
      {
        title: 'Launch and run',
        items: [
          'Team training and handover',
          'Monitoring and support',
          'Analytics and KPI review',
          'Ongoing optimization',
          'Feature roadmap for the next release',
          'Brand and UX/UI design',
          'Conversion optimization',
        ],
      },
    ],
  },
  {
    stage: 'Build',
    columns: [
      {
        title: 'Assess',
        items: [
          'AI Readiness Audit',
          'Use-case discovery and prioritization',
          'Feasibility and ROI assessment',
          'Data readiness review',
          'Risk and governance guidelines',
        ],
      },
      {
        title: 'Build',
        items: [
          'AI agents and agentic workflows',
          'Workflow and process automation',
          'Assistants and chatbots',
          'Document processing and extraction',
          'AI features inside your products',
          'Integration with your systems and data',
        ],
      },
      {
        title: 'Operate',
        items: [
          'Testing and evaluation of AI output',
          'Monitoring and cost control',
          'Team training and adoption',
          'Iteration based on live usage',
        ],
      },
    ],
  },
  {
    stage: 'Run',
    columns: [
      {
        title: 'Analysis and product',
        items: [
          'Business analysts',
          'Product owners and managers',
          'Delivery and project managers',
          'Solutions architects',
        ],
      },
      {
        title: 'Engineering & data',
        items: [
          'Front-end and back-end developers',
          'Full-stack developers',
          'Mobile developers',
          'QA and test engineers',
          'DevOps and cloud engineers',
          'Data and AI engineers',
        ],
      },
      {
        title: 'Design and engagement',
        items: [
          'UX/UI designers',
          'Brand designers',
          'Short-term cover for a key role',
          'Skills-gap fill',
          'Capacity to scale up',
          'Ongoing embedded specialists',
        ],
      },
    ],
  },
];

export const services = homeServiceCards.map((service, index) => ({
  ...service,
  ...details[index],
}));
