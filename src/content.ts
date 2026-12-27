// All the words on the site. Change them here.

export const contact = {
  email: 'dhruvbakhai.in@gmail.com',
  phone: '+91 84880 65000',
  linkedin: 'https://www.linkedin.com/in/dhruvsoni1478',
  github: 'https://github.com/dhruvbakhai',
}

export const facts = [
  { value: '4+', name: 'years of experience' },
  { value: '3', name: 'companies' },
  { value: '2', name: 'AWS certifications' },
  { value: '8.65', name: 'CPI in computer engineering' },
]

// The example on the first screen: one booking on its way through every layer.
export const booking = [
  {
    layer: 'Interface',
    tool: 'React',
    note: 'The patient taps a time. The button locks, so one tap sends one request.',
    code: `<button
  disabled={saving}
  onClick={() => book(slot.id)}
>
  Book 10:30
</button>`,
  },
  {
    layer: 'API',
    tool: 'NestJS',
    note: 'The server checks who is asking before it does anything.',
    code: `@Post('bookings')
@UseGuards(PatientGuard)
book(@Body() body: BookSlot, @User() user) {
  return this.bookings
    .create(body.slotId, user.id)
}`,
  },
  {
    layer: 'Database',
    tool: 'PostgreSQL',
    note: 'The database allows one booking for each slot, even if two people tap together.',
    code: `create table booking (
  id         uuid primary key,
  slot_id    uuid not null unique,
  patient_id uuid not null
    references patient
);`,
  },
  {
    layer: 'Live update',
    tool: 'WebSockets',
    note: 'The therapist sees the booking straight away, without a refresh.',
    code: `socket.on('booked', (slot) => {
  setSlots((slots) =>
    markTaken(slots, slot.id)
  )
})`,
  },
]

export const jobs = [
  {
    years: '2025 to now',
    title: 'Software Engineer',
    company: 'Vivansh Infotech',
    work: [
      {
        name: 'Fleet management platform',
        text: 'A multi-tenant product where each transport company sees only its own vehicles. It covers inspections, maintenance, repair orders and cost reports, and connects to several third-party services. I also led the team for a period.',
        tools: ['Nuxt', 'Vue', 'Vuetify', 'Kendo UI'],
      },
    ],
  },
  {
    years: '2023 to 2025',
    title: 'Software Engineer, Full Stack',
    company: 'Sublime Data Systems',
    work: [
      {
        name: 'Healthcare platform',
        text: 'Separate portals for patients, therapists and admins, each with its own access. I worked on the portals, on REST APIs in NestJS, and on push notifications.',
        tools: ['React', 'Next.js', 'NestJS', 'Prisma', 'Redux'],
      },
      {
        name: 'Loan management system',
        text: 'A customer app and an admin app in one monorepo, covering application, assessment, signing, payout and repayment. I led the structure of both apps and mentored junior developers.',
        tools: ['Next.js', 'Nx', 'MUI', 'Zustand'],
      },
    ],
  },
  {
    years: '2022 to 2023',
    title: 'Associate Software Engineer, DevOps',
    company: 'Apexon',
    work: [
      {
        name: 'Build and release pipelines',
        text: 'Built and maintained CI/CD pipelines that test and deploy automatically, and put applications into containers together with the development teams.',
        tools: ['Jenkins', 'GitLab CI', 'Docker'],
      },
    ],
  },
]

export const projects = [
  {
    id: 'tableserve',
    name: 'TableServe',
    summary: 'QR ordering for restaurants, from the first scan to the paid bill.',
    points: [
      'Guests order together from their phones, and the kitchen sees it live.',
      'GST bills, coupons, refunds and weekly payouts to each branch.',
      'The same order sent twice is saved once. Failed background jobs retry on their own.',
    ],
    tools: ['React', 'Express', 'PostgreSQL', 'Redis', 'Prisma'],
    wide: { src: './shots/tableserve-kitchen.jpg', width: 1600, height: 790, alt: 'TableServe kitchen screen with live orders' },
    phone: { src: './shots/tableserve-guest.jpg', width: 780, height: 1600, alt: 'TableServe menu on a guest’s phone' },
  },
  {
    id: 'devtinder',
    name: 'DevTinder',
    summary: 'A matching app for developers, from sign-up to connection.',
    points: [
      'Login tokens stay in a cookie that scripts can’t read.',
      'Too many failed logins block that address for a while.',
      'Backend tests run on their own temporary database.',
    ],
    tools: ['React', 'TypeScript', 'Express', 'MongoDB', 'Docker'],
    code: 'https://github.com/dhruvbakhai/devTinder',
    wide: { src: './shots/devtinder-feed.jpg', width: 1366, height: 860, alt: 'DevTinder discover page with a developer’s card' },
    phone: { src: './shots/devtinder-phone.jpg', width: 390, height: 844, alt: 'DevTinder discover page on a phone' },
  },
]

export const skills = [
  { name: 'Frontend', text: 'Screens that are fast, clear and easy to change.', list: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Redux Toolkit', 'TanStack Query'] },
  { name: 'Backend', text: 'APIs that check access and handle failure.', list: ['Node.js', 'Express', 'NestJS', 'REST APIs', 'WebSockets'] },
  { name: 'Data', text: 'Models that keep the data correct.', list: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Mongoose'] },
  { name: 'AI', text: 'Agents that plan, write, review and test.', list: ['Claude', 'AI agents', 'Multi-agent workflows', 'AI code review'] },
  { name: 'Delivery', text: 'Tests, containers and automatic releases.', list: ['Docker', 'AWS', 'GitLab CI', 'GitHub Actions', 'Jenkins', 'Cypress', 'Jest'] },
]

export const certificates = [
  {
    name: 'AWS Certified Solutions Architect, Associate',
    exam: 'SAA-C03',
    issued: 'March 2023',
    text: 'Designing cloud systems that are secure, stay up when something fails, perform well and keep costs under control.',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    exam: 'CLF-C01',
    issued: 'February 2023',
    text: 'How the AWS cloud works: its main services, shared security, pricing and support.',
  },
]

export const aiRules = [
  { name: 'The writer never reviews', text: 'Each agent starts with fresh context and reads the real code, not a summary.' },
  { name: 'Company data stays separate', text: 'QA acts as another company and tries to open the data before anything ships.' },
  { name: 'A person decides', text: 'After three failures the agents stop. People do every final review.' },
  { name: 'When unsure, it fails', text: 'An unclear requirement goes back to a person quickly. The agents don’t guess.' },
  { name: 'More thinking where it matters', text: 'Effort is set for each step, and planning gets the most.' },
  { name: 'Standards for each codebase', text: 'Frontend and backend have their own rules, and reviews look for duplicated code.' },
]

export const education = {
  degree: 'Bachelor of Engineering, Computer Engineering',
  place: 'LDRP Institute of Technology and Research, Gandhinagar',
  years: '2018 to 2022',
  cpi: '8.65',
}
