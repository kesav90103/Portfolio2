export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'C', 'Kotlin', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['FastAPI', 'React 19', 'Tauri v2', 'REST APIs', 'WebSockets', 'Data Structures (C)'],
  },
  {
    title: 'Databases',
    items: ['MySQL', 'SQLite', 'SQLAlchemy', 'SQL'],
  },
  {
    title: 'Mobile & Design',
    items: ['Android Studio', 'Kotlin', 'Figma'],
  },
  {
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'PyInstaller', 'Vite', 'uv'],
  },
  {
    title: 'Concepts',
    items: ['Networking', 'Cybersecurity Fundamentals', 'Backend Systems'],
  },
];

export const focusAreas = [
  'Backend Systems',
  'Web Technologies',
  'Cybersecurity',
  'Android Development',
  'AI & Data',
  'Building & Tinkering',
];
