export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  kind: 'SECURITY' | 'FULL STACK' | 'DEVSECOPS' | 'TOOLS';
  description: string;
  tags: string[];
  security: string;
  problem: string;
  solution: string;
  features: string[];
  github: string;
  demo?: string;
  featured?: boolean;
}

export const stats = [
  { value: 12, suffix: '+', label: 'GitHub repositories' },
  { value: 8, suffix: '', label: 'Featured builds' },
  { value: 64, suffix: '+', label: 'Automated tests shipped' },
  { value: 200, suffix: '+', label: 'Event capacity engineered' },
];

export const skills = [
  {
    title: 'Cyber Security',
    items: ['Web App Security', 'Network Security', 'Secure Coding', 'OWASP Top 10', 'Threat Modeling', 'Vulnerability Assessment'],
  },
  {
    title: 'Security Tooling & Ops',
    items: ['Burp Suite', 'Wireshark', 'OWASP ZAP', 'Nmap', 'SonarQube', 'Kali Linux', 'Jenkins DevSecOps'],
  },
  {
    title: 'Full-Stack Engineering',
    items: ['TypeScript', 'React', 'Angular', 'Node.js', 'Express', 'Tailwind CSS', 'Framer Motion', 'Tauri'],
  },
  {
    title: 'Cloud, Data & Infrastructure',
    items: ['Vercel Serverless', 'Upstash Redis', 'Firebase / Firestore', 'MongoDB', 'Cloudflare Turnstile', 'Docker', 'Git & CI/CD'],
  },
];

export const projects: Project[] = [
  {
    id: 'ecocypher',
    number: '01',
    title: 'EcoCypher',
    category: 'Live Event CTF Platform',
    kind: 'SECURITY',
    featured: true,
    description:
      'A Shark Tank-themed sustainability Capture The Flag platform built for Deakin Research & Technology Club, engineered for ~50 teams and ~200 concurrent players.',
    tags: ['React', 'TypeScript', 'Vercel Serverless', 'Upstash Redis', 'Cloudflare Turnstile', 'Pyodide'],
    security: 'PBKDF2-SHA256 flags & passwords · HMAC single-session enforcement · IP & cooldown rate limiting',
    problem:
      'University CTF events need real-time state sync across hundreds of players without exposing flags, leaking unreleased challenges, or allowing account sharing.',
    solution:
      'Built a dual-backend architecture with compare-and-set Redis writes, server-side flag verification, Turnstile bot protection, single-session player tokens with admin takeover alerts, and a /live projector scoreboard.',
    features: [
      'In-browser Python 3 workspace powered by Pyodide',
      'Wave & single challenge releases with paid hints and attempt limits',
      'Golden Ticket per-team reward sets & Finals judge scoring',
      '64 passing Vitest unit and server engine tests',
    ],
    github: 'https://github.com/dhyeyrajpara05/ecocypher',
    demo: 'https://ecocypher.vercel.app',
  },
  {
    id: 'ctf-core',
    number: '02',
    title: 'CTF-CORE',
    category: 'Reusable CTF Engine',
    kind: 'SECURITY',
    featured: true,
    description:
      'A clean, theme-neutral extraction of the EcoCypher CTF engine—ready to reskin and deploy for any future university or club competition.',
    tags: ['TypeScript', 'React', 'Vite', 'Upstash Redis', 'Cloudflare Turnstile', 'Vitest'],
    security: 'Zero plaintext secrets · Per-team flag cooldowns · Multi-admin + single-player sessions',
    problem:
      'Rebuilding authentication, scoring, rate limiting, and admin tooling from scratch before every competition wastes engineering time.',
    solution:
      'Separated the core scoring, security, and serverless API engine from event-specific branding so future events only need UI/UX styling and challenges.',
    features: [
      'Static encrypted LocalBackend demo + RemoteBackend production mode',
      'Live solve feed, Top Participants admin view, and /live stage display',
      'Configurable challenge categories, waves, and CSV bulk team/challenge import',
    ],
    github: 'https://github.com/dhyeyrajpara05/CTF-CORE',
  },
  {
    id: 'cybershield-portal',
    number: '03',
    title: 'CyberShield Portal',
    category: 'Security Awareness',
    kind: 'SECURITY',
    description:
      'An interactive web portal educating organizations on Business Email Compromise (BEC) and Supply Chain Attacks—covering lifecycles, indicators, and prevention.',
    tags: ['Web Security', 'Interactive Modules', 'Threat Intelligence', 'Frontend'],
    security: 'BEC attack lifecycle · Supply chain risk indicators · Defensive playbooks',
    problem:
      'Static PDFs rarely help teams recognize modern social engineering or third-party supply chain compromises in real workflows.',
    solution:
      'Designed an interactive learning portal that breaks down attack stages, red-flag indicators, and actionable mitigation strategies.',
    features: [
      'Dedicated Business Email Compromise (BEC) threat module',
      'Supply Chain Attack lifecycle and indicator breakdowns',
      'Practical prevention checklists for teams',
    ],
    github: 'https://github.com/dhyeyrajpara05/cybershield-portal',
  },
  {
    id: 'sit753-pipeline',
    number: '04',
    title: 'SIT753 DevSecOps Pipeline',
    category: 'CI/CD & Security',
    kind: 'DEVSECOPS',
    description:
      'A 7-stage Jenkins Continuous Delivery & DevSecOps pipeline covering Build, Unit & Integration Tests, Code Analysis, Security Scan, Staging, and Production.',
    tags: ['Jenkins', 'DevSecOps', 'CI/CD', 'SAST', 'Security Scanning'],
    security: 'Automated code analysis · Security scan gates · Staged deployment promotion',
    problem:
      'Shipping code manually without automated quality and security gates lets vulnerabilities and regressions reach production.',
    solution:
      'Architected a 7-stage automated pipeline enforcing test, static analysis, and security scan stages before staging and production promotion.',
    features: [
      '7-stage Jenkins declarative delivery flow',
      'Code analysis and security scan gates',
      'Staging verification prior to production release',
    ],
    github: 'https://github.com/dhyeyrajpara05/SIT753-7.1C-Pipeline',
  },
  {
    id: 'opulx',
    number: '05',
    title: 'OPULx',
    category: 'E-Commerce & CI/CD',
    kind: 'FULL STACK',
    description:
      'An end-to-end luxury watch storefront and admin management platform, also used as the base application for a Jenkins CI/CD Distinction project at Deakin.',
    tags: ['Angular', 'TypeScript', 'Firebase', 'Express', 'Razorpay', 'Docker'],
    security: 'Authenticated admin area · Firestore access rules · Payment flow validation',
    problem:
      'Deliver a responsive luxury retail storefront with real payment integration, inventory management, and containerized CI/CD deployment.',
    solution:
      'Built an Angular + Firebase/Firestore storefront backed by Express and Razorpay, packaged with Docker for automated Jenkins delivery.',
    features: [
      'Curated watch collections & product browsing',
      'Authenticated admin inventory & order management',
      'Dockerized build for Jenkins CI/CD pipelines',
    ],
    github: 'https://github.com/dhyeyrajpara05/OPULx',
  },
  {
    id: 'preety-salon',
    number: '06',
    title: 'Preety Salon',
    category: 'Full-Stack Platform',
    kind: 'FULL STACK',
    description:
      'A comprehensive full-stack salon management system featuring a customer booking and e-commerce storefront alongside an administrative dashboard.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    security: 'Role-aware admin workflows · Authenticated booking & order APIs',
    problem:
      'Salons often juggle separate tools for appointment scheduling, retail product orders, and staff/service administration.',
    solution:
      'Unified client appointment booking, product commerce, and admin operations into a single MERN stack web application.',
    features: [
      'Client appointment booking & service catalog',
      'E-commerce product browsing and checkout flow',
      'Administrative dashboard for bookings and inventory',
    ],
    github: 'https://github.com/dhyeyrajpara05/preety-salon',
    demo: 'https://preety-salon.vercel.app',
  },
  {
    id: 'ddt',
    number: '07',
    title: 'Deakin Detonator Toolkit',
    category: 'Open Source Pentest GUI',
    kind: 'TOOLS',
    description:
      'Open-source contributions to a GUI penetration testing toolkit (Tauri, React, Mantine). Co-lead for the Design, Development & Integration stream at Hardhat Enterprises.',
    tags: ['React', 'TypeScript', 'Tauri', 'Mantine'],
    security: 'GUI wrappers for pentest tooling · Required-field input validation',
    problem:
      'Command-line security tools have steep learning curves and inconsistent parameter validation for students and junior analysts.',
    solution:
      'Contributed UI/UX improvements, validation fixes (such as MsfVenom required-fields checks), and stream coordination for the desktop toolkit.',
    features: [
      'Cross-platform desktop GUI built on Tauri + React',
      'Structured tool parameter validation and UX refinements',
      'Stream co-leadership across Design, Dev & Integration',
    ],
    github: 'https://github.com/dhyeyrajpara05/Deakin-Detonator-Toolkit',
  },
  {
    id: 'sit719',
    number: '08',
    title: 'Security & Privacy Analytics',
    category: 'Research & Notebooks',
    kind: 'TOOLS',
    description:
      'Jupyter Notebook labs and analytical workflows exploring security datasets, privacy-preserving analytics, and threat detection patterns.',
    tags: ['Python', 'Jupyter Notebook', 'Data Analytics', 'Security & Privacy'],
    security: 'Anomaly & threat pattern analysis · Privacy-aware data handling',
    problem:
      'Raw security telemetry requires structured statistical and machine-learning analysis to surface meaningful anomalies.',
    solution:
      'Developed reproducible Jupyter workflows for inspecting security metrics, classification models, and privacy trade-offs.',
    features: [
      'Exploratory security telemetry analysis',
      'Predictive modeling experiments in Python',
      'Privacy and risk evaluation notebooks',
    ],
    github: 'https://github.com/dhyeyrajpara05/SIT719-Analytics-for-Security-and-Privacy',
  },
];

export const socialLinks = {
  github: 'https://github.com/dhyeyrajpara05',
  linkedin: 'https://www.linkedin.com/',
  tryhackme: 'https://tryhackme.com/',
  email: 'mailto:rajpara2005@gmail.com',
};
