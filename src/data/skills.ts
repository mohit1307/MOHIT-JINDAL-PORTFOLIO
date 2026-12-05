import type { SkillCategoryGroup, SkillItem } from './types';

export const SKILLS: SkillItem[] = [
  { name: 'HTML5', category: 'Frontend', iconKey: 'html' },
  { name: 'CSS3', category: 'Frontend', iconKey: 'css' },
  { name: 'JavaScript', category: 'Frontend', iconKey: 'javascript' },
  { name: 'React.js', category: 'Frontend', iconKey: 'react' },
  { name: 'TailwindCss', category: 'Frontend', iconKey: 'tailwind' },
  { name: 'Node.js', category: 'Backend', iconKey: 'nodejs', learning: true },
  { name: 'Express.js', category: 'Backend', iconKey: 'express', learning: true },
  { name: 'PostgreSQL', category: 'Database', iconKey: 'mysql', learning: true },
  { name: 'MongoDB', category: 'Database', iconKey: 'mongodb' },
  { name: 'SQL', category: 'Database', iconKey: 'mysql' },
  { name: 'REST APIs', category: 'Backend', iconKey: 'socketio' },
  { name: 'AI Agents', category: 'Mobile & Tools', iconKey: 'python' },
  { name: 'Git', category: 'Mobile & Tools', iconKey: 'git' },
  { name: 'GitHub', category: 'Mobile & Tools', iconKey: 'nextjs' },
  { name: 'Postman', category: 'Mobile & Tools', iconKey: 'threejs' },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript (ES6+)' },
      { name: 'DOM Manipulation' },
      { name: 'Responsive Web Design' },
      { name: 'Flexbox & CSS Grid' },
      { name: 'API Integration' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      { name: 'Node.js', learning: true },
      { name: 'Express.js', learning: true },
      { name: 'REST API Development' },
      { name: 'Authentication & Authorization' },
      { name: 'Server-side Programming' },
      { name: 'Backend Architecture' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      { name: 'PostgreSQL', learning: true },
      { name: 'MongoDB' },
      { name: 'SQL' },
      { name: 'Database Design' },
      { name: 'CRUD Operations' },
    ],
  },
  {
    id: 'problem-solving',
    title: 'Programming & Problem Solving',
    items: [
      { name: 'JavaScript' },
      { name: 'Data Structures & Algorithms' },
      { name: 'Problem Decomposition' },
      { name: 'Logical Thinking' },
      { name: 'Systematic Debugging' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Postman' },
      { name: 'Chrome DevTools' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Emerging Technologies',
    items: [
      { name: 'LLM Integration' },
      { name: 'AI Agents' },
      { name: 'Tool Calling' },
      { name: 'Workflow Automation' },
      { name: 'Retrieval-Augmented Generation (RAG)' },
      { name: 'Intelligent App Development' },
    ],
  },
];
