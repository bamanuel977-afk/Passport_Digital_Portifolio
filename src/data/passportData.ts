export type PassportPageId =
  | 'identity'
  | 'about'
  | 'skills'
  | 'projects'
  | 'journey'
  | 'contact';

export interface PassportPageMeta {
  id: PassportPageId;
  navLabel: string;
  pageNumber: string;
  chapterTitle: string;
  shortTitle: string;
}

export const PASSPORT_PAGES: PassportPageMeta[] = [
  {
    id: 'identity',
    navLabel: 'Home',
    pageNumber: '01',
    chapterTitle: 'Identity',
    shortTitle: 'Identity',
  },
  {
    id: 'about',
    navLabel: 'About',
    pageNumber: '02',
    chapterTitle: 'About Me',
    shortTitle: 'About Me',
  },
  {
    id: 'skills',
    navLabel: 'Skills',
    pageNumber: '03',
    chapterTitle: 'Technical Skills',
    shortTitle: 'Skills',
  },
  {
    id: 'projects',
    navLabel: 'Projects',
    pageNumber: '04',
    chapterTitle: 'Projects & GitHub',
    shortTitle: 'Projects',
  },
  {
    id: 'journey',
    navLabel: 'Journey',
    pageNumber: '05',
    chapterTitle: 'My Journey',
    shortTitle: 'Journey',
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    pageNumber: '06',
    chapterTitle: 'Contact',
    shortTitle: 'Contact',
  },
];

export const IDENTITY_DATA = {
  fullName: 'Amanuel Bereket',
  developerIdentity: 'Big-Aman',
  direction: 'AI & Software Developer',
  location: 'Ethiopia',
  education: 'Software Engineering student at Wolkite University',
  currentFocus: 'Learning toward AI Engineering',
  githubUsername: 'bamanuel977-afk',
  githubUrl: 'https://github.com/bamanuel977-afk',
  statement: 'Curious mind. Builder at heart. Growing through code.',
  portraitPath: '/amanuel-portrait.jpg',
};

export const ABOUT_PARAGRAPHS: string[] = [
  "Hello, I'm Amanuel Bereket, a Software Engineering student from Ethiopia with a growing interest in Artificial Intelligence and software development.",
  "I'm currently learning how intelligent systems work and exploring the technologies behind modern software applications.",
  'I enjoy working with Python, backend development, databases, AI integration, and application development. I like turning ideas into practical projects, experimenting with new technologies, solving problems, and learning how things work.',
  'My goal is to become a skilled AI Engineer and build useful technology that can solve real-world problems.',
  "I'm still learning, building, experimenting, and improving every day.",
];

export type SkillLevel =
  | 'Learning'
  | 'Practicing'
  | 'Project experience'
  | 'Familiar with';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    summary: 'Core languages used for coursework, experiments, and software projects.',
    skills: [
      { name: 'Python', level: 'Practicing' },
      { name: 'C#', level: 'Practicing' },
      { name: 'Kotlin', level: 'Learning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'Building structured web APIs and server-side services.',
    skills: [{ name: 'FastAPI', level: 'Practicing' }],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Relational modeling, querying, and structured data persistence.',
    skills: [
      { name: 'PostgreSQL', level: 'Practicing' },
      { name: 'MySQL', level: 'Familiar with' },
      { name: 'SQLite', level: 'Project experience' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & AI Integration',
    summary: 'Exploring how models connect to real software workflows.',
    skills: [
      { name: 'AI development exploration', level: 'Learning' },
      { name: 'Groq API', level: 'Project experience' },
      { name: 'Ollama', level: 'Practicing' },
      { name: 'AI integration', level: 'Learning' },
    ],
  },
  {
    id: 'apps',
    title: 'Application Development',
    summary: 'Exploring desktop and mobile interfaces across platforms.',
    skills: [
      { name: 'Android', level: 'Learning' },
      { name: 'Jetpack Compose', level: 'Learning' },
      { name: '.NET', level: 'Practicing' },
      { name: 'WinUI', level: 'Learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Daily version control and development environments.',
    skills: [
      { name: 'Git', level: 'Practicing' },
      { name: 'GitHub', level: 'Practicing' },
      { name: 'Visual Studio', level: 'Familiar with' },
      { name: 'VS Code', level: 'Familiar with' },
      { name: 'Android Studio', level: 'Familiar with' },
    ],
  },
];

export type ProjectStatus =
  | 'Concept'
  | 'In Development'
  | 'Experimental'
  | 'Project in Progress';

export interface ProjectEntry {
  id: string;
  code: string;
  name: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  focusAreas: string[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'qelvi',
    code: '01',
    name: 'QELVI / Campus Connect',
    category: 'Social & Campus Community',
    status: 'Concept',
    summary:
      'A social and campus community application concept with profiles, posts, media sharing, communities, and other social features.',
    focusAreas: ['Campus communities', 'Profiles & posts', 'Media sharing'],
  },
  {
    id: 'nexora',
    code: '02',
    name: 'NEXORA',
    category: 'Desktop Productivity',
    status: 'In Development',
    summary:
      'A Windows-first productivity desktop application project focused on organizing work and improving productivity.',
    focusAreas: ['Windows-first UX', 'Work organization', 'Desktop architecture'],
  },
  {
    id: 'jarvis',
    code: '03',
    name: 'JARVIS',
    category: 'AI Assistant Exploration',
    status: 'Experimental',
    summary:
      'An experimental AI assistant project exploring Python, AI integration, voice interaction, and intelligent assistant functionality.',
    focusAreas: ['Python', 'AI integration', 'Voice interaction'],
  },
  {
    id: 'calcverse',
    code: '04',
    name: 'CALCVERSE',
    category: 'Android Application',
    status: 'Concept',
    summary:
      'An Android calculator application concept using Kotlin and Jetpack Compose.',
    focusAreas: ['Kotlin', 'Jetpack Compose', 'Android UI'],
  },
  {
    id: 'parttrace',
    code: '05',
    name: 'PARTTRACE',
    category: 'Applied AI & Identification',
    status: 'Concept',
    summary:
      'A concept for identifying spare parts using camera images, dimensions, serial numbers, and machine information.',
    focusAreas: ['Visual lookup', 'Dimensions & serials', 'Machine metadata'],
  },
  {
    id: 'ethiopian-exam-bot',
    code: '06',
    name: 'Ethiopian Entrance Exam Telegram Bot',
    category: 'Educational Automation',
    status: 'Project in Progress',
    summary:
      'An educational automation project designed to provide examination practice questions, interactive voting, and explanations.',
    focusAreas: ['Practice questions', 'Interactive voting', 'Explanations'],
  },
];

export interface JourneyStep {
  step: string;
  title: string;
  detail: string;
  stage: 'Foundation' | 'Building' | 'Current Direction';
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: '01',
    title: 'Software Engineering Education',
    detail:
      'Studying Software Engineering at Wolkite University in Ethiopia, building core foundations in programming, problem solving, and systems thinking.',
    stage: 'Foundation',
  },
  {
    step: '02',
    title: 'Learning Python',
    detail:
      'Developing fluency in Python for scripting, backend logic, automation, and AI experimentation.',
    stage: 'Foundation',
  },
  {
    step: '03',
    title: 'Exploring Backend Development with FastAPI',
    detail:
      'Learning how modern APIs, request handling, and clean backend architectures power real applications.',
    stage: 'Building',
  },
  {
    step: '04',
    title: 'Learning Relational Databases & PostgreSQL',
    detail:
      'Practicing schema design and structured data storage across PostgreSQL, MySQL, and SQLite.',
    stage: 'Building',
  },
  {
    step: '05',
    title: 'Exploring AI Integration & Intelligent Applications',
    detail:
      'Experimenting with Ollama, Groq API, and practical AI integration patterns to understand how intelligent systems work.',
    stage: 'Building',
  },
  {
    step: '06',
    title: 'Building Practical Software Projects',
    detail:
      'Turning ideas into hands-on concepts and projects spanning desktop tools, Android apps, bots, and AI assistants.',
    stage: 'Building',
  },
  {
    step: '07',
    title: 'Working Toward Becoming an AI Engineer',
    detail:
      'Continuing to learn, build, experiment, and improve every day with the goal of creating useful real-world AI software.',
    stage: 'Current Direction',
  },
];

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string | null;
  htmlUrl: string;
  location: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  htmlUrl: string;
  updatedAt: string;
  topics: string[];
  fork: boolean;
}

export interface GitHubApiResponse {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  cached?: boolean;
  stale?: boolean;
  fetchedAt?: string;
}
