// All the words on the site. Change them here.

export const contact = {
  cv: './Dhruv-Bakhai-CV.pdf', // the file in public/, replace it to change the CV
  email: 'dhruvbakhai.in@gmail.com',
  phone: '+91 84880 65000',
  linkedin: 'https://www.linkedin.com/in/dhruvsoni1478',
  github: 'https://github.com/dhruvbakhai',
}

// The name chosen at goatcounter.com, which keeps the record of visits. While it is empty, nothing is counted.
export const visitCounter = ''

export const facts = [
  { value: 4.5, after: '+', name: 'years of experience' },
  { value: 3, after: '+', name: 'client countries: USA, Israel, Australia' },
  { value: 6, name: 'AI agents in one delivery workflow' },
  { value: 2, name: 'AWS certifications' },
]

// The layers drawn on the first screen, from top to bottom.
export const layers = [
  { name: 'Interface', text: 'Fleet dashboards, healthcare portals and loan apps' },
  { name: 'AI', text: 'Guide chatbot, fleet assistant and document parser' },
  { name: 'APIs', text: 'REST APIs in NestJS and a Python service in FastAPI' },
  { name: 'Data', text: 'PostgreSQL, MongoDB and vector search in Qdrant' },
]

export const aiFeatures = [
  {
    name: 'Fleet insight assistant',
    text: 'People ask about their fleet in plain words, and the assistant answers from the data.',
    steps: [
      { name: 'Write', text: 'The question becomes a SQL query.' },
      { name: 'Check', text: 'Only queries that read data can run. Everything else is blocked.' },
      { name: 'Answer', text: 'The result goes back to the person who asked.' },
    ],
    tools: ['Text to SQL', 'Python', 'FastAPI'],
  },
  {
    name: 'Product guide chatbot',
    text: 'Answers questions from the product’s own guide and helps people find the right screen.',
    steps: [
      { name: 'Search', text: 'Qdrant finds the closest parts of the guide.' },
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
      { name: 'Serve', text: 'It runs inside our own Python service.' },
    ],
    tools: ['Claude API', 'OpenAI API', 'Pydantic'],
  },
]

export const jobs = [
  {
    years: 'Jun 2025 to now',
    title: 'Software Developer',
    company: 'Vivansh Infotech',
    work: [
      {
        name: 'Fleet management platform, USA',
        text: 'A multi-tenant product with live telemetry for 1,000+ vehicles. It covers inspections, maintenance, repair orders and cost reports. I also led the team for a period.',
        tools: ['Nuxt', 'Vue', 'Vuetify', 'Kendo UI'],
      },
      {
        name: 'AI features and AI workflow',
        text: 'The guide chatbot, the fleet insight assistant and the document parser, and a six-agent workflow on Claude that takes a Jira ticket to a reviewed pull request.',
        tools: ['Python', 'FastAPI', 'Claude', 'MCP', 'RAG'],
      },
    ],
  },
  {
    years: 'Jun 2023 to Jun 2025',
    title: 'Software Engineer',
    company: 'Sublime Data Systems',
    work: [
      {
        name: 'Healthcare portal, Israel',
        text: 'A platform for 10,000+ users, with separate portals for patients, therapists and admins. I worked on the portals, on REST APIs in NestJS, and on Firebase push notifications.',
        tools: ['React', 'Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Redux', 'Docker'],
      },
      {
        name: 'Loan management service, Australia',
        text: 'I led the frontend architecture, mentored the team, and brought the customer and admin apps into one Nx monorepo.',
        tools: ['Next.js', 'Nx', 'MUI', 'Zustand', 'TanStack Query'],
      },
      {
        name: 'Video streaming platform',
        text: 'Worked with the backend and design teams on live streaming, using Agora for video and audio.',
        tools: ['Agora'],
      },
    ],
  },
  {
    years: 'May 2022 to Jun 2023',
    title: 'Associate Software Engineer',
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
  { name: 'AI', text: 'Search, answers, document reading and agents.', list: ['Claude', 'OpenAI', 'RAG', 'AI agents', 'MCP', 'Text to SQL', 'Vision APIs', 'Prompt design', 'Qdrant', 'Cohere'] },
  { name: 'Backend', text: 'APIs that check access and handle failure.', list: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'Pydantic', 'REST APIs', 'Microservices', 'WebSockets'] },
  { name: 'Frontend', text: 'Screens that are fast, clear and easy to change.', list: ['React', 'Next.js', 'Vue', 'Nuxt', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'MUI'] },
  { name: 'Data', text: 'Models that keep the data correct.', list: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Mongoose'] },
  { name: 'Delivery', text: 'Tests, containers and automatic releases.', list: ['AWS', 'Docker', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Jest', 'Cypress'] },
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
  cpi: 8.65,
}
