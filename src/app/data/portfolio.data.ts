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
  name: 'Andrew Simmons',
  role: 'Full-Stack Developer',
  location: 'Austin, TX',
  email: 'andrew.simmons.dev@gmail.com',
  github: 'https://github.com/andrewsimmons077-rgb',
  linkedin: 'https://www.linkedin.com/in/andrew-simmons-a75574363/',
  resumeUrl: '/Andrew_Simmons_Resume.docx',
  about: [
    'With a foundation in front-end and full-stack technologies, I work with HTML, CSS, JavaScript, TypeScript, React, and Angular. I also hold certifications in full-stack development and C#, which have helped me develop a solid understanding of both client-side and server-side concepts. My approach to development centers on careful planning—I prefer to thoroughly map out a project’s structure and requirements before writing code, which helps me build cleaner, more maintainable solutions.',
    "Although I’m early in my professional journey and currently gaining experience outside of tech, I actively apply my skills through personal web development projects. I’m committed to growing as a developer and am looking for opportunities to contribute to real-world applications while continuing to expand my technical foundation.",
  ],
  stats: [
    { value: '2+', label: 'Years coding' },
    { value: '1', label: 'Projects shipped' },
    /*{ value: '5', label: 'Happy clients' },*/
  ],
};

export const SKILLS: SkillGroup[] = [
  { category: 'Frontend', skills: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'SCSS', 'Tailwind'] },
  { category: 'Backend', skills: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'C#/.NET'] },
  { category: 'Tools & DevOps', skills: ['Git', 'GitHub Actions', 'Azure', 'Vercel', 'Claude'] },
];

export const PROJECTS: Project[] = [
  {
    title: 'Expense Tracker',
    description: 'A web application that allows users to track their expenses, categorize them, and visualize spending patterns over time.',
    tags: ['Angular', 'TypeScript', 'Azure'],
    liveUrl: 'https://expense-tracker-app-g8bxegb8djatc6d5.westus3-01.azurewebsites.net',
    repoUrl: 'https://github.com/andrewsimmons077-rgb/Expense-Tracker',
    image: 'images/expense-tracker-snapshot.png',
  },
  /*{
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
  },*/
];
