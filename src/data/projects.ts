export type ProjectCategory = 'Backend' | 'Networking' | 'AI';

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  status: 'Completed' | 'In Progress';
  category: ProjectCategory;
  featured?: boolean;
  year: string;
  stack: string[];
  summary: string;
  highlights: string[];
  images?: { src: string; caption: string }[];
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: 'slms',
    title: 'Smart Lab Management System',
    subtitle: 'Real-time lab orchestration & hardware telemetry',
    status: 'Completed',
    category: 'Backend',
    featured: true,
    year: '2025',
    stack: [
      'Python',
      'FastAPI',
      'Tauri v2',
      'Rust',
      'React 19',
      'Vite',
      'WebSockets',
      'SQLite',
      'JWT',
      'PyInstaller',
      'Inno Setup',
    ],
    summary:
      'An enterprise-grade laboratory orchestration and real-time hardware telemetry platform built for academic and institutional computer labs. It runs as a Windows Service, streams live telemetry from 1–100+ workstations, and delivers a native desktop dashboard — all over the local network with zero cloud dependency. Beyond monitoring, it adds global remote control, software-inventory auditing, issue ticketing, and administrative audit trails.',
    highlights: [
      'FastAPI Windows Service (port 18080) with SQLite WAL and auto-restart within 5s via SCM recovery.',
      'Tauri v2 native desktop dashboard (~25–40 MB RAM) with system tray integration and a real-time lab matrix grid.',
      'Python client agent with DPAPI machine cryptography and a durable SQLite outbox for zero data loss on network drops.',
      'JWT-secured REST API plus WebSocket streams for CPU, RAM, disk, GPU, process and software inventory every 5 seconds.',
      'Silent mass-deployment installer — push to 50+ PCs with a single command using the /VERYSILENT flag.',
      'Student Notifier for broadcast announcements and exam countdown timers on student desktops.',
      'Global Remote Control for batch actions — announce, lock, restart, and shut down workstations with safety confirmation.',
      'Software-inventory auditing from 32/64-bit registry keys, digital issue ticketing, and an immutable administrative audit trail.',
      'Full test suite with pytest for the backend and client agent, and Vitest for React 19 components.',
    ],
    repo: 'https://github.com/kesav90103/SLMS',
    images: [
      { src: '/images/slms/slms-01.png', caption: 'Inno Setup installation wizard' },
      {
        src: '/images/slms/slms-02.png',
        caption: 'Workstation enrollment with auto port 18080',
      },
      { src: '/images/slms/slms-03.png', caption: 'Windows Service (SCM) status verification' },
      { src: '/images/slms/slms-04.png', caption: 'Central lab dashboard & telemetry gauges' },
      { src: '/images/slms/slms-05.png', caption: 'Live workstation matrix grid' },
      { src: '/images/slms/slms-06.png', caption: 'Global Remote Control command center' },
      { src: '/images/slms/slms-07.png', caption: 'Workstation inspection — processes & specs' },
      { src: '/images/slms/slms-08.png', caption: 'Software inventory & installed-app audit' },
      { src: '/images/slms/slms-09.png', caption: 'Issue ticketing & problem triage' },
      { src: '/images/slms/slms-10.png', caption: 'System tray & native Windows notification' },
    ],
  },
  {
    id: 'port-detection',
    title: 'Python Port Detection Tool',
    subtitle: 'Network reconnaissance with AI summaries',
    status: 'Completed',
    category: 'Networking',
    year: '2025',
    stack: ['Python', 'Sockets', 'Networking', 'Groq API'],
    summary:
      'A network reconnaissance tool built in Python that scans target hosts for open ports, retrieves service banners, and aggregates network information. Includes Groq API integration for intelligent interpretation of the results.',
    highlights: [
      'Scans websites and IP addresses for open ports and running services.',
      'Retrieves and displays network-level metadata and service banners.',
      'Groq API integration for AI-powered result interpretation and summarization.',
    ],
    repo: 'https://github.com/kesav90103',
  },
  {
    id: 'numberpulse',
    title: 'NumberPulse AI',
    subtitle: 'Statistical pattern analysis & probability modeling',
    status: 'In Progress',
    category: 'AI',
    year: '2025',
    stack: ['Python', 'Statistics', 'Probability Models', 'Data Analysis'],
    summary:
      'A personal exploration project investigating statistical pattern analysis and probability modeling on numerical datasets, with the goal of understanding how models detect and reason about patterns in structured numeric sequences.',
    highlights: [
      'Exploration of numerical pattern detection algorithms.',
      'Probability model experimentation and analysis.',
      'Personal research project — actively learning and iterating.',
    ],
    repo: 'https://github.com/kesav90103',
  },
];

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Backend',
  'Networking',
  'AI',
];
