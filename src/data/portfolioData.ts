/**
 * Mohammad Aamir — Personal Portfolio Data
 * Keep all animation and component logic unchanged.
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Mohammad Aamir',
  pageTitle: 'Mohammad Aamir – Java Full Stack Developer',
  role: 'Java Full Stack Developer',
  email: 'khanaamir129845@gmail.com',
  available: true,
};

/* ───────────── 2. HERO ───────────── */
export const HERO = {
  eyebrow: 'JAVA FULL STACK DEVELOPER • SPRING BOOT',
  headline: 'MOHAMMAD AAMIR',
  roles: ['JAVA FULL STACK DEVELOPER', 'SPRING BOOT DEVELOPER'] as [string, string],
  tagline:
    'Building complete web applications by connecting Java-based backend services, databases and responsive user interfaces.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'GET IN TOUCH',
  image: '/assets/hero-red-bg.webp',
  imageAlt: 'Portrait of Mohammad Aamir against a red background',
  imagePosition: '69% 20%',
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'BUILDING FULL STACK APPLICATIONS WITH JAVA',
  redWords: ['FULL STACK', 'JAVA'],
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'B.SC. IT STUDENT · JAVA FULL STACK DEVELOPMENT',
  portrait: '/media/profile.webp',
  portraitAlt: 'Portrait of Mohammad Aamir',
  portraitCaption: 'JAVA FULL STACK DEVELOPER',

  paragraphs: [
    'I am a B.Sc. Information Technology student focused on Java Full Stack Development and building complete web applications by connecting backend services, databases and frontend interfaces.',

    'I work with Java, JDBC, Hibernate, Spring Boot, Spring Security, JWT, MySQL and REST APIs. I enjoy building applications with clean architecture, database integration, authentication, input validation and reliable exception handling. I am also exploring Microservices architecture to strengthen my backend development skills.',
  ],

  technologies: [
    'Java',
    'Hibernate',
    'Spring Boot',
    'Spring Security',
    'JWT',
    'Microservices',
    'MySQL',
  ],

  focus: [
    'Java Full Stack Development',
    'Backend & API Development',
    'Frontend–Backend Integration',
    'Database Integration',
    'Authentication & Authorization',
  ],
};

/* ───────────── 5. SOCIAL LINKS ───────────── */
export const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Aamirkhan-04',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohammad-aamir-550a0b332/',
  },
] as const;

/* ───────────── 6. TECHNICAL SKILLS ───────────── */
export const SKILL_CARDS: {
  name: string;
  category: string;
  level: string;
}[] = [
    {
      name: 'Java Development',
      category:
        'Core Java · OOP · Collections · Exception Handling · Java 8',
      level: 'Core Skills',
    },
    {
      name: 'Backend Development',
      category:
        'Spring Framework · Spring Boot · Spring MVC · Spring Data JPA · Hibernate · REST APIs',
      level: 'Hands-on',
    },
    {
      name: 'Security & Authentication',
      category:
        'Spring Security · JWT · Authentication · Authorization',
      level: 'Hands-on',
    },
    {
      name: 'Database & Persistence',
      category:
        'MySQL · JDBC · Hibernate · JPA · Relational Database Design',
      level: 'Hands-on',
    },
    {
      name: 'Frontend Development',
      category:
        'HTML · CSS · JavaScript · Tailwind CSS',
      level: 'Fundamentals',
    },
    {
      name: 'Development Tools',
      category:
        'Git · GitHub · Maven · VS Code · STS · Eclipse · Postman',
      level: 'Tools & Workflow',
    },
  ];

/* ───────────── 6b. TECH STACK ───────────── */
export const TECH_STACK: string[] = [
  'Java',
  'JDBC',
  'MySQL',
  'Hibernate',
  'Spring Boot',
  'Spring Data JPA',
  'Spring Security',
  'JWT',
  'Microservices',
  'JavaScript',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'Git',
  'GitHub',
  'Maven',
  'Postman',
];

/* ───────────── 7. PROJECTS ───────────── */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'college-voice-assistant',
    kind: 'software',
    title: 'College Voice Assistant Chatbot',
    subtitle: 'AI-powered voice and text-based college assistant',
    category: 'AI / FULL STACK',

    poster: '/assets/thumbnails/project-1-1.webp',

    description:
      'An AI-powered college assistant that supports voice and text interaction. It uses Java, Spring Boot and Spring AI with Groq API for intelligent responses and Deepgram API for speech processing.',

    tags: [
      'Java',
      'Spring Boot',
      'Spring AI',
      'Groq API',
      'Deepgram API',
      'React',
      'JavaScript',
      'HTML',
      'CSS',
    ],

    repoUrl:
      'https://github.com/Aamirkhan-04/College-Assistant-Voice-Chatbot',
  },

  {
    id: 'student-management-system',
    kind: 'software',
    title: 'Student Management System',
    subtitle: 'Secure student and academic management REST API',
    category: 'JAVA / SPRING BOOT',

    poster: '/assets/thumbnails/project-2-1.webp',

    description:
      'A backend REST API built with Java and Spring Boot to manage students, teachers, courses, enrollments, attendance and academic marks. Implements Spring Security, JWT-based authentication and role-based access control for ADMIN, TEACHER and STUDENT. Uses Spring Data JPA, Hibernate and MySQL for database management.',

    tags: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'Spring Security',
      'JWT',
      'MySQL',
      'REST API',
      'Maven',
    ],

    repoUrl:
      'https://github.com/Aamirkhan-04/student_management_system',
  },

  {
    id: 'note-taker-application',
    kind: 'software',
    title: 'Note Taker Application',
    subtitle: 'MVC-based note management web application',
    category: 'JAVA WEB',

    poster: '/assets/thumbnails/project-3-1.webp',

    description:
      'A note management web application that allows users to create, view, update and delete notes using Servlet, JSP, Hibernate and MySQL. It follows MVC architecture for clean separation of concerns.',

    tags: [
      'Java',
      'Servlet',
      'JSP',
      'Hibernate',
      'MySQL',
      'MVC',
    ],

    repoUrl:
      'https://github.com/Aamirkhan-04/Note-Taker',
  },

  {
    id: 'customer-support-crm',
    kind: 'software',
    title: 'Customer Support CRM',
    subtitle: 'Customer support and ticket management system',
    category: 'JAVA / SPRING BOOT',

    poster: '/assets/thumbnails/project-4-1.webp',

    description:
      'A full-stack customer support CRM for managing support tickets, customers and support notes. The backend uses Java, Spring Boot, Spring Security, JWT, Spring Data JPA, Hibernate and MySQL, with a React frontend for authentication, ticket management, status updates, search and filtering.',

    tags: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'REST API',
      'React',
    ],

    repoUrl:
      'https://github.com/Aamirkhan-04/customer-support-crm',
  },
];

/* ───────────── 8. AREAS OF FOCUS ─────────────
   No fake pricing. The right-side values are focus-area numbers.
*/
export const SERVICES_PRICING = [
  {
    id: 'focus-1',
    title: 'Java Full Stack Development',
    priceLabel: 'FOCUS AREA',
    price: '01',
    featured: true,
  },
  {
    id: 'focus-2',
    title: 'Backend & REST API Development',
    priceLabel: 'FOCUS AREA',
    price: '02',
    featured: false,
  },
  {
    id: 'focus-3',
    title: 'Frontend–Backend Integration',
    priceLabel: 'FOCUS AREA',
    price: '03',
    featured: false,
  },
  {
    id: 'focus-4',
    title: 'Authentication & Authorization',
    priceLabel: 'FOCUS AREA',
    price: '04',
    featured: false,
  },
  {
    id: 'focus-5',
    title: 'Database Design & Integration',
    priceLabel: 'FOCUS AREA',
    price: '05',
    featured: false,
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS ───────────── */
export const CLIENT_STATS = [
  {
    id: 'stat-1',
    value: 4,
    suffix: '',
    label: 'Featured Projects',
  },
  {
    id: 'stat-2',
    value: 6,
    suffix: '',
    label: 'Skill Groups',
  },
  {
    id: 'stat-3',
    value: 1,
    suffix: '',
    label: 'Degree Program',
  },
] as const;