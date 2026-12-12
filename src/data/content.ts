import type { LucideIcon } from 'lucide-react';
import {
  Code2,
  Layers,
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
  Database,
  Building2,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Contact & founder                                                  */
/* ------------------------------------------------------------------ */

export const siteUrl = 'https://www.melkoraa.in';

export const contactEmail = 'hello@melkoraa.in';

export const contactPhone = {
  display: '+91 62811 51062',
  href: 'tel:+916281151062',
};

const whatsappNumber = '916281151062';
const whatsappDefaultMessage =
  "Hi, I'd like to discuss a software development project with MELKORAA.";

/** WhatsApp click-to-chat link, optionally with a custom pre-filled message. */
export function whatsappLink(message: string = whatsappDefaultMessage): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const serviceCoverage = 'India and international clients (remote projects)';

export const founder = {
  name: 'K Mothish Kumar',
  role: 'Founder',
  photo: '/images/mothish-kumar-founder.jpg',
  bio: [
    'K Mothish Kumar is a technology professional and the founder of MELKORAA, specialising in full-stack software development, backend engineering and modern web application development.',
    'His technical expertise includes C#, ASP.NET Core, React, TypeScript, Blazor, database engineering, API development and authentication technologies.',
    'He is passionate about building practical software solutions that solve real business problems, simplify operations and help growing businesses embrace technology. His vision for MELKORAA is to build reliable, scalable and thoughtfully engineered digital products for businesses.',
  ],
  linkedin: 'https://www.linkedin.com/in/k-mothish-kumar',
  portfolio: 'https://mothish-portfolio.netlify.app/',
};

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */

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
    description: 'Purpose-built business applications tailored to how your business actually operates.',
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
    slug: 'full-stack-web-application-development',
    icon: Layers,
    title: 'Full-Stack Web Application Development',
    description: 'Modern frontend and backend applications built for performance and scalability.',
    deliverables: [
      'Responsive, production-grade web application',
      'Backend services, APIs and data layer',
      'Deployment and hosting setup',
      'Performance and accessibility optimisation',
    ],
    businessProblems: [
      'Slow, unreliable web experiences that undermine customer confidence',
      'Prototypes that were never engineered for real production use',
      'A web presence that cannot keep pace with the business',
    ],
    useCases: [
      'A complete web product from interface to database',
      'Rebuilding an existing application on a modern stack',
      'A new digital channel for an established business',
    ],
  },
  {
    slug: 'business-management-systems',
    icon: LayoutDashboard,
    title: 'Business Management Systems',
    description: 'Internal portals and management systems that bring daily operations into one place.',
    deliverables: [
      'Role-based internal portals and admin panels',
      'Employee, inventory, order or asset management modules',
      'Workflow and approval engines',
      'Operational reports and exports',
    ],
    businessProblems: [
      'Critical business data scattered across disconnected tools',
      'Lack of visibility into day-to-day operations',
      'Administrative overhead that grows with every new customer or employee',
    ],
    useCases: [
      'A central operations system replacing fragmented spreadsheets',
      'A staff portal with granular access control',
      'A management system tailored to a specific industry workflow',
    ],
  },
  {
    slug: 'crm-development',
    icon: Users,
    title: 'CRM Development',
    description: 'Custom CRM systems for leads, customers and sales pipelines that fit your sales process.',
    deliverables: [
      'Lead capture, assignment and follow-up tracking',
      'Customer records with full interaction history',
      'Sales pipeline stages, tasks and reminders',
      'Pipeline and conversion reporting',
    ],
    businessProblems: [
      'Leads lost between WhatsApp, email, calls and spreadsheets',
      'No clear view of where each deal stands or who owns it',
      'Generic CRM tools that force your sales process into their shape',
    ],
    useCases: [
      'A CRM built around your exact sales stages and approval rules',
      'Bringing website, WhatsApp and phone enquiries into one lead list',
      'A customer database with history the whole team can trust',
    ],
  },
  {
    slug: 'dashboard-and-analytics-solutions',
    icon: BarChart3,
    title: 'Dashboard & Analytics Solutions',
    description: 'Dashboards and reports that turn operational data into decisions.',
    deliverables: [
      'KPI definition and data model design',
      'Interactive dashboards with filtering and drill-down',
      'Scheduled and exportable reports',
      'Data consolidation from multiple sources',
    ],
    businessProblems: [
      'Reports that take days of manual spreadsheet work every month',
      'Different teams quoting different numbers for the same metric',
      'Leadership making decisions without a live view of the business',
    ],
    useCases: [
      'A management dashboard showing sales, operations and finance at a glance',
      'Fast analytics over large volumes of transactional data',
      'Replacing a recurring manual report with an automated one',
    ],
  },
  {
    slug: 'api-development-and-integration',
    icon: Plug,
    title: 'API Development & Integration',
    description: 'Secure, documented APIs and integrations that connect your systems.',
    deliverables: [
      'REST API design, implementation and documentation',
      'Third-party, SaaS and payment gateway integrations',
      'Automated data synchronisation between systems',
      'Error handling, logging and monitoring',
    ],
    businessProblems: [
      'Systems that cannot talk to each other, creating manual re-entry',
      'Undocumented or insecure APIs that block partnerships and growth',
      'The same data typed into several tools by hand',
    ],
    useCases: [
      'An API layer connecting your products, partners and internal tools',
      'Connecting e-commerce, accounting and fulfilment systems',
      'Exposing your data securely to a mobile app or partner',
    ],
  },
  {
    slug: 'authentication-and-sso-solutions',
    icon: ShieldCheck,
    title: 'Authentication & SSO Solutions',
    description: 'Secure sign-in, single sign-on and access control built on open standards.',
    deliverables: [
      'Identity server setup with OAuth 2.0 and OpenID Connect',
      'Single sign-on across multiple applications',
      'JWT-based API security and token management',
      'Role- and permission-based access control',
    ],
    businessProblems: [
      'Users juggling separate logins for every internal application',
      'Applications built without proper access control',
      'Security reviews that flag weak or home-grown authentication',
    ],
    useCases: [
      'One login for all your company applications',
      'Securing APIs consumed by web and mobile apps',
      'Adding fine-grained roles and permissions to an existing system',
    ],
  },
  {
    slug: 'database-design-and-optimization',
    icon: Database,
    title: 'Database Design & Optimization',
    description: 'Well-structured databases and faster queries for applications that rely on data.',
    deliverables: [
      'Schema design and data modelling',
      'Query and index performance tuning',
      'Data migration between database platforms',
      'Backup, integrity and maintenance practices',
    ],
    businessProblems: [
      'Pages and reports that slow down as data grows',
      'Inconsistent or duplicated data that nobody trusts',
      'Databases that were never designed, only accumulated',
    ],
    useCases: [
      'Redesigning a schema that has outgrown its original structure',
      'Speeding up slow reports and screens',
      'Migrating to SQL Server, PostgreSQL or MySQL',
    ],
  },
  {
    slug: 'enterprise-application-development',
    icon: Building2,
    title: 'Enterprise Application Development',
    description: 'Scalable, secure applications for organisations with complex requirements.',
    deliverables: [
      'Layered, maintainable application architecture',
      'Multi-role, multi-department workflows',
      'Integration with existing enterprise systems and identity',
      'Audit trails, logging and documentation',
    ],
    businessProblems: [
      'Processes that span many teams with no single system of record',
      'Compliance and audit requirements that existing tools cannot meet',
      'Applications that cannot scale with the organisation',
    ],
    useCases: [
      'An organisation-wide application with role-based workflows',
      'A secure internal platform integrated with company sign-in',
      'Replacing several departmental tools with one maintainable system',
    ],
  },
  {
    slug: 'legacy-application-modernization',
    icon: RefreshCcw,
    title: 'Legacy Application Modernization',
    description: 'Upgrade existing applications to modern architecture and technology.',
    deliverables: [
      'Technical audit of the existing application',
      'Phased modernization roadmap',
      'Migration of data and business logic',
      'Modernized frontend, backend and infrastructure',
    ],
    businessProblems: [
      'Applications held on unsupported technology that cannot be extended',
      'Ageing systems that are risky to change and expensive to maintain',
      'Recruiting developers for an outdated stack becomes harder every year',
    ],
    useCases: [
      'Moving an ageing system to a supported, well-documented architecture',
      'Retaining existing business logic while replacing an obsolete interface',
      'Decoupling a monolith into maintainable services incrementally',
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

export type ProjectStatus = 'Live' | 'In Development';

export function statusClass(status: ProjectStatus): string {
  return status === 'Live' ? 'status-live' : 'status-dev';
}

export interface Project {
  slug: string;
  id: string;
  title: string;
  category: string;
  categories: string[];
  description: string;
  status: ProjectStatus;
  /** Public URL, for projects that are live. */
  url?: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  techStack: string[];
  accent: string;
}

/**
 * Only real MELKORAA work goes here. Do not add client projects, results or
 * testimonials unless they are real and approved for publication.
 */
export const projects: Project[] = [
  {
    slug: 'melkoraa-flow',
    id: '01',
    title: 'MELKORAA FLOW',
    category: 'Business Operations Platform',
    categories: ['Business Platforms', 'Web Applications'],
    description:
      'An independently developed business operations platform for lead management, sales pipelines, customer management and operational tracking.',
    status: 'In Development',
    overview:
      'MELKORAA FLOW is a business operations platform being built independently by MELKORAA. It brings leads, sales, customers and day-to-day operational tracking into a single application for growing businesses.',
    challenge:
      'Growing businesses often track leads in one place, customers in another and daily operations in spreadsheets or chat threads. Follow-ups get missed, nobody has a clear view of the pipeline, and reporting depends on manual effort.',
    solution:
      'One connected application where a lead can move through the sales pipeline, become a customer and stay visible in operational tracking — so the whole team works from the same, current information.',
    features: [
      'Lead management and follow-up tracking',
      'Sales pipeline with clear stages',
      'Customer management and history',
      'Operational tracking for daily work',
      'Business management in one place',
      'Modern, responsive web interface',
    ],
    techStack: ['React', 'TypeScript', 'Vite'],
    accent: '#7FA8D9',
  },
  {
    slug: 'melkoraa-website',
    id: '02',
    title: 'MELKORAA Website',
    category: 'Company Website / Web Application',
    categories: ['Web Applications'],
    description:
      'The official MELKORAA website — a fast, responsive, multi-page web application designed to present services clearly and turn visitors into enquiries.',
    status: 'Live',
    url: 'https://www.melkoraa.in',
    overview:
      'The website you are on. Designed and engineered by MELKORAA as a premium, dark editorial brand site that presents services, work and the founder, with clear routes for visitors to start a conversation.',
    challenge:
      'A new software studio needs a site that looks credible, loads quickly on mobile, is easy to keep up to date and — above all — makes it effortless for a potential client to get in touch.',
    solution:
      'A single-page React application with client-side routing, a central typed content layer, a custom design system on Bootstrap’s grid, and contact options on every page: WhatsApp, phone, email and an enquiry form.',
    features: [
      'Multi-page app with client-side routing',
      'Mobile-first, responsive dark design system',
      'WhatsApp, phone, email and form enquiries',
      'Per-page SEO metadata and sitemap',
      'Subtle scroll and page-transition animations',
      'All content managed from one typed data file',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'React Router', 'Bootstrap', 'Framer Motion'],
    accent: '#C6A16B',
  },
];

export interface TechGroup {
  label: string;
  items: string[];
}

export const techStack: TechGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Blazor', 'Bootstrap'],
  },
  {
    label: 'Backend',
    items: ['C#', 'ASP.NET Core Web API', 'Entity Framework Core', 'Dapper'],
  },
  {
    label: 'Database',
    items: ['SQL Server', 'PostgreSQL', 'MySQL', 'ClickHouse'],
  },
  {
    label: 'Identity & Security',
    items: ['OAuth 2.0', 'OpenID Connect', 'OpenIddict', 'JWT'],
  },
  {
    label: 'Infrastructure',
    items: ['Linux', 'Nginx'],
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
  ...services.map((service) => service.title),
  'Website',
  'Not sure yet / Other',
];

export const budgetRanges = [
  'Under ₹1,00,000',
  '₹1,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹15,00,000',
  '₹15,00,000+',
  'Not sure yet',
] as const;
