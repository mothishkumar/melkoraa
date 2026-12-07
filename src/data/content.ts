import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Layers,
  ServerCog,
  LayoutDashboard,
  RefreshCcw,
  Workflow,
  Globe,
  Briefcase,
  Users,
  BarChart3,
  ShoppingCart,
  ShieldCheck,
  Plug,
} from 'lucide-react';

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  deliverables: string[];
  businessProblems: string[];
  useCases: string[];
}

export const services: Service[] = [
  {
    slug: 'custom-software-development',
    icon: Code2,
    title: 'Custom Software Development',
    description: 'Purpose-built business applications tailored to operational requirements.',
    deliverables: [
      'Requirements analysis and technical specification',
      'Architecture design and technology selection',
      'Application development and quality assurance',
      'Documentation and handover',
    ],
    businessProblems: [
      'Off-the-shelf software that does not match how your business actually operates',
      'Operational processes handled manually through spreadsheets and email',
      'Fragmented tooling that slows teams down as the business grows',
    ],
    useCases: [
      'A bespoke internal application that models your exact workflow',
      'A customer-facing product that is core to your business model',
      'A replacement for a spreadsheet-driven process that has outgrown itself',
    ],
  },
  {
    slug: 'full-stack-web-development',
    icon: Layers,
    title: 'Full-Stack Web Development',
    description: 'Modern frontend and backend applications built for performance and scalability.',
    deliverables: [
      'Responsive, production-grade web application',
      'Backend services and data layer',
      'Deployment pipeline and hosting setup',
      'Performance and accessibility optimisation',
    ],
    businessProblems: [
      'Slow, unreliable web experiences that undermine customer confidence',
      'Prototypes that were never engineered for real production load',
      'Web presence that cannot keep pace with the business',
    ],
    useCases: [
      'A complete web product from interface to database',
      'Rebuilding an existing application on a modern stack',
      'A new digital channel for an established business',
    ],
  },
  {
    slug: 'api-and-backend-engineering',
    icon: ServerCog,
    title: 'API & Backend Engineering',
    description: 'Secure APIs, integrations and robust backend architectures.',
    deliverables: [
      'RESTful API design, implementation and documentation',
      'Authentication, authorisation and rate limiting',
      'Third-party and payment gateway integrations',
      'Database schema design and performance tuning',
    ],
    businessProblems: [
      'Systems that cannot talk to each other, creating manual re-entry',
      'Insecure or undocumented APIs that block partnerships and growth',
      'Backend instability under increasing traffic',
    ],
    useCases: [
      'An API layer connecting your products, partners and internal tools',
      'Securing an existing service that was built without access control',
      'Scaling a backend that has outgrown its original design',
    ],
  },
  {
    slug: 'business-applications',
    icon: LayoutDashboard,
    title: 'Business Applications',
    description: 'Internal portals, management systems, workflow applications and dashboards.',
    deliverables: [
      'Role-based internal portals and admin panels',
      'Customer, employee or inventory management modules',
      'Workflow and approval engines',
      'Operational dashboards and reports',
    ],
    businessProblems: [
      'Critical business data scattered across disconnected tools',
      'Lack of visibility into day-to-day operations',
      'Administrative overhead that scales linearly with the business',
    ],
    useCases: [
      'A central operations system replacing fragmented spreadsheets',
      'A staff and customer portal with granular access control',
      'A dashboard that gives leadership a live view of the business',
    ],
  },
  {
    slug: 'legacy-application-modernisation',
    icon: RefreshCcw,
    title: 'Legacy Application Modernisation',
    description: 'Upgrade existing applications with modern architecture and technology.',
    deliverables: [
      'Technical audit of the existing application',
      'Phased modernisation roadmap',
      'Migration of data and business logic',
      'Modernised frontend, backend and infrastructure',
    ],
    businessProblems: [
      'Applications held on unsupported technology that cannot be extended',
      'Aging systems that are risky to change and expensive to maintain',
      'Recruiting developers for an outdated stack becomes harder every year',
    ],
    useCases: [
      'Moving an ageing system to a supported, well-documented architecture',
      'Retaining existing business logic while replacing an obsolete interface',
      'Decoupling a monolith into maintainable services incrementally',
    ],
  },
  {
    slug: 'system-integration-and-automation',
    icon: Workflow,
    title: 'System Integration & Automation',
    description: 'Connect business systems, automate processes and improve data flow.',
    deliverables: [
      'Integration architecture across existing business systems',
      'Automated data synchronisation and processing pipelines',
      'Event-driven workflows between tools',
      'Monitoring and error handling',
    ],
    businessProblems: [
      'The same data entered manually into multiple systems',
      'Processes that stall because information lives in one team\u2019s tooling',
      'Reporting that requires days of manual consolidation',
    ],
    useCases: [
      'Connecting e-commerce, accounting and fulfilment systems',
      'Automating a recurring manual reporting cycle end to end',
      'Building a single source of truth across departments',
    ],
  },
];

export interface SolutionCategory {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  capabilities: string[];
}

export const solutionCategories: SolutionCategory[] = [
  {
    slug: 'operations-management',
    icon: Briefcase,
    title: 'Operations Management',
    description:
      'Systems that give you a clear, live view of the business — from staffing and inventory to orders and fulfilment.',
    capabilities: [
      'Centralised operational data',
      'Role-based access for every team',
      'Approval and escalation workflows',
      'Audit trails and activity history',
    ],
  },
  {
    slug: 'workflow-automation',
    icon: Workflow,
    title: 'Workflow Automation',
    description:
      'Turn repetitive manual processes into reliable, automated flows that run without chasing or re-entry.',
    capabilities: [
      'Process mapping and automation design',
      'Task routing and notifications',
      'Scheduled jobs and triggers',
      'Exception handling and monitoring',
    ],
  },
  {
    slug: 'customer-management',
    icon: Users,
    title: 'Customer Management',
    description:
      'Customer portals and management tools that make every interaction faster, more consistent and self-service.',
    capabilities: [
      'Customer records and interaction history',
      'Self-service portals',
      'Onboarding and lifecycle tracking',
      'Communication and notification systems',
    ],
  },
  {
    slug: 'reporting-and-analytics',
    icon: BarChart3,
    title: 'Reporting & Analytics',
    description:
      'Reporting platforms that turn scattered operational data into dashboards and reports leadership can act on.',
    capabilities: [
      'Data consolidation pipelines',
      'Interactive dashboards',
      'Filterable operational and financial reports',
      'Scheduled and exportable reporting',
    ],
  },
  {
    slug: 'digital-commerce',
    icon: ShoppingCart,
    title: 'Digital Commerce',
    description:
      'Commerce applications engineered around product discovery, catalogue depth and dependable checkout.',
    capabilities: [
      'Catalogue and collection management',
      'Search, filtering and discovery',
      'Cart, checkout and order flows',
      'Payment gateway integration',
    ],
  },
  {
    slug: 'system-integration',
    icon: Plug,
    title: 'System Integration',
    description:
      'Connect the tools your business already uses so data flows between them instead of living in silos.',
    capabilities: [
      'API design and integration layers',
      'Third-party and SaaS integrations',
      'Event-driven data sync',
      'Identity and single sign-on bridging',
    ],
  },
];

export interface WhatWeBuildItem {
  icon: LucideIcon;
  title: string;
}

export const whatWeBuild: WhatWeBuildItem[] = [
  { icon: Globe, title: 'Enterprise Web Applications' },
  { icon: Briefcase, title: 'Business Management Systems' },
  { icon: Users, title: 'Customer Portals' },
  { icon: LayoutDashboard, title: 'Admin Dashboards' },
  { icon: BarChart3, title: 'Data & Reporting Platforms' },
  { icon: ShoppingCart, title: 'E-commerce Applications' },
  { icon: ShieldCheck, title: 'Authentication & Identity Platforms' },
  { icon: Plug, title: 'API Integration Platforms' },
];

export type ProjectStatus = 'Concept' | 'Demonstration';

export interface Project {
  slug: string;
  id: string;
  title: string;
  category: string;
  categories: string[];
  description: string;
  status: ProjectStatus;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  techStack: string[];
  accent: string;
}

export const projects: Project[] = [
  {
    slug: 'fashion-ecommerce',
    id: '01',
    title: 'Fashion E-commerce Experience',
    category: 'E-commerce / Digital Experience',
    categories: ['E-commerce', 'Web Applications'],
    description:
      'A modern fashion commerce experience designed around product discovery, collections and an editorial brand identity.',
    status: 'Concept',
    overview:
      'A concept e-commerce application exploring how a premium textile brand presents itself digitally. The design leans on large editorial imagery, generous white space and a restrained palette to let the product lead the experience.',
    challenge:
      'Premium fashion brands face a difficult trade-off online: the visual richness needed to sell fabric and craftsmanship often comes at the cost of speed and usability. The challenge was to design a commerce experience that feels editorial and immersive while keeping the path from discovery to checkout short and dependable.',
    solution:
      'A component-driven commerce front end with a collection-based catalogue structure, strong visual hierarchy and a simplified three-step checkout. The layout system separates editorial content from transactional flows so neither compromises the other.',
    features: [
      'Collection and lookbook-driven catalogue',
      'Advanced product filtering and search',
      'Editorial product detail pages',
      'Persistent cart and streamlined checkout',
      'Responsive, image-first design system',
      'Content-managed promotional sections',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST APIs'],
    accent: '#C6A16B',
  },
  {
    slug: 'business-operations',
    id: '02',
    title: 'Business Operations Platform',
    category: 'Full-Stack Business Application',
    categories: ['Enterprise Solutions', 'Web Applications'],
    description:
      'A business operations platform demonstrating customer management, employee management, workflow tracking, reporting and administration.',
    status: 'Demonstration',
    overview:
      'A demonstration platform that models the operational core of a growing business: customers, employees, tasks and reporting, unified behind a single role-based administration layer.',
    challenge:
      'Growing businesses typically manage customers in one tool, staff in another and daily work in a third. Information never lines up, reporting is manual, and nothing is auditable. The challenge was to design one coherent system that a small team can actually run.',
    solution:
      'A full-stack application built around a normalised operational data model, with role-based access control, workflow tracking for recurring processes and a reporting layer that reads the same data the teams work with — so the numbers always match reality.',
    features: [
      'Customer relationship management module',
      'Employee directory and role management',
      'Task and workflow tracking with statuses',
      'Operational reporting and exports',
      'Administration panel with audit history',
      'Role-based authentication and access control',
    ],
    techStack: ['React', 'TypeScript', 'ASP.NET Core', '.NET', 'SQL Server', 'Docker'],
    accent: '#7FA8D9',
  },
  {
    slug: 'data-analytics',
    id: '03',
    title: 'Data Analytics & Reporting Platform',
    category: 'Analytics / Enterprise Application',
    categories: ['Analytics', 'Enterprise Solutions'],
    description:
      'A reporting platform demonstrating data visualisation, API integration, filtering and business intelligence capabilities.',
    status: 'Demonstration',
    overview:
      'A demonstration analytics platform that consolidates records from multiple sources into filterable dashboards and drill-down reports, built to show how operational data becomes decision support.',
    challenge:
      'Business data usually lives in several systems with different shapes and definitions. Consolidating it into a trustworthy, filterable view — without a data team maintaining spreadsheets by hand — is the core problem this platform addresses.',
    solution:
      'A data layer that ingests and normalises records through API integrations, served through a fast analytics engine, with a dashboard front end that supports cross-filtering, drill-downs and export. Every chart is backed by defined, documented metrics.',
    features: [
      'Consolidated multi-source data ingestion',
      'Interactive dashboards with cross-filtering',
      'Drill-down reporting by dimension and period',
      'Saved views and scheduled exports',
      'Columnar storage for fast aggregation',
      'Defined, documented business metrics',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'ClickHouse', 'PostgreSQL', 'REST APIs'],
    accent: '#8FC7A4',
  },
];

export interface TechGroup {
  label: string;
  items: string[];
}

export const techStack: TechGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Blazor', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    label: 'Backend',
    items: ['C#', 'ASP.NET Core', '.NET', 'REST APIs', 'Node.js'],
  },
  {
    label: 'Database',
    items: ['PostgreSQL', 'SQL Server', 'MySQL', 'ClickHouse'],
  },
  {
    label: 'Architecture & Infrastructure',
    items: [
      'Clean Architecture',
      'OAuth2 / OpenID Connect',
      'Docker',
      'Linux',
      'Nginx',
      'GitHub Actions',
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand business requirements, challenges and objectives.',
  },
  {
    number: '02',
    title: 'Architect',
    description: 'Define architecture, technology, scope and delivery strategy.',
  },
  {
    number: '03',
    title: 'Engineer',
    description: 'Design, develop, test and refine the solution.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Deploy, document, support and continuously improve.',
  },
];

export interface WhyPoint {
  title: string;
  description: string;
}

export const whyPoints: WhyPoint[] = [
  {
    title: 'Business-first thinking',
    description: 'Technology decisions start from what the business needs to achieve, not from what is fashionable to build.',
  },
  {
    title: 'Scalable architecture',
    description: 'Systems are designed to grow with the business instead of being rebuilt every two years.',
  },
  {
    title: 'Clean and maintainable code',
    description: 'Readable, well-structured codebases that any competent engineer can pick up and extend.',
  },
  {
    title: 'Secure development practices',
    description: 'Security is designed in from the start — authentication, authorisation and data protection are not afterthoughts.',
  },
  {
    title: 'Transparent communication',
    description: 'Clear status, honest trade-offs and no surprises about where a project stands.',
  },
  {
    title: 'Practical delivery approach',
    description: 'Scope that fits the business reality, delivered in increments that produce working software early.',
  },
];

export interface NavItem {
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Our Work', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const projectTypes = [
  'Custom Software Development',
  'Full-Stack Web Application',
  'Business Application / Portal',
  'API & Backend Engineering',
  'Legacy Application Modernisation',
  'System Integration & Automation',
  'Other',
] as const;

export const budgetRanges = [
  'Under ₹1,00,000',
  '₹1,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹15,00,000',
  '₹15,00,000+',
  'Not sure yet',
] as const;

export const contactEmail = 'hello@melkoraa.in';
