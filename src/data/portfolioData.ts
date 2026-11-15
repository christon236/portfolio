import type {
  MetricItem,
  TechSkill,
  ProjectItem,
  TimelineMilestone,
  EducationItem,
  ContactInfo,
} from '../types/portfolio';

export const profile = {
  name: 'JOHN CHRISTAN J',
  shortName: 'John Christan',
  role: 'Python Django Full Stack Developer',
  email: 'christon236@gmail.com',
  phone: '+91 7904742144',
  phoneHref: 'tel:+917904742144',
  whatsappHref: 'https://wa.me/917904742144',
  github: 'https://github.com/christon236',
  linkedin: 'https://www.linkedin.com/in/john-christan',
  location: 'Kanyakumari, Tamil Nadu',
  availability: 'Immediate joiner · Open to relocation',
  resumeUrl: '/John_Christan_Resume.pdf',
  resumeFileName: 'John_Christan_J_Resume.pdf',
};

export const heroData = {
  developerTag: '</ Python Django Developer />',
  name: profile.name,
  role: profile.role,
  stackLine: 'Python · Django · DRF · React · MySQL',
  description:
    'I build production web apps with Django and React. Most recently, an ISBN inventory system that manages 40,000+ books for a Dubai bookstore and replaced manual data entry.',
  socials: [
    { label: 'GitHub', href: profile.github, icon: 'github' },
    { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
    { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
  ],
};

export const aboutData = {
  bio: [
    'Python Django Full Stack Developer building production web applications with Django, Django REST Framework, React, JavaScript and MySQL.',
    'I have delivered freelance work for a Dubai client: an ISBN inventory automation system and a live Shopify store migration. I also have internship experience in Git-based Agile teams.',
    'Strong in REST APIs, relational databases, authentication, third-party API integration and responsive UI.',
  ],
  metrics: [
    { id: 'records', icon: 'database', value: '40,000+', label: 'Book records managed' },
    { id: 'clients', icon: 'briefcase', value: '2', label: 'Client projects (Dubai)' },
    { id: 'internships', icon: 'code', value: '2', label: 'Dev internships' },
    { id: 'joiner', icon: 'rocket', value: 'Immediate', label: 'Joiner · Open to relocate' },
  ] as MetricItem[],
};

export const skillGroups: { id: TechSkill['category']; label: string }[] = [
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'database', label: 'Databases' },
  { id: 'tool', label: 'Tools & Platforms' },
];

export const skillsData: TechSkill[] = [
  { name: 'Python', category: 'backend', iconKey: 'python' },
  { name: 'Django', category: 'backend', iconKey: 'django' },
  { name: 'Django REST Framework', category: 'backend', iconKey: 'drf' },
  { name: 'REST APIs', category: 'backend', iconKey: 'restapi' },
  { name: 'Django ORM', category: 'backend', iconKey: 'orm' },
  { name: 'Auth & Permissions', category: 'backend', iconKey: 'auth' },
  { name: 'React', category: 'frontend', iconKey: 'react' },
  { name: 'JavaScript', category: 'frontend', iconKey: 'javascript' },
  { name: 'TypeScript', category: 'frontend', iconKey: 'typescript' },
  { name: 'HTML5', category: 'frontend', iconKey: 'html' },
  { name: 'CSS3', category: 'frontend', iconKey: 'css' },
  { name: 'Bootstrap', category: 'frontend', iconKey: 'bootstrap' },
  { name: 'MySQL', category: 'database', iconKey: 'mysql' },
  { name: 'SQLite', category: 'database', iconKey: 'sqlite' },
  { name: 'SQL', category: 'database', iconKey: 'sql' },
  { name: 'Git', category: 'tool', iconKey: 'git' },
  { name: 'GitHub', category: 'tool', iconKey: 'github' },
  { name: 'Postman', category: 'tool', iconKey: 'postman' },
  { name: 'Shopify / Liquid', category: 'tool', iconKey: 'shopify' },
  { name: 'VS Code', category: 'tool', iconKey: 'vscode' },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'bookhero-inventory',
    title: 'BookHero – ISBN Inventory Automation System',
    name: 'BookHero',
    subtitle: 'ISBN Inventory Automation',
    badge: 'Freelance · Dubai Client',
    description:
      'A full stack inventory system for a Dubai bookstore. Staff scan ISBNs on mobile, book details are fetched automatically, and admins approve submissions that publish straight to Shopify.',
    highlights: [
      'Manages 40,000+ book records and replaced manual data entry',
      'Auto metadata lookup via the Google Books and Open Library APIs',
      'Role-based Admin/Staff access, duplicate checks, stock-out alerts and CSV reports',
    ],
    image: '/images/project_bookhero.webp',
    tags: ['Python', 'Django', 'React', 'JavaScript', 'MySQL', 'REST APIs', 'Shopify API'],
    isPrivate: true,
    featured: true,
    caseStudy: {
      overview:
        'BookHero is a Dubai bookstore with a catalogue of over 40,000 titles. I built the internal system the team now uses to catalogue, shelve and publish books.',
      problem:
        'Every book was entered by hand: typing the title, author and details, deciding a shelf, then re-creating the product on the Shopify store. It was slow, it produced duplicates, and nobody had a clear view of stock levels.',
      solution:
        'A two-sided web app. A mobile-friendly Staff app lets staff scan an ISBN and assign shelf and quantity. The backend fetches the book metadata automatically. An Admin dashboard reviews each submission and, once approved, publishes the book directly to Shopify.',
      role: 'Full stack developer: client requirements, database design, Django backend and APIs, React interfaces, third-party integrations and delivery.',
      features: [
        'ISBN scanning in a mobile Staff app, with shelf and quantity assignment',
        'Automatic metadata lookup from the Google Books and Open Library APIs',
        'Admin review and approval queue; approved books are published straight to Shopify',
        'Title + author duplicate detection before a record is created',
        'Shelf-based waiting list, stock checks and stock-out alerts',
        'Role-based Admin and Staff access with content-flag review',
        'Activity log of every action and CSV-exportable reports',
      ],
      flow: [
        { label: 'Scan', detail: 'Staff scans the ISBN and sets shelf and quantity' },
        { label: 'Lookup', detail: 'Django fetches metadata from Google Books / Open Library' },
        { label: 'Check', detail: 'Duplicate (title + author) and stock checks run' },
        { label: 'Review', detail: 'Admin approves or flags the submission' },
        { label: 'Publish', detail: 'Approved book is pushed to the Shopify store' },
      ],
      results: [
        '40,000+ book records managed in one system',
        'Manual data entry replaced by scan-and-approve',
        'Duplicates caught before they reach the store',
        'Clear stock visibility with alerts and exportable reports',
      ],
    },
  },
  {
    id: 'bookhero-shopify',
    title: 'BookHero.ae – Shopify Theme Migration to Dawn',
    name: 'BookHero.ae',
    subtitle: 'Shopify Online Store 2.0 Migration',
    badge: 'E-commerce · Dubai Client',
    description:
      'Migrated a live Shopify bookstore from a legacy theme to Dawn (Online Store 2.0) without any change to the live site or store data.',
    highlights: [
      'Rebuilt every storefront page plus 31 PageFly pages',
      'Restored 8 app embeds and tracking (GTM, Meta Pixel, Clarity, Hotjar)',
      'Removed jQuery and dead code left by 11 uninstalled apps',
    ],
    image: '/images/project_shopify.webp',
    imageNote: 'Illustration',
    tags: ['Shopify', 'Liquid', 'Online Store 2.0', 'JavaScript', 'HTML5', 'CSS3', 'PageFly'],
    isPrivate: true,
    featured: true,
    caseStudy: {
      overview:
        'BookHero.ae ran on a legacy Shopify theme that was hard to edit and full of leftover code from old apps. I moved it to Shopify’s Dawn theme (Online Store 2.0) while the store stayed live.',
      problem:
        'The old theme could not use Online Store 2.0 sections, so every content change needed code edits. Eleven uninstalled apps had left jQuery and dead scripts behind, and tracking was spread across hard-coded snippets.',
      solution:
        'I built the new theme on Dawn in parallel and rebuilt every page and section to match the store. Tracking and app embeds were restored the Online Store 2.0 way, and the old code was removed. It went live with no change to products, collections, prices or customers.',
      role: 'Shopify developer: theme audit, migration, Liquid and JavaScript development, QA across devices and launch.',
      features: [
        'Every storefront page rebuilt on Dawn, plus 31 PageFly landing pages',
        '8 app embeds restored, along with Google Tag Manager, Meta Pixel, Microsoft Clarity and Hotjar',
        'jQuery and dead code from 11 uninstalled apps removed',
        'Content made editable in the theme editor, so no code is needed for updates',
        'Paginated search with filters and sorting',
      ],
      results: [
        'Live store migrated with zero change to store data',
        'jQuery and legacy app scripts removed from the theme',
        'Store team can edit content without a developer',
      ],
    },
  },
  {
    id: 'geosys',
    title: 'Geosys Corporate Website',
    name: 'Geosys',
    subtitle: 'Corporate Website + Admin Panel',
    badge: 'Internship Project',
    description:
      'The corporate website for Geosys IT Solutions, built solo during my internship: a Django REST API, a React + TypeScript frontend, and an admin panel that edits every section of the live site in place.',
    highlights: [
      'Inline admin panel: create, update and delete content on any section',
      'Django REST Framework API with JWT authentication',
      'Animated React frontend that falls back to bundled content if the API is down',
    ],
    image: '/images/project_geosys.webp',
    tags: ['Python', 'Django', 'DRF', 'JWT', 'React', 'TypeScript', 'Tailwind', 'MySQL'],
    repos: [
      { label: 'Backend', url: 'https://github.com/christon236/geosys-backend' },
      { label: 'Frontend', url: 'https://github.com/christon236/geosys-frontend' },
    ],
    featured: true,
    caseStudy: {
      overview:
        'Geosys IT Solutions needed a modern corporate website its team could keep up to date on its own. I built the whole thing solo during my internship: the Django REST backend, the React frontend and the admin panel.',
      problem:
        'On a typical corporate site, every change to a hero slide, a job opening, a news article or a client logo needs a developer to edit code and redeploy. The company wanted to manage its own content without that.',
      solution:
        'I built a Django REST Framework API that stores every piece of site content, and a React + TypeScript frontend that reads it. When an admin logs in, each section of the live site gets an edit button that opens a form for that section, so content is changed right where it appears.',
      role: 'Sole developer: Django REST backend, React frontend and admin panel.',
      features: [
        'Inline admin mode: about 36 section editors (hero slides, statistics, services, products, clients, testimonials, jobs, news, footer and more) with create, update and delete',
        'Django REST Framework ViewSets for every content type, with image uploads',
        'JWT login (SimpleJWT), protected admin routes, OTP-based password reset and change-credentials',
        'Careers page with job listings and applications; partner enquiry and contact forms saved to the backend',
        'React hooks fetch each section from the API and refetch after every admin save',
        'Bundled fallback content, so the site still renders if the API is unreachable',
        'Animated, responsive UI with Framer Motion, GSAP, Three.js and smooth scrolling across about 10 pages',
      ],
      flow: [
        { label: 'Log in', detail: 'Admin signs in and the API issues a JWT' },
        { label: 'Edit', detail: 'Admin opens the edit form on any section of the live site' },
        { label: 'Save', detail: 'A DRF ViewSet validates and stores the change' },
        { label: 'Refetch', detail: 'The section hook reloads its data from the API' },
        { label: 'Live', detail: 'Visitors see the updated content, with no redeploy' },
      ],
      results: [
        'Company team updates text, images, jobs and news without a developer',
        'About 36 editable sections across the site',
        'Site keeps working from fallback content if the backend is down',
      ],
    },
  },
  {
    id: 'entrix',
    title: 'ENTRIX – Gym Management System',
    name: 'ENTRIX',
    subtitle: 'Gym Management System',
    badge: 'Personal Project',
    description:
      'A gym management system with Admin, Member and Trainer portals, eSSL biometric attendance, membership plans, UPI payment approvals and Excel reports.',
    highlights: [
      'Three portals: Admin, Member and Trainer',
      'Fingerprint check-in over the eSSL ADMS protocol; expired plans are denied entry',
      'Live occupancy, UPI payment approvals and Excel attendance reports',
    ],
    image: '/images/project_entrix.webp',
    imageNote: 'Illustration',
    tags: ['Python', 'Django', 'Bootstrap 5', 'Chart.js', 'SQLite'],
    repos: [{ label: 'Code', url: 'https://github.com/christon236/Entrix' }],
    caseStudy: {
      overview:
        'ENTRIX is a solo personal project: a full gym management system built with Django. It covers members, trainers, membership plans, payments and biometric attendance, with separate portals for admins, members and trainers.',
      problem:
        'Many small gyms still track members, fee renewals and attendance in registers or spreadsheets. Nobody can easily see who is inside, whose plan has expired, or which payments are still unchecked.',
      solution:
        'A Django app with three role-based portals. Members check in with a fingerprint on an eSSL/ZKTeco device that pushes each punch to Django in real time. Django checks the membership, then logs the entry or denies it, and the dashboards and live occupancy update.',
      role: 'Solo personal project: design, Django backend, templates and biometric device integration.',
      features: [
        'Admin, Member and Trainer portals, each with dashboard, profile, attendance, feedback and reports',
        'eSSL/ZKTeco biometric integration over the ADMS (iclock) push protocol; new devices are held until approved',
        'Multiple entry/exit visits per day, with access-denied logging for expired plans or unknown fingerprints',
        'Live occupancy against the gym’s maximum capacity',
        'Membership plans with day/week/month/year durations, joining fee, freeze days, daily access hours and runtime-editable access types',
        'UPI payments: members upload a screenshot and transaction ID, the admin approves, and a subscription is created',
        'Members get auto IDs, auto-calculated BMI, progress tracking and a hashed PIN login',
        'OTP email verification for registration and password reset',
        'Announcements, notifications, feedback, Chart.js dashboards and Excel (openpyxl) attendance reports',
      ],
      flow: [
        { label: 'Scan', detail: 'Member scans a fingerprint on the eSSL device' },
        { label: 'Push', detail: 'The device pushes the punch to Django over ADMS' },
        { label: 'Check', detail: 'Django checks that the member’s plan is still valid' },
        { label: 'Log', detail: 'Entry is logged as a visit, or denied with a reason' },
        { label: 'Update', detail: 'Dashboards, occupancy and reports update' },
      ],
      results: [
        'Attendance, plans and payments managed in one system',
        'Expired memberships blocked automatically at the door',
        'Admins see who is inside right now and which payments need review',
      ],
    },
  },
];

export const timelineData: TimelineMilestone[] = [
  {
    period: 'Jun 2026 – Aug 2026',
    title: 'Python Full Stack Developer Intern',
    company: 'Geosys IT Solutions Pvt Ltd',
    location: 'Trivandrum, India',
    bullets: [
      'Developed and maintained features for a live web application using Python, Django, React and MySQL.',
      'Built and integrated REST API endpoints connecting Django services to React components alongside senior developers.',
      'Debugged backend and frontend issues, improved performance and followed Git branching and code review workflows.',
    ],
  },
  {
    period: 'Nov 2025 – May 2026',
    title: 'Python Full Stack Developer Intern',
    company: 'Luminar Technolab',
    location: 'Trivandrum, India',
    bullets: [
      'Completed a six-month full stack programme covering Python, Django, REST APIs, JavaScript, React and MySQL.',
      'Built CRUD web applications using Django models, views, templates and ORM queries against relational databases.',
      'Implemented REST API endpoints tested with Postman and built responsive interfaces with HTML5, CSS3 and Bootstrap.',
    ],
  },
  {
    period: 'Aug 2022 – Oct 2025',
    title: 'Earlier Career (Non-IT)',
    company: 'Quality Inspector, Hyoseong Electric India (2023–25) · Machine Operator, Shree Abhirami Engineering Works (2022–23)',
    bullets: [
      'Three years of quality inspection and manufacturing work that built the habit of following procedures exactly, checking details and catching defects early. I now bring that same discipline to debugging and testing.',
    ],
  },
];

export const educationData: EducationItem = {
  period: 'April 2022',
  title: 'Diploma in Electrical and Electronics Engineering (74%)',
  institution: 'Government Polytechnic College',
  location: 'Nagercoil, India',
};

export const certifications: { name: string; issuer: string }[] = [
  { name: 'Python', issuer: 'HackerRank' },
  { name: 'REST API', issuer: 'HackerRank' },
  { name: 'SQL', issuer: 'HackerRank' },
  { name: 'Python, SQL & CSS', issuer: 'One Roadmap' },
];

export const personalDetails = [
  { label: 'Notice Period', value: 'Immediate joiner' },
  { label: 'Preferred Location', value: 'Open to relocation' },
  { label: 'Languages', value: 'English, Tamil, Malayalam' },
];

export const contactData: ContactInfo[] = [
  { type: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { type: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { type: 'whatsapp', label: 'WhatsApp', value: profile.phone, href: profile.whatsappHref },
  { type: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/john-christan', href: profile.linkedin },
  { type: 'github', label: 'GitHub', value: 'github.com/christon236', href: profile.github },
  { type: 'location', label: 'Location', value: `${profile.location} · Open to relocation` },
];
