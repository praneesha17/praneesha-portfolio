export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features?: string[];
  techStack: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  statusLabel?: string;
  category: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlight?: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  iconName: 'Code2' | 'Globe' | 'Database' | 'Smartphone' | 'Layers' | 'Wrench' | 'Cpu';
  accent: 'blush' | 'lavender' | 'beige';
  skills: string[];
}

export interface CertificationItem {
  title: string;
  shortCode: string;
  issuer: string;
  date?: string;
  status: 'earned' | 'goal';
  statusText: string;
  verificationUrl?: string;
  note: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  description: string;
}

export interface CodingProfileItem {
  platform: string;
  handle: string;
  url: string;
  tagline: string;
}

export interface ScrapbookNote {
  title: string;
  text: string;
  tag: string;
  rotationClass: string;
  tone: 'ivory' | 'blush' | 'lavender' | 'beige';
}

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const SITE_CONFIG = {
  fullName: 'Voleti Praneesha',
  firstName: 'Praneesha',
  monogram: 'VP',
  greeting: "Hi, I'm Praneesha 👋",
  headline: 'Building meaningful digital experiences, one line of code at a time.',
  supportingRole:
    'Packaged App Development Associate @ Accenture | Computer Science Graduate | ServiceNow CSA',
  availabilityStatus: 'Packaged App Development Associate at Accenture · ServiceNow',
  email: 'praneeshavoleti@gmail.com',
  phone: '+91-7013459611',
  location: 'Andhra Pradesh, India',
  profilePhotoPath: assetUrl('images/profile.jpg'),
  resumePath: assetUrl('Voleti_Praneesha_Resume.pdf'),
  resumeFileName: 'Voleti_Praneesha_Resume.pdf',
  socials: {
    github: 'https://github.com/praneesha17',
    linkedin: 'https://www.linkedin.com/in/praneesha-voleti',
  },
};

export const ABOUT_DATA = {
  paragraphs: [
    "I'm a Computer Science graduate (2026, CGPA: 9.39) currently working at Accenture as a Packaged App Development Associate in the ServiceNow and enterprise application development domain. I enjoy building practical, user-friendly software solutions and turning ideas into reliable applications.",
    'With hands-on experience in Python, Django, PostgreSQL, Flutter, PHP/MySQL, and ServiceNow—alongside holding the ServiceNow Certified System Administrator (CSA) certification—I am continuously developing my expertise in enterprise workflows, platform capabilities, and scalable application development.',
  ],
  traits: [
    {
      label: 'Continuous learner',
      detail: 'Always curious about emerging frameworks, enterprise platforms, and clean architecture.',
    },
    {
      label: 'Problem solver',
      detail: 'Grounded in Data Structures, Algorithms, OOP, and DBMS to tackle complex workflows cleanly.',
    },
    {
      label: 'Creative thinker',
      detail: 'Bridging accessible UI design with dependable backend engineering.',
    },
    {
      label: 'Team collaborator',
      detail: 'Communicating clearly, competing in hackathons, and building reliable software with peers.',
    },
  ],
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'Bachelor of Technology – Computer Science and Engineering',
    institution: 'Srinivasa Ramanujan Institute of Technology, Anantapur',
    period: '2022 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: '9.39 / 10',
    highlight: 'Undergraduate Engineering',
  },
  {
    degree: 'Intermediate (MPC) – BIEAP',
    institution: 'Narayana Junior College, Anantapur',
    period: '2020 – 2022',
    scoreLabel: 'GPA',
    scoreValue: '9.66 / 10',
    highlight: 'Pre-University Studies',
  },
  {
    degree: 'Secondary School Certificate – APSSC',
    institution: 'Prasad Talent High School, Anantapur',
    period: '2019 – 2020',
    scoreLabel: 'GPA',
    scoreValue: '10.0 / 10',
    highlight: 'Secondary School Certificate',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    subtitle: 'Core languages & problem solving',
    iconName: 'Code2',
    accent: 'blush',
    skills: ['Python', 'Java (Core)', 'JavaScript', 'PHP'],
  },
  {
    title: 'Web Development',
    subtitle: 'Full-stack & responsive interfaces',
    iconName: 'Globe',
    accent: 'lavender',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Django'],
  },
  {
    title: 'Mobile Development',
    subtitle: 'Cross-platform mobile & cloud sync',
    iconName: 'Smartphone',
    accent: 'blush',
    skills: ['Flutter', 'Dart', 'Firebase', 'Firestore'],
  },
  {
    title: 'Database Management',
    subtitle: 'Relational & real-time data modeling',
    iconName: 'Database',
    accent: 'beige',
    skills: ['SQL', 'PostgreSQL', 'MySQL', 'Firebase Realtime Database'],
  },
  {
    title: 'Platform & Enterprise',
    subtitle: 'Enterprise workflows & administration',
    iconName: 'Layers',
    accent: 'lavender',
    skills: ['ServiceNow', 'ServiceNow CSA (Certified)', 'ServiceNow CAD (Learning)'],
  },
  {
    title: 'Tools & Core Concepts',
    subtitle: 'Engineering foundations & tooling',
    iconName: 'Cpu',
    accent: 'beige',
    skills: ['Git', 'GitHub', 'VS Code', 'Data Structures', 'Algorithms', 'OOP', 'DBMS'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'leaveease',
    title: 'LeaveEase – Smart Leave Management Portal',
    subtitle: 'Role-Based Access & Multi-Step Approval Portal',
    category: 'Web Application',
    description:
      'A Django-based web application designed to simplify and digitize leave management for students, faculty, and administrators with role-based dashboards, real-time leave tracking, conflict detection, and automated balance management.',
    features: [
      'Role-based access control for students, faculty, and admins with multi-step approval workflows',
      'Automated leave conflict detection against a holiday calendar using Django backend logic',
      'Document upload functionality and real-time email notifications across roles',
      'Responsive admin dashboard to manage, filter, and audit leave records and balances',
    ],
    techStack: ['Django', 'Python', 'PostgreSQL', 'HTML5', 'CSS3'],
    image: assetUrl('images/leaveease.jpg'),
    imageAlt: 'Minimal editorial visualization of LeaveEase approval portal and scheduling cards',
    githubUrl: 'https://github.com/praneesha17/LeaveEase',
  },
  {
    id: 'bloombuddy',
    title: 'Adaptive Technology for Autism Support',
    subtitle: 'Cross-Platform Mobile App (iOS & Android)',
    category: 'Mobile & Assistive Tech',
    description:
      'An AI-assisted cross-platform Flutter application supporting children with Autism Spectrum Disorder (ASD) through interactive therapeutic games, emotion and attention cues, visual learning modules, and caregiver dashboards.',
    features: [
      'Interactive therapeutic games and visual learning modules for children with ASD',
      'Role-based dashboards for parents and therapists with real-time progress tracking via Firestore',
      'Real-time alerts and push notifications for child activity milestones and session progress',
      'Accessible UI components aligned with ASD-friendly interaction guidelines',
    ],
    techStack: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Python'],
    image: assetUrl('images/bloombuddy.jpg'),
    imageAlt: 'Soft botanical and mobile interface illustration for Adaptive Technology for Autism Support',
    githubUrl: 'https://github.com/224G1A0573/CSE-2022-26-BATCH-B6',
  },
  {
    id: 'medvisit',
    title: 'MedVisit Scheduler – Doctor Appointment Booking System',
    subtitle: 'Role-Based Online Medical Scheduling Platform',
    category: 'Healthcare Web App',
    description:
      'A secure online doctor appointment booking system built with PHP, HTML, CSS, and MySQL, facilitating appointment requests, doctor schedule organization, and medical record coordination across Administrator, Doctor, and Patient roles.',
    features: [
      'Three distinct role portals: Administrator, Doctor, and Patient',
      'Patients can register, browse doctors by specialty, and request appointments online',
      'Doctors can view and manage their scheduled appointments and patient lists',
      'Administrators manage doctors, schedules, and patient records with security hardening',
    ],
    techStack: ['PHP', 'MySQL', 'HTML', 'CSS'],
    image: assetUrl('images/medvisit.jpg'),
    imageAlt: 'Serene healthcare appointment scheduling editorial preview',
    githubUrl: 'https://github.com/praneesha17/med_visit_schedular',
  },
  {
    id: 'servicenow-expenses',
    title: 'Calculating Family Expenses Using ServiceNow',
    subtitle: 'ServiceNow Low-Code Enterprise Workflow Application',
    category: 'ServiceNow Application',
    description:
      'A ServiceNow-based expense management system that helps families track daily and household spending in real time, replacing manual bookkeeping with ServiceNow tables, business rules, automatic numbering, budget alerts, and categorized reports.',
    features: [
      'Centralized expense logging through ServiceNow forms for each family member',
      'Automatic numbering and linking to family-level expense records for consistency',
      'Budget tracking with automated alerts when spending exceeds configured limits',
      'Categorized spending reports built on ServiceNow reporting capabilities',
    ],
    techStack: ['ServiceNow', 'Tables & Forms', 'Business Rules', 'Notifications & Reports'],
    image: assetUrl('images/servicenow-expenses.jpg'),
    imageAlt: 'Modular enterprise workflow and expense tracking illustration for ServiceNow',
    githubUrl: 'https://github.com/praneesha17/Calculating-Family-Expenses-using-Service-Now',
  },
];

export const PROFESSIONAL_JOURNEY = {
  company: 'Accenture',
  designation: 'Packaged App Development Associate',
  duration: 'July 2026 – Present',
  employmentStart: 'July 2026',
  employmentStatus: 'Present',
  domain: 'ServiceNow / Enterprise Application Development',
  description:
    'Currently working at Accenture as a Packaged App Development Associate, focusing on enterprise application development and building my expertise in ServiceNow. Continuously developing technical knowledge and exploring enterprise workflows, platform capabilities, and application development.',
  highlights: [
    {
      label: 'Designation',
      value: 'Packaged App Development Associate',
    },
    {
      label: 'Duration',
      value: 'July 2026 – Present',
    },
    {
      label: 'Domain',
      value: 'ServiceNow / Enterprise Application Development',
    },
    {
      label: 'Focus Areas',
      value: 'Enterprise workflows, platform capabilities, and application development',
    },
  ],
};

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: 'ServiceNow Certified System Administrator (CSA)',
    shortCode: 'CSA',
    issuer: 'ServiceNow',
    date: 'June 2025',
    status: 'earned',
    statusText: 'Certified · June 2025',
    note: 'Verified ServiceNow platform administration, user management, data modeling, and service catalog configuration.',
  },
  {
    title: 'Certified Smart Coder (Bronze)',
    shortCode: 'Smart Coder',
    issuer: 'Smart Interviews',
    date: '2025',
    status: 'earned',
    statusText: 'Certified · 2025',
    note: 'Recognized for proficiency in data structures, algorithms, and competitive problem-solving.',
  },
  {
    title: 'ServiceNow Certified Application Developer (CAD)',
    shortCode: 'CAD',
    issuer: 'ServiceNow',
    status: 'goal',
    statusText: 'Certification Goal / Learning Track',
    note: 'Scoped application design, client/server scripting, workflow automation, and security controls.',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    title: 'Hackathon 2K24 – AAVISHKAR National Level Technical Symposium',
    event: 'National Level Hackathon',
    description:
      'Developed and presented an innovative technical solution within a time-constrained environment, competing against teams from multiple institutions.',
  },
  {
    title: 'Bug Busters & Technical Quiz – PIXEL 2K24',
    event: 'JNTUA College of Engineering',
    description:
      'Competed in debugging and technical problem-solving challenges, demonstrating analytical skills under pressure.',
  },
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    platform: 'LeetCode',
    handle: '@pranee17',
    url: 'https://leetcode.com/u/pranee17/',
    tagline: 'Data structures, algorithms & daily problem solving',
  },
  {
    platform: 'CodeChef',
    handle: '@praneeshav',
    url: 'https://www.codechef.com/users/praneeshav',
    tagline: 'Competitive programming & algorithmic contests',
  },
  {
    platform: 'Codeforces',
    handle: '@praneesha',
    url: 'https://codeforces.com/profile/praneesha',
    tagline: 'Timed coding challenges & logical reasoning',
  },
];

export const BEYOND_CODING_NOTES: ScrapbookNote[] = [
  {
    title: 'Curiosity First',
    text: 'I enjoy learning new technologies.',
    tag: '01 · Exploration',
    rotationClass: '-rotate-1',
    tone: 'ivory',
  },
  {
    title: 'Joy in Logic',
    text: 'I love solving coding challenges.',
    tag: '02 · Problem Solving',
    rotationClass: 'rotate-1',
    tone: 'blush',
  },
  {
    title: 'Design Sensitivity',
    text: "I'm interested in creative digital experiences.",
    tag: '03 · Craft',
    rotationClass: '-rotate-[0.75deg]',
    tone: 'lavender',
  },
  {
    title: 'Evolving Mindset',
    text: 'I believe in continuous growth and self-improvement.',
    tag: '04 · Growth',
    rotationClass: 'rotate-[1.25deg]',
    tone: 'beige',
  },
];
