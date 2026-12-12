import fintechImage from '../assets/images/project_fintech_ledger_1795268346030.jpg';
import commerceImage from '../assets/images/project_edge_commerce_1795268346471.jpg';
import canvasImage from '../assets/images/project_realtime_canvas_1795268345978.jpg';
import workflowImage from '../assets/images/project_workflow_cli_1795268346413.jpg';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  impactMetric: string;
  stack: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Next.js' | 'React.js' | 'FinTech & RBAC' | 'Full-Stack';
  year: string;
  role: string;
  tagline: string;
  description: string;
  architecture: string;
  impact: string;
  features: string[];
  stack: string[];
  metrics: {
    latency: string;
    throughput: string;
    uptime: string;
  };
  image: string;
  liveUrl: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface TechStackCategory {
  id: string;
  domain: string;
  summary: string;
  tools: {
    name: string;
    version: string;
    focus: string;
  }[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  featured?: boolean;
}

export interface BuildTypeItem {
  id: string;
  title: string;
  outcome: string;
  typicalStack: string;
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface WhyWorkItem {
  id: string;
  title: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export const developerProfile = {
  name: 'Masum Reza',
  handle: 'Masum.dev',
  role: 'Full-Stack Software Developer & Independent Consultant',
  email: 'masumre1010@gmail.com',
  phone: '+91 98001 41571',
  whatsappNumber: '919800141571',
  whatsappUrl:
    'https://wa.me/919800141571?text=Hi%20Masum%2C%20I%20would%20like%20to%20discuss%20a%20web%20development%20project.',
  location: 'Malda',
  availability: 'Available for New Client Projects & Retainers',
  cvPdfPath: '/assets/aistudio/MasumReza_Frontend_914d87a5.pdf',
  cvFileName: 'MasumReza_Frontend_CV.pdf',
  portfolioUrl: 'https://masumdev.in/',
  githubUrl: 'https://github.com/masum011',
  linkedinUrl: 'https://www.linkedin.com/in/masum-reza',
  upworkUrl: 'https://www.upwork.com/freelancers/masumr9',
  summary:
    'Software Developer with 3 years of professional experience independently delivering end-to-end web applications—covering frontend UI, backend APIs, database architecture, technical SEO, and production VPS deployment.',
  primaryStack: [
    'React.js',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL',
    'Supabase',
    'VPS & Nginx',
  ],
};

export const heroMetrics = [
  {value: '3+ Yrs', label: 'Production Engineering Experience'},
  {value: 'End-to-End', label: 'UI · Backend · DB · VPS Hosting'},
  {value: 'Core Vitals', label: 'SEO & Performance Architecture'},
  {value: '100%', label: 'Direct Ownership & Code Clarity'},
];

export const services: ServiceItem[] = [
  {
    id: 'srv-fullstack',
    index: '01',
    title: 'Full-Stack Web Applications',
    shortDesc:
      'Complete web application development from initial architecture and UI to database design, API logic, and live server launch.',
    deliverables: ['Next.js & React', 'Node.js & Express APIs', 'PostgreSQL / Supabase', 'Production Launch'],
    featured: true,
  },
  {
    id: 'srv-frontend',
    index: '02',
    title: 'Frontend Development',
    shortDesc:
      'Responsive, fast, and user-friendly UI built with React.js, Next.js, TypeScript, Tailwind CSS, and Material UI.',
    deliverables: ['SSR / SSG Pages', 'Component Systems', 'State Management'],
  },
  {
    id: 'srv-backend',
    index: '03',
    title: 'Backend Development',
    shortDesc:
      'Secure backend architecture, REST APIs, JWT/cookie authentication, role-based access control, and business logic.',
    deliverables: ['Node.js & Express', 'JWT & RBAC Auth', 'Rate Limiting & Validation'],
  },
  {
    id: 'srv-database',
    index: '04',
    title: 'Database Development',
    shortDesc:
      'Clean relational and document schema design, query optimization, migrations, and reliable data management.',
    deliverables: ['PostgreSQL', 'Supabase', 'MongoDB'],
  },
  {
    id: 'srv-seo',
    index: '05',
    title: 'SEO Optimization',
    shortDesc:
      'Technical SEO, metadata structure, semantic markup, sitemap indexing, and Core Web Vitals optimization.',
    deliverables: ['Technical SEO', 'Open Graph & JSON-LD', 'Lighthouse Speed'],
  },
  {
    id: 'srv-uiux',
    index: '06',
    title: 'UI/UX Development',
    shortDesc:
      'Clean, intuitive, accessible, and conversion-focused interfaces crafted for real customer clarity.',
    deliverables: ['Accessible WCAG AA', 'Mobile-First Layouts', 'Interactive Flows'],
  },
  {
    id: 'srv-api',
    index: '07',
    title: 'API Integration',
    shortDesc:
      'Seamless integration of payment gateways, third-party SaaS APIs, webhooks, and custom REST endpoints.',
    deliverables: ['Payment Gateways', 'Webhooks & REST', 'Axios Interceptors'],
  },
  {
    id: 'srv-vps',
    index: '08',
    title: 'VPS Deployment',
    shortDesc:
      'Production deployment on Linux VPS, Nginx reverse proxy setup, custom domains, SSL certificates, and Docker hosting.',
    deliverables: ['Linux & Nginx', 'Domain & SSL', 'Vercel / Netlify / VPS'],
  },
  {
    id: 'srv-maintenance',
    index: '09',
    title: 'Website Maintenance',
    shortDesc:
      'Ongoing technical support, bug resolution, dependency upgrades, uptime checks, and incremental feature delivery.',
    deliverables: ['Bug Fixes', 'Speed Audits', 'Ongoing Support'],
  },
];

export const buildTypes: BuildTypeItem[] = [
  {
    id: 'build-business',
    title: 'Business Websites',
    outcome: 'Fast, SEO-indexed company sites built to turn search traffic into qualified inquiries.',
    typicalStack: 'Next.js · Tailwind CSS · Technical SEO',
  },
  {
    id: 'build-saas',
    title: 'SaaS Applications',
    outcome: 'Multi-tenant subscription products with auth, billing webhooks, and scalable data models.',
    typicalStack: 'Next.js · TypeScript · PostgreSQL · Supabase',
  },
  {
    id: 'build-admin',
    title: 'Admin Dashboards',
    outcome: 'Role-based internal consoles with DataGrid tables, bulk actions, and Chart.js analytics.',
    typicalStack: 'React.js · Material UI · RBAC · REST APIs',
  },
  {
    id: 'build-ecommerce',
    title: 'E-commerce Websites',
    outcome: 'Conversion-focused storefronts with cart workflows, payment gateways, and order tracking.',
    typicalStack: 'Next.js · Payment APIs · PostgreSQL',
  },
  {
    id: 'build-custom',
    title: 'Custom Web Applications',
    outcome: 'Tailored software built around your exact operational workflows instead of rigid templates.',
    typicalStack: 'React.js · Node.js · Express.js · MongoDB',
  },
  {
    id: 'build-management',
    title: 'Management Systems',
    outcome: 'Resource, inventory, HR, or CRM portals with multi-role permissions and audit trails.',
    typicalStack: 'React.js · Redux Toolkit · PostgreSQL',
  },
  {
    id: 'build-landing',
    title: 'Landing Pages',
    outcome: 'High-clarity launch pages engineered for fast load speed, crisp messaging, and lead capture.',
    typicalStack: 'Next.js · Tailwind CSS · Framer Motion',
  },
  {
    id: 'build-api',
    title: 'API-driven Applications',
    outcome: 'Connected web platforms integrating third-party data, webhooks, and real-time updates.',
    typicalStack: 'Node.js · REST · WebSockets · IndexedDB',
  },
];

export const developmentProcess: ProcessStep[] = [
  {
    id: 'proc-01',
    step: '01',
    title: 'Discovery & Requirements',
    summary: 'Align on business goals, user roles, core features, timeline, and technical constraints.',
    deliverable: 'Clear scope & milestone plan',
  },
  {
    id: 'proc-02',
    step: '02',
    title: 'UI/UX Planning',
    summary: 'Map page flows, responsive wireframes, and component hierarchy focused on user clarity.',
    deliverable: 'Interactive page structure',
  },
  {
    id: 'proc-03',
    step: '03',
    title: 'Frontend Development',
    summary: 'Build modular React / Next.js interfaces with TypeScript, Tailwind CSS, and accessible controls.',
    deliverable: 'Responsive production UI',
  },
  {
    id: 'proc-04',
    step: '04',
    title: 'Backend & Database Development',
    summary: 'Implement Node.js/Express APIs, authentication, RBAC permissions, and PostgreSQL/Supabase schemas.',
    deliverable: 'Secure API & data layer',
  },
  {
    id: 'proc-05',
    step: '05',
    title: 'Testing & Optimization',
    summary: 'Verify edge cases, optimize bundle splitting, memoize heavy views, and validate API error states.',
    deliverable: 'Verified & hardened build',
  },
  {
    id: 'proc-06',
    step: '06',
    title: 'SEO & Performance',
    summary: 'Configure metadata, Open Graph tags, Schema.org JSON-LD, semantic headings, and Core Web Vitals.',
    deliverable: 'Search-ready fast pages',
  },
  {
    id: 'proc-07',
    step: '07',
    title: 'VPS / Cloud Deployment',
    summary: 'Provision Linux VPS, configure Nginx, attach custom domain and SSL, or deploy to Vercel/Netlify.',
    deliverable: 'Live HTTPS production URL',
  },
  {
    id: 'proc-08',
    step: '08',
    title: 'Maintenance & Support',
    summary: 'Provide post-launch monitoring, bug fixes, feature updates, and long-term technical support.',
    deliverable: 'Reliable ongoing care',
  },
];

export const whyWorkWithMe: WhyWorkItem[] = [
  {
    id: 'why-01',
    title: '3 Years of Development Experience',
    detail: 'Proven track record shipping production React, Next.js, and business web platforms.',
  },
  {
    id: 'why-02',
    title: 'Full-Stack Development Capabilities',
    detail: 'One developer fluently handling frontend UI, Node.js APIs, and PostgreSQL/MongoDB databases.',
  },
  {
    id: 'why-03',
    title: 'End-to-End Project Ownership',
    detail: 'No hand-off gaps between design, frontend, backend, and server deployment.',
  },
  {
    id: 'why-04',
    title: 'Clean and Maintainable Code',
    detail: 'Modular TypeScript architecture built so your team can scale or extend it effortlessly.',
  },
  {
    id: 'why-05',
    title: 'Responsive and User-Friendly UI',
    detail: 'Consistent layout discipline across mobile, tablet, and desktop viewports.',
  },
  {
    id: 'why-06',
    title: 'SEO and Performance-Focused',
    detail: 'Built for Core Web Vitals, clean semantic HTML, metadata, and fast first loads.',
  },
  {
    id: 'why-07',
    title: 'Production Deployment Experience',
    detail: 'Hands-on Linux VPS setup, Nginx reverse proxy, SSL, domain routing, and cloud hosting.',
  },
  {
    id: 'why-08',
    title: 'Direct Communication & Transparency',
    detail: 'You work directly with the engineer writing your code—clear milestones and weekly demos.',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-01',
    role: 'Freelance IT & Frontend Developer',
    company: 'Self-Employed',
    location: 'Remote',
    period: '2024 – Present',
    summary:
      'Delivering end-to-end React.js and Next.js web applications, JWT-protected RBAC dashboards, technical SEO, and Linux VPS deployments for clients.',
    impactMetric: 'JWT RBAC, Material UI DataGrid, Offline Sync & VPS Hosting',
    stack: [
      'React.js',
      'Next.js',
      'JWT & Axios',
      'Material UI DataGrid',
      'IndexedDB',
      'Service Workers',
      'VPS & Nginx',
    ],
    highlights: [
      'Implemented JWT authentication (access/refresh tokens, Axios interceptors) with protected routing and RBAC.',
      'Built an Admin Dashboard with Material UI DataGrid (filtering, sorting, pagination, bulk actions) and CRUD via REST.',
      'Optimized performance with React.memo, useMemo, useCallback, lazy loading, code splitting and debouncing.',
      'Used IndexedDB and Web Workers for large datasets; added Service Workers for API caching and BroadcastChannel for cross-tab sync.',
      'Handled domain setup, hosting and VPS deployment for client websites, along with on-page SEO.',
    ],
  },
  {
    id: 'exp-02',
    role: 'React.js Developer',
    company: 'Antino Labs Pvt Ltd',
    location: 'Gurugram, India',
    period: 'Jan 2023 – Nov 2023',
    summary:
      'Engineered reusable dashboard UIs across monolithic and micro-frontend React architectures alongside Node.js/MongoDB, design, and QA teams.',
    impactMetric: 'Low-bundle Redux Toolkit UIs & windowed high-volume tables',
    stack: [
      'React.js',
      'Redux Toolkit',
      'Micro-Frontends',
      'Material UI',
      'IndexedDB',
      'Node.js',
      'MongoDB',
    ],
    highlights: [
      'Built dashboard UIs with reusable React components, protected routes and secure cookie-based login flows.',
      'Worked on monolithic and micro-frontend React architectures, collaborating with backend (Node.js, MongoDB), design and QA teams.',
      'Managed state with Redux Toolkit and integrated REST APIs and Material UI with low bundle size.',
      'Optimized large lists and tables with memoization, lazy loading and windowing; added IndexedDB caching.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'proj-yenopay',
    title: 'YenoPay — FinTech Payment Solutions',
    category: 'FinTech & RBAC',
    year: '2025',
    role: 'Frontend Architect',
    tagline: 'Complete FinTech platform & multi-role dashboards for AEPS, BBPS & payment gateway flows.',
    description:
      'Developed the complete frontend of a FinTech platform covering AEPS, BBPS, money transfer, payment gateway and white-label services, from the public website to internal role-based portals.',
    architecture: 'React.js · Vite · Tailwind CSS · GSAP · Framer Motion · Multi-Role RBAC',
    impact: '4 role-based dashboards (Super Admin, Distributor, Retailer, Employee) + API playground',
    features: [
      'Public FinTech marketing site + interactive API playground',
      '4 role-based dashboards (Super Admin, Distributor, Retailer, Employee)',
      'AEPS, BBPS, money transfer & white-label operational workflows',
    ],
    stack: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
    metrics: {
      latency: 'Animated UI',
      throughput: '4 RBAC Roles',
      uptime: 'yenopay.com',
    },
    image: fintechImage,
    liveUrl: 'https://yenopay.com',
    repoUrl: 'https://github.com/masum011',
    featured: true,
  },
  {
    id: 'proj-jeevan-amruttam',
    title: 'Jeevan Amruttam — Business Platform',
    category: 'Next.js',
    year: '2025',
    role: 'Full-Stack Software Developer',
    tagline: 'Scalable Next.js & React business website backed by Supabase.',
    description:
      'Engineered a responsive business web platform with scalable Next.js frontend architecture, clean Tailwind CSS styling, technical SEO, and Supabase database/backend integration.',
    architecture: 'Next.js · React.js · JavaScript · Supabase Backend · Tailwind CSS',
    impact: 'Scalable SSR/SSG business platform with live Supabase integration',
    features: [
      'SEO-friendly Next.js SSR/SSG storefront & business pages',
      'Supabase database and backend data integration',
      'Mobile-first responsive layout optimized for fast loads',
    ],
    stack: ['Next.js', 'React.js', 'JavaScript', 'Supabase', 'Tailwind CSS'],
    metrics: {
      latency: 'SSR / SSG',
      throughput: 'Supabase',
      uptime: 'jeevanamrutham.com',
    },
    image: commerceImage,
    liveUrl: 'https://jeevanamrutham.com',
    repoUrl: 'https://github.com/masum011',
    featured: true,
  },
  {
    id: 'proj-apna-tea',
    title: 'Apna Tea — Tea Brand Website',
    category: 'React.js',
    year: '2024',
    role: 'Frontend Developer',
    tagline: 'Responsive brand website with product presentation and reusable component architecture.',
    description:
      'Built a fast tea brand website featuring responsive layouts, structured product presentation, and reusable React UI components optimized across desktop and mobile viewports.',
    architecture: 'React.js · Vite · JavaScript · Tailwind CSS · Reusable Component System',
    impact: 'Desktop & mobile optimized brand storefront',
    features: [
      'Product catalog showcase with responsive mobile/desktop grids',
      'Reusable React component system for rapid brand updates',
      'Lightweight Vite bundle for crisp load performance',
    ],
    stack: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS'],
    metrics: {
      latency: 'Vite Build',
      throughput: 'Responsive',
      uptime: 'apnatea.com',
    },
    image: canvasImage,
    liveUrl: 'https://apnatea.com',
    repoUrl: 'https://github.com/masum011',
  },
  {
    id: 'proj-offline-rbac-console',
    title: 'Offline-First DataGrid & Auth Suite',
    category: 'Full-Stack',
    year: '2024',
    role: 'Full-Stack & Frontend Developer',
    tagline: 'JWT access/refresh interceptors, Material UI DataGrid & Service Worker sync.',
    description:
      'Engineered an enterprise admin interface featuring Axios JWT token refresh interceptors, Material UI DataGrid with bulk actions, Web Worker offloading, IndexedDB storage, and BroadcastChannel cross-tab synchronization.',
    architecture: 'React.js · MUI DataGrid · IndexedDB · Web & Service Workers · BroadcastChannel',
    impact: 'Offline API caching, cross-tab sync & zero main-thread UI stalls',
    features: [
      'JWT access/refresh token rotation with Axios interceptors & RBAC',
      'Material UI DataGrid with filtering, sorting, pagination & bulk CRUD',
      'IndexedDB + Web Workers + Service Worker caching & cross-tab sync',
    ],
    stack: ['React.js', 'TypeScript', 'Material UI', 'IndexedDB', 'Web Workers', 'Chart.js'],
    metrics: {
      latency: 'Off-Thread',
      throughput: 'Cross-Tab',
      uptime: 'Offline PWA',
    },
    image: workflowImage,
    liveUrl: 'https://masumdev.in',
    repoUrl: 'https://github.com/masum011',
  },
];

export const techStackCategories: TechStackCategory[] = [
  {
    id: 'frontend',
    domain: 'Frontend',
    summary: 'Accessible, fast, SEO-ready interfaces built with modern React and Next.js.',
    tools: [
      {name: 'React.js & Next.js', version: 'App Router', focus: 'SSR, SSG, dynamic routing & components'},
      {name: 'JavaScript (ES6+) & TypeScript', version: 'Strict TS', focus: 'Type-safe UI and predictable logic'},
      {name: 'Tailwind CSS & Material UI', version: 'UI Systems', focus: 'Custom design systems & DataGrid tables'},
      {name: 'Redux Toolkit & TanStack Query', version: 'State & Data', focus: 'Global stores & REST API caching'},
    ],
  },
  {
    id: 'backend',
    domain: 'Backend & APIs',
    summary: 'Secure server-side business logic, authentication, and third-party integrations.',
    tools: [
      {name: 'Node.js & Express.js', version: 'Server', focus: 'Scalable REST APIs & middleware'},
      {name: 'REST APIs & Webhooks', version: 'Integrations', focus: 'Payment gateways & third-party services'},
      {name: 'Authentication & Authorization', version: 'JWT / Cookies', focus: 'Access/refresh tokens & RBAC rules'},
      {name: 'Browser & Worker Offloading', version: 'Performance', focus: 'IndexedDB, Web Workers & Service Workers'},
    ],
  },
  {
    id: 'database',
    domain: 'Database Architecture',
    summary: 'Relational and document data modeling designed for integrity and fast queries.',
    tools: [
      {name: 'PostgreSQL', version: 'Relational SQL', focus: 'Normalized schemas, indexes & joins'},
      {name: 'Supabase', version: 'Postgres + Auth', focus: 'Managed database, row-level security & storage'},
      {name: 'MongoDB', version: 'NoSQL', focus: 'Flexible document collections & aggregations'},
      {name: 'Client Caching & Sync', version: 'IndexedDB', focus: 'Offline persistence & instant table loads'},
    ],
  },
  {
    id: 'tools-deployment',
    domain: 'Tools & Deployment',
    summary: 'End-to-end production hosting, server setup, SSL security, and technical SEO.',
    tools: [
      {name: 'Linux & VPS Hosting', version: 'Production', focus: 'Server provisioning, process management & SSH'},
      {name: 'Nginx & SSL / Domains', version: 'Networking', focus: 'Reverse proxy, HTTPS certs & DNS routing'},
      {name: 'Docker, Vercel & Netlify', version: 'Cloud Deploy', focus: 'Containerized builds & zero-downtime CI/CD'},
      {name: 'Git, GitHub & Technical SEO', version: 'Workflow', focus: 'Version control, Open Graph & Core Vitals'},
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: 'edu-01',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Brainware University, West Bengal',
    location: 'Kolkata, India',
    period: 'Jul 2020 – Jun 2023',
  },
  {
    id: 'edu-02',
    degree: 'Diploma in Computer Science & Technology',
    institution: 'Nibedita Institute of Technology',
    location: 'Murshidabad, India',
    period: 'Jun 2017 – Jun 2020',
  },
];
