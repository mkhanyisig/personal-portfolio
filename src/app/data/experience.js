// The first role intentionally has no organization: it renders as the role
// title only, with no logo or company link.

export const roles = [
  {
    role: 'Full Stack Developer',
    period: 'Current',
    line: "I develop and maintain enterprise integrations, automate operational workflows, and build internal tools for data validation, QA, and troubleshooting across HR, Finance, and student information systems. I've led major modernization initiatives supporting business-critical institutional operations, including the on-schedule migration of over 45,000 historical student conduct and care case records, collaborating with Student Affairs directors to translate business requirements into technical solutions. My work also involves modernizing legacy SQL workflows supporting over 5,000 students and advancing cloud integration projects using Oracle Integration Cloud, with a focus on automated data exchange, secure file transfers, and reliable deployment processes.",
  },
  {
    organization: 'Gamefam',
    role: 'Software Engineer - Backend',
    logo: '/images/gamefamII.png',
    logoFit: 'contain', // tall mascot on white; cropping cuts it off
    period: '2024 – 2025',
    line: 'Developed backend services and custom analytics for RoMonitor, a Roblox engagement analytics platform. Led applied machine learning research from experimentation (Revenue and Engagement estimates) through production integration, developing predictive models that reduced engagement(DAU & MAU) estimation error from approximately 350% to <15%. Presented technical findings to executive leadership and advanced the models into beta testing with paying customers.',
  },
  {
    organization: 'Electives',
    role: 'Full Stack Engineer',
    period: '2023 – 2024',
    logo: '/images/electives2.png',
    url: 'https://www.electives.io/',
    line: 'Built and delivered end-to-end product features for an early-stage B2B corporate learning platform, working across React/NextJS applications and serverless AWS microservices. Played a key engineering role within small team in launching class memberships, a strategic product offering supporting client engagement, while improving platform integrations, automated testing, and system maintainability.',
  },
  {
    organization: 'HubSpot',
    role: 'Software Engineer Co-op',
    period: '2022',
    logo: '/images/hubspot.png',
    url: 'https://www.hubspot.com/',
    line: "Worked on HubSpot's CMS Developer Infrastructure team, developing Java backend APIs and internal CLI tooling for authentication, feature rollouts, and developer workflows.",
  },
];

export const earlier = [
  {
    organization: 'Prospector Portal',
    role: 'Software Engineer',
    period: '2020 – 2022',
    url: 'https://www.prospectorportal.com/',
    line: 'Data pipelines, scraping automation and geospatial maps for a mining analytics platform.',
  },
  {
    organization: 'Brandeis University',
    role: 'Graduate Research Assistant',
    period: '2021 – 2022',
    url: 'https://www.brandeis.edu/computer-science/',
    line: 'Research software and data analysis for NLP and global health projects.',
  },
  {
    organization: 'The Jackson Laboratory',
    role: 'Scientific Software Engineer Intern',
    period: '2019',
    url: 'https://www.jax.org/',
    line: 'D3.js visualizations of cancer genomics data for a clinical knowledge base.',
  },
];

export const education = [
  {
    organization: 'Brandeis University',
    degree: 'MS, Computer Science',
    year: '2023',
    logo: '/images/brandeis2.png',
  },
  {
    organization: 'Colby College',
    degree: 'BS, Computer Science & Physics (Astrophysics)',
    year: '2019',
    logo: '/images/colby2.png',
  },
];
