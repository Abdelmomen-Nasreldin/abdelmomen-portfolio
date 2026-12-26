import { SkillCategory } from '../models/skill-category.model';
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    title: 'Frontend engineering',
    skills: ['Angular', 'TypeScript', 'RxJS', 'Signals'],
    description: 'Angular and TypeScript for customer journeys, reusable components, forms, and application state.',
  },
  {
    title: 'Product interface delivery',
    skills: ['HTML & CSS', 'Responsive design', 'Tailwind CSS', 'Arabic / RTL'],
    description: 'Responsive interfaces shaped with designers, user feedback, languages, and user roles in mind.',
  },
  {
    title: 'Supporting product work',
    skills: ['Express', 'SQLite', 'Tauri', 'REST APIs', 'Next.js', 'React Native', 'PostgreSQL'],
    description:
      'Local services, desktop integration, and a React web and phone app for my independent projects.',
  },
  {
    title: 'Working practices',
    skills: ['Git', 'Jira', 'Code reviews', 'Manual testing', 'Agile delivery'],
    description:
      'I use AI-assisted tools for exploration, implementation, and review. I remain responsible for architecture decisions, validation, and the final result.',
  },
];
