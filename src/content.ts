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

// Example questions for the fleet insight assistant, with sample data. No rows means the query is stopped.
export const fleetQuestions = [
  {
    text: 'Which vehicles cost the most to repair?',
    sql: `SELECT vehicle, SUM(cost) AS total
FROM repairs
GROUP BY vehicle
ORDER BY total DESC
LIMIT 3`,
    rows: [['Truck 12', '4,820'], ['Van 7', '3,150'], ['Truck 3', '2,940']],
  },
  {
    text: 'Which inspections are late?',
    sql: `WITH late AS (
  SELECT vehicle, due_on
  FROM inspections
  WHERE done_on IS NULL AND due_on < CURRENT_DATE
)
SELECT * FROM late ORDER BY due_on`,
    rows: [['Van 2', 'Due 3 days ago'], ['Truck 9', 'Due yesterday']],
  },
  {
    text: 'Delete the old repair orders',
    sql: `DELETE FROM repairs
WHERE created_at < '2024-01-01'`,
    rows: [],
  },
]

export const aiFeatures = [
  {
    name: 'Product guide chatbot',
    text: 'Answers “how do I” questions from the product’s own guide and helps people find the right screen.',
    steps: [
      { name: 'Search', text: 'Qdrant finds the parts of the guide closest to the question.' },
      { name: 'Rerank', text: 'Cohere puts the most useful parts first.' },
      { name: 'Answer', text: 'The reply is written from those parts.' },
    ],
    tools: ['RAG', 'Qdrant', 'Cohere'],
  },
  {
    name: 'Document parser',
    text: 'Turns document images into data. We replaced an outside image-to-text parser with our own.',
    steps: [
      { name: 'Read', text: 'The Claude and OpenAI vision APIs read the page.' },
      { name: 'Shape', text: 'Pydantic models describe the data we expect.' },
      { name: 'Serve', text: 'It runs inside our Python service, built with FastAPI.' },
    ],
    tools: ['Claude API', 'OpenAI API', 'FastAPI', 'Pydantic'],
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
        text: 'A multi-tenant product where each transport company sees only its own vehicles. It covers inspections, maintenance, repair orders and cost reports, and connects to several third-party services. It also has an AI assistant that answers questions about the fleet. I led the team for a period.',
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
  { name: 'AI', text: 'Search, answers, document reading and agents.', list: ['RAG', 'Text to SQL', 'Claude API', 'OpenAI API', 'Vision models', 'Qdrant', 'Cohere', 'AI agents'] },
  { name: 'Backend', text: 'APIs that check access and handle failure.', list: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'Pydantic', 'REST APIs', 'WebSockets'] },
  { name: 'Frontend', text: 'Screens that are fast, clear and easy to change.', list: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Redux Toolkit', 'TanStack Query'] },
  { name: 'Data', text: 'Models that keep the data correct.', list: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Mongoose'] },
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

export const education = {
  degree: 'Bachelor of Engineering, Computer Engineering',
  place: 'LDRP Institute of Technology and Research, Gandhinagar',
  years: '2018 to 2022',
  cpi: '8.65',
}
