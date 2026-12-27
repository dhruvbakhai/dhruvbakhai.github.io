// All the words on the site. Change them here.

export const contact = {
  email: 'dhruvbakhai.in@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dhruvsoni1478',
  github: 'https://github.com/dhruvbakhai',
}

export type StopId = 'work' | 'workflow' | 'projects' | 'about' | 'contact'

// "at" is how far along the ring road the stop is, from 0 to 1.
export const stops: { id: StopId; name: string; at: number; line: string }[] = [
  { id: 'work', name: 'Work', at: 0.09, line: 'Fleet, healthcare and lending platforms.' },
  { id: 'workflow', name: 'AI workflow', at: 0.34, line: 'Agents that plan, build, review and test a change.' },
  { id: 'projects', name: 'Projects', at: 0.5, line: 'Full stack products, from database to interface.' },
  { id: 'about', name: 'About', at: 0.7, line: 'Experience, skills and education.' },
  { id: 'contact', name: 'Contact', at: 0.9, line: 'Open to full stack roles.' },
]

export const work = [
  {
    name: 'Fleet management platform',
    where: 'Vivansh Infotech, 2025 to now',
    text: 'One app that many transport companies share, each seeing only its own vehicles. It covers inspections, maintenance and repair orders, with several outside services connected.',
    part: 'I work on the web app, and led the team for a period.',
    flow: ['Inspection', 'Defect', 'Repair order', 'Cost report'],
    tools: 'Nuxt, Vuetify, Kendo UI',
  },
  {
    name: 'Healthcare platform',
    where: 'Sublime Data Systems, 2023 to 2025',
    text: 'Separate portals for patients, therapists and admins, where each role gets its own screens and its own access.',
    part: 'I worked across the stack: the portals, REST APIs in NestJS, and push notifications.',
    flow: ['Patients', 'Therapists', 'Admins'],
    separate: true, // three portals, not steps that follow each other
    tools: 'React, Next.js, Redux, NestJS, Prisma',
  },
  {
    name: 'Loan management system',
    where: 'Sublime Data Systems, 2023 to 2025',
    text: 'A customer app and an admin app for a lender, kept in one repository so they share the same components and rules.',
    part: 'I led the structure of both apps and mentored junior developers.',
    flow: ['Apply', 'Assess', 'Sign', 'Pay out', 'Repay'],
    tools: 'Next.js, MUI, Zustand, Nx',
  },
]

export const jobs = [
  { years: 'Jun 2025 to now', title: 'Software Engineer', place: 'Vivansh Infotech' },
  { years: 'Jun 2023 to Jun 2025', title: 'Software Engineer, Full Stack', place: 'Sublime Data Systems' },
  { years: 'May 2022 to Jun 2023', title: 'Associate Software Engineer, DevOps', place: 'Apexon' },
  { years: '2018 to 2022', title: 'BE, Computer Engineering', place: 'LDRP Institute, Gandhinagar' },
]

export const skills = [
  { name: 'Frontend', list: 'React, Next.js, Vue, Nuxt, TypeScript, Redux Toolkit, TanStack Query' },
  { name: 'Backend', list: 'Node.js, Express, NestJS, REST APIs, WebSockets' },
  { name: 'Data', list: 'PostgreSQL, MongoDB, Prisma, Mongoose' },
  { name: 'Delivery', list: 'Docker, AWS, GitLab CI, Jenkins, Cypress, Jest' },
]
