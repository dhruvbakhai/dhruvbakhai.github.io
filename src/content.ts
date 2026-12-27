// All the words on the site. Change them here.

export const contact = {
  email: 'dhruvbakhai.in@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dhruvsoni1478',
  github: 'https://github.com/dhruvbakhai',
}

export type StopId = 'work' | 'workflow' | 'projects' | 'about' | 'contact'

// "at" is how far along the ring road the stop is, from 0 to 1.
export const stops: { id: StopId; name: string; at: number; line: string }[] = [
  { id: 'work', name: 'Work', at: 0.09, line: 'Fleet, healthcare and lending apps I helped build.' },
  { id: 'workflow', name: 'AI workflow', at: 0.34, line: 'Agents that write code, and agents that send it back.' },
  { id: 'projects', name: 'My projects', at: 0.5, line: 'Restaurant ordering, and a match app for developers.' },
  { id: 'about', name: 'About', at: 0.7, line: 'Four years, three companies, one city.' },
  { id: 'contact', name: 'Contact', at: 0.9, line: 'Open to new roles. Email is the fastest way.' },
]

export const work = [
  {
    name: 'Fleet management platform',
    where: 'Vivansh Infotech, 2025 to now',
    text: 'One app that many transport companies share, each seeing only its own vehicles. It covers inspections, maintenance and repair orders, with several outside services connected.',
    part: 'I work on the frontend, and led the team for a period.',
    flow: ['Inspection', 'Defect', 'Repair order', 'Cost report'],
    tools: 'Nuxt, Vuetify, Kendo UI',
  },
  {
    name: 'Healthcare platform',
    where: 'Sublime Data Systems, 2023 to 2025',
    text: 'Separate portals for patients, therapists and admins, where each role gets its own screens and its own access.',
    part: 'I worked on the frontend, on REST APIs in NestJS, and on push notifications.',
    flow: ['Patients', 'Therapists', 'Admins'],
    separate: true, // three portals, not steps that follow each other
    tools: 'React, Next.js, Redux, NestJS, Prisma',
  },
  {
    name: 'Loan management system',
    where: 'Sublime Data Systems, 2023 to 2025',
    text: 'A customer app and an admin app for a lender, kept in one repository so they share the same components and rules.',
    part: 'I led the frontend structure and helped junior developers.',
    flow: ['Apply', 'Assess', 'Sign', 'Pay out', 'Repay'],
    tools: 'Next.js, MUI, Zustand, Nx',
  },
]

export const jobs = [
  { years: 'Jun 2025 to now', title: 'Software Engineer, frontend', place: 'Vivansh Infotech' },
  { years: 'Jun 2023 to Jun 2025', title: 'Software Engineer, full stack', place: 'Sublime Data Systems' },
  { years: 'May 2022 to Jun 2023', title: 'Associate Software Engineer, DevOps', place: 'Apexon' },
  { years: '2018 to 2022', title: 'BE, Computer Engineering', place: 'LDRP Institute, Gandhinagar' },
]

export const skills = [
  { name: 'Every day', list: 'React, Next.js, Vue, Nuxt, TypeScript' },
  { name: 'State and data', list: 'Redux Toolkit, Zustand, TanStack Query' },
  { name: 'Behind the screen', list: 'Node.js, Express, NestJS, PostgreSQL, MongoDB' },
  { name: 'Shipping it', list: 'Docker, GitLab CI, Jenkins, AWS, Cypress, Jest' },
]
