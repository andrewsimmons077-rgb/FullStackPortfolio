// All placeholder content lives here — edit this file to make the site yours.

export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  /** Optional screenshot path under /public, e.g. 'images/project-1.png' */
  image?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Your Name',
  role: 'Full-Stack Developer',
  tagline: 'I build fast, accessible web apps from the database to the pixel.',
  location: 'City, Country',
  email: 'you@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  resumeUrl: '/resume.pdf',
  about: [
    'Placeholder bio: a couple of sentences about who you are, what you enjoy building, and the kinds of problems you like to solve.',
    'Second paragraph placeholder: your background, what you are learning right now, and what you are looking for next.',
  ],
  stats: [
    { value: '3+', label: 'Years coding' },
    { value: '12', label: 'Projects shipped' },
    { value: '5', label: 'Happy clients' },
  ],
};

export const SKILLS: SkillGroup[] = [
  { category: 'Frontend', skills: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'SCSS', 'Tailwind'] },
  { category: 'Backend', skills: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB'] },
  { category: 'Tools & DevOps', skills: ['Git', 'GitHub Actions', 'Docker', 'Vercel', 'Jest'] },
];

export const PROJECTS: Project[] = [
  {
    title: 'Project One',
    description: 'Short placeholder description of what this project does and the problem it solves.',
    tags: ['Angular', 'TypeScript', 'Firebase'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-username/project-one',
  },
  {
    title: 'Project Two',
    description: 'Short placeholder description of what this project does and the problem it solves.',
    tags: ['Node.js', 'Express', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-username/project-two',
  },
  {
    title: 'Project Three',
    description: 'Short placeholder description of what this project does and the problem it solves.',
    tags: ['Angular', 'RxJS', 'Chart.js'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-username/project-three',
  },
  {
    title: 'Project Four',
    description: 'Short placeholder description of what this project does and the problem it solves.',
    tags: ['TypeScript', 'REST API', 'Docker'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your-username/project-four',
  },
];
