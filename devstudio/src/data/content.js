import { Code2, Database, Globe, Layers, LayoutDashboard, Lock, MessageSquare, Palette, Rocket, Server, ShoppingBag, Terminal, Wrench, Zap } from 'lucide-react';

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export const ABOUT_PILLARS = [
  {
    title: 'Custom Website Development',
    description:
      'Tailored from the ground up to match your brand, workflow, and goals—never bloated generic templates.',
    icon: Code2,
  },
  {
    title: 'Business-Focused Solutions',
    description:
      'Every layout, interaction, and technical decision is engineered to convert visitors and support growth.',
    icon: Zap,
  },
  {
    title: 'Client-Oriented Approach',
    description:
      'Direct, transparent communication from initial discovery to launch, with your feedback guiding every milestone.',
    icon: MessageSquare,
  },
  {
    title: 'Responsive & Scalable',
    description:
      'Pixel-sharp across mobile, tablet, and desktop, built on modern architecture ready to scale with your business.',
    icon: Layers,
  },
  {
    title: 'End-to-End Delivery',
    description:
      'Complete ownership of planning, UI design, frontend, backend, database setup, testing, and production deployment.',
    icon: Rocket,
  },
];

export const SERVICES = [
  {
    title: 'Business Website Development',
    icon: Globe,
    accent: 'from-indigo-500/20 to-cyan-500/10',
    iconColor: 'text-indigo-400',
    description:
      'High-converting digital storefronts that establish authority and generate qualified leads.',
    features: [
      'Company & corporate websites',
      'Service-based business websites',
      'High-converting landing pages',
      'SEO-ready & fast performance',
    ],
  },
  {
    title: 'E-commerce Development',
    icon: ShoppingBag,
    accent: 'from-violet-500/20 to-indigo-500/10',
    iconColor: 'text-violet-400',
    description:
      'Complete online stores engineered for frictionless browsing, checkout, and order management.',
    features: [
      'Custom online storefronts',
      'Product & inventory management',
      'Shopping cart & secure checkout',
      'Payment gateway & order tracking',
    ],
  },
  {
    title: 'Full-Stack Web Applications',
    icon: Terminal,
    accent: 'from-cyan-500/20 to-blue-500/10',
    iconColor: 'text-cyan-400',
    description:
      'Robust, scalable web applications built with modern React, Next.js, Node.js, and PostgreSQL.',
    features: [
      'Custom web application architecture',
      'Backend & REST/API integrations',
      'PostgreSQL / Supabase databases',
      'Secure user authentication systems',
    ],
  },
  {
    title: 'Dashboard & Admin Panels',
    icon: LayoutDashboard,
    accent: 'from-blue-500/20 to-indigo-500/10',
    iconColor: 'text-blue-400',
    description:
      'Internal tools and client portals that centralize operations and visualize business data.',
    features: [
      'Custom business dashboards',
      'Customer & inventory management',
      'Real-time analytics & reporting',
      'Role-based access control (RBAC)',
    ],
  },
  {
    title: 'UI/UX & Website Redesign',
    icon: Palette,
    accent: 'from-fuchsia-500/20 to-violet-500/10',
    iconColor: 'text-fuchsia-400',
    description:
      'Transform outdated websites into refined, modern interfaces that elevate brand perception.',
    features: [
      'Modern interface & visual systems',
      'Complete website redesigns',
      'Mobile-first responsive layouts',
      'Conversion & UX improvements',
    ],
  },
  {
    title: 'Maintenance & Support',
    icon: Wrench,
    accent: 'from-emerald-500/20 to-cyan-500/10',
    iconColor: 'text-emerald-400',
    description:
      'Reliable ongoing technical care to keep your website fast, secure, and up to date.',
    features: [
      'Content & feature updates',
      'Bug fixes & troubleshooting',
      'Speed & performance optimization',
      'Security patches & technical support',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Business Websites',
  'E-commerce',
  'Web Applications',
  'Landing Pages',
  'Custom Solutions',
];

export const PROJECTS = [
  {
    id: 'meridian-advisory',
    name: 'Meridian Financial Advisory',
    category: 'Business Websites',
    overview:
      'A refined corporate web presence for a boutique wealth and business advisory firm, designed to build instant trust and streamline consultation bookings.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: '#contact',
    mockupType: 'corporate',
    challenge:
      'Their previous website felt dated, loaded slowly on mobile devices, and lacked a clear path for prospective clients to book discovery calls.',
    solution:
      'Designed a clean editorial layout with structured service breakdowns, interactive consultation scheduling, and optimized performance scores across all devices.',
    deliverables: [
      'Custom multi-page responsive website',
      'Interactive consultation booking flow',
      'SEO metadata & structured schema setup',
      'Sub-second page load optimization',
    ],
  },
  {
    id: 'velora-commerce',
    name: 'Velora Minimalist Store',
    category: 'E-commerce',
    overview:
      'A modern direct-to-consumer e-commerce storefront featuring instant filtering, slide-out cart drawer, and seamless Stripe checkout.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Stripe', 'Tailwind CSS'],
    liveUrl: '#contact',
    mockupType: 'ecommerce',
    challenge:
      'The brand needed a fast, mobile-first shopping experience without the rigid design constraints and monthly plugin bloat of off-the-shelf templates.',
    solution:
      'Built a custom headless storefront with real-time inventory syncing, streamlined 2-step checkout, and an intuitive admin panel for order fulfillment.',
    deliverables: [
      'Custom product catalog with instant filtering',
      'Persistent slide-over cart & Stripe checkout',
      'Order management & automated email receipts',
      'Mobile-optimized product detail pages',
    ],
  },
  {
    id: 'pulseflow-saas',
    name: 'PulseFlow Operations Hub',
    category: 'Web Applications',
    overview:
      'A full-stack project and client operations web application with role-based permissions, real-time status tracking, and automated reporting.',
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Auth.js'],
    liveUrl: '#contact',
    mockupType: 'dashboard',
    challenge:
      'Growing service teams were juggling spreadsheets and disconnected tools to track client deliverables, billing milestones, and team capacity.',
    solution:
      'Engineered a unified full-stack web application backed by PostgreSQL with secure role-based authentication, live KPI dashboards, and client portals.',
    deliverables: [
      'Role-based authentication & team workspaces',
      'Real-time analytics & KPI dashboard',
      'Automated PDF summary exports',
      'REST API & webhook integrations',
    ],
  },
  {
    id: 'kinetix-launch',
    name: 'Kinetix AI Product Launch',
    category: 'Landing Pages',
    overview:
      'A high-converting dark-mode product launch landing page with interactive feature previews, pricing toggles, and waitlist capture.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: '#contact',
    mockupType: 'landing',
    challenge:
      'A startup preparing for product launch needed a standout landing page capable of clearly explaining a technical product and maximizing early signups.',
    solution:
      'Crafted a narrative-driven landing page with interactive UI previews, clear value hierarchy, and instant database-backed waitlist onboarding.',
    deliverables: [
      'Conversion-focused hero & feature architecture',
      'Interactive pricing & comparison section',
      'Database-backed waitlist & email confirmation',
      '100/100 Lighthouse performance optimization',
    ],
  },
  {
    id: 'apex-booking',
    name: 'Apex Clinic & Booking Portal',
    category: 'Custom Solutions',
    overview:
      'A tailored appointment booking and patient intake platform with automated reminders, staff calendars, and secure document handling.',
    technologies: ['Next.js', 'Supabase', 'TypeScript', 'Tailwind CSS', 'Resend'],
    liveUrl: '#contact',
    mockupType: 'portal',
    challenge:
      'Manual phone bookings and paper intake forms were creating scheduling bottlenecks and administrative overhead for a multi-location clinic.',
    solution:
      'Developed a custom online booking portal with real-time slot availability, digital intake forms, and automated email/SMS appointment confirmations.',
    deliverables: [
      'Real-time multi-practitioner scheduling engine',
      'Digital client intake forms & secure storage',
      'Automated email notifications & reminders',
      'Staff admin dashboard for daily schedules',
    ],
  },
  {
    id: 'nordic-studio',
    name: 'Nordic Architecture Studio',
    category: 'Business Websites',
    overview:
      'An architectural portfolio and inquiry platform showcasing residential and commercial projects with fluid gallery transitions.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: '#contact',
    mockupType: 'studio',
    challenge:
      'The studio required a minimalist digital presence that let their visual work breathe while making it effortless for property developers to inquire.',
    solution:
      'Designed a gallery-grade responsive website with refined typography, filterable project archives, and a tailored project brief inquiry form.',
    deliverables: [
      'Minimalist grid & editorial project case studies',
      'Category & location project filtering',
      'Custom project brief submission workflow',
      'Responsive image optimization pipeline',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'Understand your business, target audience, goals, requirements, and expectations through a focused consultation.',
  },
  {
    step: '02',
    title: 'Planning',
    description:
      'Define the website architecture, core features, technology stack, deliverables, and a clear project timeline.',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'Craft the visual direction, typography, color system, and responsive user interface tailored to your brand.',
  },
  {
    step: '04',
    title: 'Development',
    description:
      'Build the frontend, backend, database schema, authentication, and all required third-party integrations.',
  },
  {
    step: '05',
    title: 'Testing',
    description:
      'Rigorously test functionality, cross-device responsiveness, accessibility, security, and loading performance.',
  },
  {
    step: '06',
    title: 'Launch',
    description:
      'Deploy to production, configure domain & SSL, and provide a smooth handover with documentation and support.',
  },
];

export const TECH_CATEGORIES = [
  {
    category: 'Frontend',
    icon: Code2,
    color: 'text-indigo-400',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    icon: Server,
    color: 'text-cyan-400',
    items: ['Node.js', 'API Development', 'Server Actions'],
  },
  {
    category: 'Database',
    icon: Database,
    color: 'text-violet-400',
    items: ['PostgreSQL', 'Supabase', 'Data Modeling'],
  },
  {
    category: 'Authentication',
    icon: Lock,
    color: 'text-emerald-400',
    items: ['Auth.js', 'Supabase Auth', 'Role-Based Access'],
  },
  {
    category: 'Tools & Hosting',
    icon: Rocket,
    color: 'text-blue-400',
    items: ['Git', 'GitHub', 'Vercel', 'CI/CD'],
  },
  {
    category: 'Integrations',
    icon: Layers,
    color: 'text-fuchsia-400',
    items: ['Payment Gateways', 'Email Services', 'Third-Party APIs'],
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'Customized Solutions',
    description:
      'Built specifically around your business model and requirements—never forced into a rigid template.',
  },
  {
    title: 'Direct Communication',
    description:
      'You work directly with the developer building your product. No account managers or lost-in-translation delays.',
  },
  {
    title: 'Business-Focused Development',
    description:
      'Every feature and layout is designed with conversions, clarity, and real business ROI in mind.',
  },
  {
    title: 'Modern Technologies',
    description:
      'Powered by React, Next.js, TypeScript, and PostgreSQL for industry-leading speed, reliability, and SEO.',
  },
  {
    title: 'Responsive Website Development',
    description:
      'Fluid, touch-friendly experiences that look and perform seamlessly on smartphones, tablets, and desktops.',
  },
  {
    title: 'Transparent Project Process',
    description:
      'Clear milestones, regular progress previews, and upfront scope so you always know where your project stands.',
  },
  {
    title: 'Scalable Solutions',
    description:
      'Clean, modular codebase ready to grow with new features, admin dashboards, or integrations down the road.',
  },
  {
    title: 'Post-Launch Support',
    description:
      'Ongoing maintenance, updates, and technical assistance available after launch so you are never left stranded.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What types of websites do you develop?',
    a: 'I build custom business and corporate websites, high-converting landing pages, full-featured e-commerce stores, custom full-stack web applications, and internal dashboards or admin panels—all tailored to your specific goals.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Pricing depends on the scope, number of pages, custom features, and integrations required. Simple business websites and landing pages have a lower investment than custom e-commerce or full-stack web applications. After a quick discovery chat, I provide a clear, fixed-scope proposal with no hidden fees.',
  },
  {
    q: 'How long does development take?',
    a: 'A focused landing page or business website typically takes 2 to 4 weeks. E-commerce stores and custom full-stack web applications generally take 4 to 8+ weeks depending on complexity. You will receive a clear milestone schedule before we begin.',
  },
  {
    q: 'Can you integrate online payments?',
    a: 'Yes. I integrate secure payment gateways such as Stripe, Razorpay, PayPal, and other regional providers for one-time purchases, e-commerce checkouts, subscriptions, and invoice payments.',
  },
  {
    q: 'Will my website be mobile-friendly?',
    a: 'Absolutely. Every website and web application is designed and developed with a mobile-first, fully responsive approach—ensuring fast loading and intuitive navigation across phones, tablets, laptops, and large monitors.',
  },
  {
    q: 'Do you provide hosting and domain setup?',
    a: 'Yes. I handle the complete production deployment (such as Vercel and managed databases), connect your custom domain, configure SSL certificates, and set up professional email routing so your site launches smoothly.',
  },
  {
    q: 'Do you offer maintenance after launch?',
    a: 'Yes. I offer flexible post-launch maintenance and support for content updates, performance monitoring, security patches, bug fixes, and new feature additions whenever your business needs them.',
  },
];

export const WEBSITE_TYPES = [
  'Business Website',
  'E-commerce Website',
  'Web Application',
  'Landing Page',
  'Custom Website',
];

export const REQUIRED_FEATURES = [
  'Payment Integration',
  'User Authentication',
  'Admin Dashboard',
  'Database Integration',
  'API Integration',
  'Other',
];

export const BUDGET_OPTIONS = [
  'Under $1,500',
  '$1,500 – $3,500',
  '$3,500 – $7,500',
  '$7,500+',
  'Flexible / Need Guidance',
];

export const CONTACT_EMAIL = 'hello@devstudio.pro';
export const WHATSAPP_NUMBER = '15551234567';

export const INITIAL_FORM_DATA = {
  fullName: '',
  email: '',
  businessName: '',
  websiteType: 'Business Website',
  requiredFeatures: [],
  estimatedBudget: '$1,500 – $3,500',
  projectDescription: '',
};

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi! I visited your portfolio and would like to discuss a website project.'
  )}`;
