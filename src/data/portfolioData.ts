export interface ExperienceItem {
  company: string;
  location?: string;
  role: string;
  duration: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshots?: {
    src: string;
    caption: string;
  }[];
  featured: boolean;
  category: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  duration: string;
  cgpa: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const PROFILE = {
  firstName: 'Sanjay',
  fullName: 'Sanjay M',
  headline: 'Software Developer | Full Stack Developer | AI Enthusiast',
  animatedRoles: [
    'Full Stack Developer (MERN Stack)',
    'Software Developer',
    'AI & Generative AI Enthusiast',
  ],
  intro:
    "I'm a Computer Science Engineering graduate passionate about building modern web applications, solving real-world problems and exploring AI-powered technologies.",
  summary:
    'Full Stack Developer (B.Tech CSE) with professional experience building React.js, Node.js, Express.js, MongoDB and PostgreSQL applications at Finverse Ltd, SmartED Innovations and Grasim Industries. Built projects with JWT authentication, RBAC, Socket.io and Stripe payments.',
  location: 'Udupi, Karnataka, India',
  preferredLocations: 'Bengaluru, Hyderabad & Pune',
  availability: 'Open to Opportunities',
  email: 'sanjaysbk236@gmail.com',
  phone: '+91 9901752590',
  githubUsername: 'Sanjaysbk45',
  githubUrl: 'https://github.com/Sanjaysbk45',
  linkedinUrl: 'https://www.linkedin.com/in/sanjay-m-8207ba2a3/',
  avatarUrl: '/avatar.jpg',
  resumePath: '/Sanjay_M_Resume.pdf',
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'CSE Foundation',
    detail:
      'B.Tech in Computer Science & Engineering from Srinivas University Institute of Engineering and Technology, Mangalore (2022–2026, CGPA 7.63).',
  },
  {
    title: 'Full Stack Engineering',
    detail:
      'Hands-on production experience with React.js, Node.js, Express.js, MongoDB, and PostgreSQL — from REST APIs and MVC architecture to JWT/RBAC security.',
  },
  {
    title: 'AI & LLM Curiosity',
    detail:
      'Experience annotating multimodal (video, audio, image) AI datasets using Claude with Team Lead & QC responsibilities, alongside Data Science & ML training.',
  },
  {
    title: 'Continuous Builder',
    detail:
      '6 technical certifications across AWS Cloud Foundations, Full Stack Web Development, Power BI, Python, and Machine Learning.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages & querying',
    skills: ['JavaScript (ES6+)', 'Python', 'Java', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Modern reactive interfaces',
    skills: [
      'React.js',
      'React Hooks',
      'Context API',
      'Tailwind CSS',
      'Bootstrap',
      'Vite',
      'Responsive Design',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, auth & real-time',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'Socket.io',
      'bcrypt',
      'Helmet.js',
      'MVC Architecture',
      'CRUD Operations',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document stores',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Workflow, cloud & analytics',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'AWS (Cloud Foundations)',
      'Vercel',
      'Stripe API',
      'Power BI',
      'Agile',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Emerging Technologies',
    subtitle: 'AI workflows & ML foundations',
    skills: [
      'AI Data Annotation (Claude)',
      'Quality Control (QC)',
      'Data Science & Machine Learning',
      'scikit-learn',
      'SQL-Grounded Assistant Logic',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Finverse Ltd',
    location: 'Bangalore',
    role: 'Application Developer Intern',
    duration: 'Jul 2026 – Oct 2026',
    highlights: [
      'Developed and enhanced features for two applications using React.js, JavaScript, and Node.js.',
      'Tested, debugged, and resolved issues while collaborating with a small development team.',
    ],
    technologies: ['React.js', 'JavaScript', 'Node.js'],
  },
  {
    company: 'SunITES Consulting Pvt Ltd',
    role: 'AI Data Annotator (Team Leader and QC)',
    duration: 'Feb 2026 – Jul 2026',
    highlights: [
      'Annotated video, audio, and image data for AI projects using Claude.',
      'Promoted to Team Leader and QC after 2 months; performed quality checks to maintain accuracy and consistency.',
    ],
    technologies: ['Claude', 'AI Data Annotation', 'Quality Control (QC)', 'Team Leadership'],
  },
  {
    company: 'SmartED Innovations',
    location: 'Bangalore',
    role: 'Web Development Intern',
    duration: 'Aug 2025 – Nov 2025',
    highlights: [
      'Built and deployed 3+ responsive web applications using React.js, Node.js, and Express.js with component-based architecture.',
      'Designed MongoDB schemas and implemented full CRUD operations across multiple collections.',
      'Managed the team codebase on GitHub using feature branches and pull requests, reducing merge conflicts through a clear branching strategy.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git', 'GitHub'],
  },
  {
    company: 'Grasim Industries',
    location: 'Karwar',
    role: 'Software Engineering Intern',
    duration: 'Apr 2025 – Jun 2025',
    highlights: [
      'Delivered an 8-page responsive corporate website using React, HTML5, and CSS3.',
    ],
    technologies: ['React', 'HTML5', 'CSS3'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'freelance-flow',
    name: 'FreelanceFlow',
    tagline: 'B2B Freelance Management SaaS & Financial Dashboard',
    description:
      'A multi-tenant B2B SaaS dashboard built with PostgreSQL and React that consolidates client CRM, project & task tracking, persistent time logging, transactional PDF invoice generation, financial analytics, and FlowBot — an in-app SQL-grounded assistant.',
    highlights: [
      '6 REST API modules (clients, projects, tasks, time logs, invoices, dashboard/assistant) following clean MVC architecture.',
      'JWT authentication, bcrypt password hashing, Helmet.js security headers, and strict per-user multi-tenant SQL isolation.',
      'Persistent server-synced stopwatch timer, transactional invoicing preventing double-billing, PDFKit invoice export, and Recharts financial dashboard.',
      'FlowBot assistant answering natural-language queries over live user SQL data without external API leakage.',
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'JWT',
      'bcrypt',
      'Helmet.js',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Sanjaysbk45/freelance-flow',
    screenshots: [
      { src: '/projects/freelanceflow-dashboard.png', caption: 'Financial Dashboard & KPIs' },
      { src: '/projects/freelanceflow-invoices.png', caption: 'Invoice Management & PDF Export' },
    ],
    featured: true,
    category: 'PostgreSQL · B2B SaaS · MVC',
  },
  {
    id: 'nichelink',
    name: 'NicheLink',
    tagline: 'Real-Time Remote Work Community Platform',
    description:
      'A MERN community platform where remote workers connect inside dedicated niche tribes (such as SaaS Developers, Digital Nomads, and Technical Writers), publish sanitized rich-text posts with nested comment threads, match on collaborations, message in real time, and subscribe to a Stripe-powered Pro tier.',
    highlights: [
      'JWT authentication with bcrypt hashing and 4-tier Role-Based Access Control (Guest, Free, Pro, Admin) enforced on protected Express routes.',
      'Socket.io real-time direct messaging with instant delivery, typing indicators, online presence, and MongoDB chat persistence.',
      'Quill rich-text editor with client/server HTML sanitization, Cloudinary/local image uploads, nested comments, and Project Match board.',
      'Stripe Checkout ($9/mo Pro tier) with webhook verification and subscription gating.',
    ],
    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Socket.io',
      'JWT',
      'Stripe',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Sanjaysbk45/Nichelink',
    screenshots: [
      { src: '/projects/nichelink-home.png', caption: 'NicheLink Landing & Community Hub' },
      { src: '/projects/nichelink-messages.png', caption: 'Real-time Socket.io Direct Messaging' },
    ],
    featured: true,
    category: 'MERN Stack · Real-Time · SaaS',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Srinivas University Institute of Engineering and Technology, Mangalore',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering',
    duration: '2022 – 2026',
    cgpa: '7.63',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'AWS Cloud Foundations', issuer: 'Amazon Web Services' },
  { title: 'Full Stack Web Development', issuer: 'SmartED Innovations' },
  { title: 'Microsoft Power BI', issuer: 'SmartED Innovations' },
  { title: 'Data Science and Machine Learning', issuer: 'YBI Foundation' },
  { title: 'Python Programming', issuer: 'Ethnotech Academic Solutions' },
  { title: 'Web Development', issuer: 'Codsoft' },
];

export interface SnapshotRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  pushed_at: string;
}

// Verified GitHub API snapshot captured for offline/rate-limited fallback only
export const VERIFIED_GITHUB_SNAPSHOT = {
  user: {
    login: 'Sanjaysbk45',
    name: 'Sanjay ',
    avatar_url: 'https://avatars.githubusercontent.com/u/155040722?v=4',
    html_url: 'https://github.com/Sanjaysbk45',
    public_repos: 8,
    followers: 0,
    following: 1,
    created_at: '2023-12-28T03:41:15Z',
  },
  repos: [
    {
      id: 1,
      name: 'Nichelink',
      html_url: 'https://github.com/Sanjaysbk45/Nichelink',
      description:
        'Remote work community platform built with MERN, Socket.io real-time messaging, RBAC, and Stripe subscriptions.',
      homepage: null,
      language: 'JavaScript',
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2026-10-30T10:05:12Z',
      pushed_at: '2026-10-30T10:05:09Z',
    },
    {
      id: 2,
      name: 'freelance-flow',
      html_url: 'https://github.com/Sanjaysbk45/freelance-flow',
      description:
        'B2B SaaS freelance management dashboard with PostgreSQL, time tracking, PDF invoicing, and FlowBot.',
      homepage: null,
      language: 'JavaScript',
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2026-10-29T10:38:39Z',
      pushed_at: '2026-10-29T10:38:35Z',
    },
    {
      id: 3,
      name: 'Sanjaysbk45',
      html_url: 'https://github.com/Sanjaysbk45/Sanjaysbk45',
      description: 'Config files for my GitHub profile.',
      homepage: null,
      language: null,
      topics: ['config', 'github-config'],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2026-10-30T10:08:43Z',
      pushed_at: '2026-10-30T10:08:39Z',
    },
    {
      id: 4,
      name: 'YBI-FOUNDATION-',
      html_url: 'https://github.com/Sanjaysbk45/YBI-FOUNDATION-',
      description: 'Data Science & Machine Learning coursework and project submission.',
      homepage: null,
      language: null,
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2024-08-26T05:00:08Z',
      pushed_at: '2024-08-26T05:00:05Z',
    },
    {
      id: 5,
      name: 'Calculator',
      html_url: 'https://github.com/Sanjaysbk45/Calculator',
      description: null,
      homepage: null,
      language: 'HTML',
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2023-12-28T03:55:42Z',
      pushed_at: '2023-12-28T03:55:39Z',
    },
    {
      id: 6,
      name: 'Landing-page',
      html_url: 'https://github.com/Sanjaysbk45/Landing-page',
      description: null,
      homepage: null,
      language: 'HTML',
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2023-12-28T03:54:35Z',
      pushed_at: '2023-12-28T03:54:31Z',
    },
    {
      id: 7,
      name: 'portfolio',
      html_url: 'https://github.com/Sanjaysbk45/portfolio',
      description: null,
      homepage: null,
      language: 'HTML',
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2023-12-28T03:53:32Z',
      pushed_at: '2023-12-28T03:53:42Z',
    },
    {
      id: 8,
      name: 'Calculator-',
      html_url: 'https://github.com/Sanjaysbk45/Calculator-',
      description: null,
      homepage: null,
      language: null,
      topics: [],
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      updated_at: '2023-12-28T15:17:33Z',
      pushed_at: '2023-12-28T15:19:24Z',
    },
  ] as SnapshotRepo[],
  languages: [
    { name: 'JavaScript', bytes: 252923, percentage: 75.9 },
    { name: 'HTML', bytes: 79271, percentage: 23.8 },
    { name: 'CSS', bytes: 6935, percentage: 2.1 },
  ],
};
