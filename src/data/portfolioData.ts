import profilePhoto from '../assets/sangeeta-verma.jpg';
import type {
  AboutContent,
  PersonalInfo,
  ProjectItem,
  ServiceItem,
  SkillCategory,
} from '../types/portfolio';

/**
 * Editable Portfolio Data
 * -----------------------
 * Update your personal details, placeholder links, project screenshots/URLs,
 * and work history directly in this file.
 */

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Sangeeta Verma',
  brandTag: '<Sangeeta />',
  role: 'Full-Stack JavaScript Developer',
  profileImage: profilePhoto,
  yearsOfExperience: '~4 Years',
  availabilityText: 'Available for Freelance Projects',
  heroHeading: 'Building Reliable Web Applications That Solve Real Problems.',
  heroIntro:
    "I'm a Full-Stack JavaScript Developer with 4 years of experience building modern web applications, backend services and scalable solutions.",
  email: 'vermasangita768@gmail.com',
  locationPlaceholder: 'Hisar, Haryana, India — Remote Worldwide',
  platforms: ['Contra', 'Upwork', 'LinkedIn'],
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/sangeeta-verma-977b79201',
    github: 'https://github.com/Sangeeta-verma',
    contra: 'https://contra.com/sangeeta_verma_4sg9djqe',
    upwork: 'https://www.upwork.com/freelancers/~01e7e8557c4f63e329',
  },
};

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: 'About Me',
  heading: 'Practical engineering focused on clarity, reliability, and maintainable code.',
  paragraphs: [
    'With approximately 4 years of hands-on software development experience, I work across the JavaScript and TypeScript ecosystem to turn product ideas into dependable web applications, backend APIs, and mobile experiences.',
    'My problem-solving approach starts with understanding the real workflow behind each feature before writing code. I focus on clear architecture, modular components, and predictable data contracts so applications remain easy to extend as teams and requirements grow.',
    'I enjoy building practical software that saves people time and reduces friction. Whether partnering with startups, agencies, or solo founders on platforms like Contra, Upwork, or LinkedIn, I prioritize clear communication, clean code practices, and steady delivery.',
  ],
  highlights: [
    {
      label: 'Experience',
      value: '~4 Years',
      description: 'Building full-stack JavaScript & TypeScript applications.',
      accent: 'orange',
    },
    {
      label: 'Core Focus',
      value: 'Web, APIs & Mobile',
      description: 'React.js frontends, Node.js/NestJS backends, and React Native apps.',
      accent: 'yellow',
    },
    {
      label: 'Engineering Style',
      value: 'Clean & Modular',
      description: 'Readable TypeScript, structured APIs, and maintainable databases.',
      accent: 'mint',
    },
    {
      label: 'Collaboration',
      value: 'Global Freelance',
      description: 'Available for international contracts on Contra, Upwork & LinkedIn.',
      accent: 'orange',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, accessible user interfaces and modern client architectures.',
    iconName: 'layout',
    accent: 'orange',
    skills: [
      { name: 'React.js', note: 'Component-driven UIs' },
      { name: 'TypeScript', note: 'Type-safe frontend code' },
      { name: 'JavaScript', note: 'ES6+ & async patterns' },
      { name: 'HTML5', note: 'Semantic markup & accessibility' },
      { name: 'CSS3', note: 'Responsive layouts & styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Structured server-side applications and dependable service integrations.',
    iconName: 'server',
    accent: 'yellow',
    skills: [
      { name: 'Node.js', note: 'Runtime & backend services' },
      { name: 'NestJS', note: 'Modular TypeScript APIs' },
      { name: 'REST API Development', note: 'Validation, auth & versioning' },
      { name: 'API Integration', note: 'Third-party & payment/service webhooks' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational data modeling, migrations, and safe query workflows.',
    iconName: 'database',
    accent: 'mint',
    skills: [
      { name: 'PostgreSQL', note: 'Relational schemas & indexing' },
      { name: 'Prisma ORM', note: 'Type-safe queries & migrations' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    subtitle: 'Cross-platform mobile experiences connected to live backend APIs.',
    iconName: 'smartphone',
    accent: 'orange',
    skills: [{ name: 'React Native', note: 'iOS & Android cross-platform apps' }],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Version control, containerization, API testing, and production hosting.',
    iconName: 'wrench',
    accent: 'yellow',
    skills: [
      { name: 'Git', note: 'Branching & collaborative workflows' },
      { name: 'Docker', note: 'Reproducible environments' },
      { name: 'Postman', note: 'API testing & collections' },
      { name: 'PM2', note: 'Node.js process management' },
      { name: 'Nginx', note: 'Reverse proxy & static serving' },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard',
    category: 'Frontend & Data Interface',
    summary:
      'Sample project showcasing a responsive operations and analytics dashboard built with React.js and TypeScript, featuring role-based views, filterable tables, and structured REST API integration.',
    placeholderNotice:
      'Placeholder entry: replace this summary, preview graphic, and links with your actual project details and screenshots.',
    tags: ['React.js', 'TypeScript', 'API Integration', 'Dashboard UI'],
    accent: 'orange',
    previewType: 'dashboard',
    highlights: [
      'Modular React.js & TypeScript component architecture for reusable tables, filters, and form modals',
      'Clean API integration layer with loading, empty, and error states for reliable UX',
      'Responsive dashboard layout adapted for desktop, tablet, and mobile screens',
    ],
    liveUrlPlaceholder: '[Placeholder: Add Live Demo URL]',
    repoUrlPlaceholder: '[Placeholder: Add GitHub Repository URL]',
    screenshotPlaceholder: '[Placeholder: Replace graphic with Admin Dashboard screenshot]',
  },
  {
    id: 'taxi-booking-platform',
    title: 'Taxi Booking Platform',
    category: 'Mobile & Backend System',
    summary:
      'Sample project representing a full-stack ride-booking workflow pairing a React Native mobile experience with a Node.js and PostgreSQL backend via structured REST APIs.',
    placeholderNotice:
      'Placeholder entry: add your real project scope, app screenshots, and repository/store links when ready.',
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'REST APIs'],
    accent: 'yellow',
    previewType: 'taxi',
    highlights: [
      'Cross-platform React Native screens for ride requests, trip status updates, and booking history',
      'Node.js REST API endpoints managing user accounts, trip lifecycle states, and dispatch logic',
      'PostgreSQL relational schema designed for riders, drivers, bookings, and trip records',
    ],
    liveUrlPlaceholder: '[Placeholder: Add App Demo / Case Study URL]',
    repoUrlPlaceholder: '[Placeholder: Add GitHub Repository URL]',
    screenshotPlaceholder: '[Placeholder: Replace graphic with Mobile App screenshots]',
  },
  {
    id: 'backend-api-development',
    title: 'Backend API Development',
    category: 'Server Architecture & ORM',
    summary:
      'Sample project demonstrating a maintainable backend service engineered with Node.js, NestJS, PostgreSQL, and Prisma ORM with clean module boundaries, validation, and container-ready setup.',
    placeholderNotice:
      'Placeholder entry: customize with your API documentation link, Postman collection, or repository details.',
    tags: ['Node.js', 'NestJS', 'PostgreSQL', 'Prisma ORM'],
    accent: 'mint',
    previewType: 'api',
    highlights: [
      'NestJS modular architecture separating controllers, services, DTO validation, and guards',
      'Type-safe database access and schema migrations powered by Prisma ORM and PostgreSQL',
      'Structured error handling, request validation, and Docker/Nginx/PM2 deployment readiness',
    ],
    liveUrlPlaceholder: '[Placeholder: Add API Docs / Swagger URL]',
    repoUrlPlaceholder: '[Placeholder: Add GitHub Repository URL]',
    screenshotPlaceholder: '[Placeholder: Replace graphic with Architecture / API Docs visual]',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'react-frontend',
    title: 'React.js Frontend Development',
    description:
      'Clean, responsive user interfaces built with React.js and TypeScript that stay fast, accessible, and easy for your team to maintain.',
    deliverableHint: 'SPAs, dashboards & component libraries',
    iconName: 'code',
    accent: 'orange',
  },
  {
    id: 'nodejs-backend',
    title: 'Node.js Backend Development',
    description:
      'Structured server-side applications using Node.js, NestJS, PostgreSQL, and Prisma ORM built around clear business logic and data integrity.',
    deliverableHint: 'Scalable services & database schemas',
    iconName: 'server',
    accent: 'yellow',
  },
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Application Development',
    description:
      'End-to-end delivery from UI design implementation and API design to PostgreSQL persistence and production deployment with Docker, PM2, and Nginx.',
    deliverableHint: 'Complete web products from idea to launch',
    iconName: 'layers',
    accent: 'mint',
  },
  {
    id: 'rest-api',
    title: 'REST API Development',
    description:
      'Well-documented, versioned REST APIs with consistent request validation, authentication flows, and clear error responses.',
    deliverableHint: 'Secure, testable API endpoints',
    iconName: 'webhook',
    accent: 'orange',
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    description:
      'Seamless connection of third-party services, webhooks, payment gateways, or external data providers into your frontend or backend.',
    deliverableHint: 'Third-party APIs & webhook workflows',
    iconName: 'plug',
    accent: 'yellow',
  },
  {
    id: 'bug-fixing',
    title: 'Bug Fixing and Feature Development',
    description:
      'Focused troubleshooting, refactoring, and new feature implementation inside existing React.js, TypeScript, or Node.js codebases.',
    deliverableHint: 'Rapid debugging & incremental upgrades',
    iconName: 'wrench',
    accent: 'mint',
  },
];
