export const personalInfo = {
  name: 'Chandu M',
  role: 'AI/ML & Backend Engineer',
  heroSubtext:
    'I build AI-powered systems and reliable backend services with Python, FastAPI, React and PostgreSQL.',
  aboutParagraphs: [
    'Final-year Computer Science student focused on AI/ML, backend engineering and automation. I build end-to-end systems (React front ends, FastAPI services, PostgreSQL data layers, LLM-driven features) and document what I fix, so developers and non-developers can follow it.',
    'Through internships at Deep Agent Labs and FlyRank AI, I have worked on runtime policy and intent controls for AI agents, workflow debugging, and structured technical documentation.',
    'Beyond engineering, I serve as Secretary Operations at the Rotaract Club of Atria Institute of Technology, automating onboarding, attendance, and record-keeping workflows.',
  ],
  email: 'chanduu046@gmail.com',
  github: 'https://github.com/CHANDU-M05',
  linkedin: 'https://www.linkedin.com/in/chandu-m-001127291/',
  twitter: '',
  location: 'Bengaluru, India',
  education: 'B.E. Computer Science and Engineering, Atria Institute of Technology (VTU), Bengaluru',
  shortEducation: 'Atria Inst. of Tech. (VTU)',
  graduationYear: '2027',
  studyPeriod: 'Jul 2023 - May 2027',
  cgpa: '8.38',
  availability: 'Open to internships and 2027 full-time roles',
  // TODO(CONFIRM): add public resume PDF URL (Chandu_M_Resume.pdf)
  resumeUrl: '',
};

export const skillsData = [
  {
    category: 'Programming and Web',
    skills: ['Python', 'JavaScript', 'React', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'APIs and Integrations',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Webhooks', 'n8n'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Cloud and Tools',
    skills: ['Docker', 'Git', 'GitHub', 'Postman', 'AWS', 'Streamlit'],
  },
  {
    category: 'Support and Troubleshooting',
    skills: ['L1/L2 Support', 'Root Cause Analysis', 'Log Analysis', 'Workflow Auditing', 'Documentation'],
  },
  {
    category: 'Operating Systems and Messaging',
    skills: ['Linux', 'Windows', 'Telegram Bot API', 'Google Workspace'],
  },
];

export const projectsData = [
  {
    id: 1,
    title: 'KisanMitra',
    category: 'VTU Major Project • IEEE-Format Paper',
    problem: 'Karnataka smallholder farmers lack localized crop price forecasting and actionable agricultural advisory.',
    approach: 'Built an ML price forecasting and advisory platform using React, FastAPI, PostgreSQL, pgvector, and Gemini.',
    result:
      'Resolved dependency, CORS, webhook-dedup, and deployment defects across a 196-file codebase; 42/43 backend tests passing; benchmarked 7 algorithms for 60-day crop price forecasting; corrected a temporal-leakage flaw.',
    github: 'https://github.com/CHANDU-M05/kisanmitra',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini'],
  },
  {
    id: 2,
    title: 'Veritas Multi-Agent Stock Research Analyst',
    category: 'Infosys Springboard Internship • In progress',
    problem: 'Manual equity research across multiple signals is slow and prone to unverified or contradictory claims.',
    approach:
      'LangGraph supervisor coordinating Fundamental, Technical, News/Sentiment, Risk, and Report agents over a 20-stock NSE universe with a claim ledger and contradiction matrix.',
    result: 'In progress.',
    // TODO(CONFIRM): add public repository URL if available
    github: '',
    tags: ['LangGraph', 'Python', 'Multi-Agent', 'NSE'],
  },
  {
    id: 3,
    title: 'Supply Chain Control Tower Agent',
    category: 'AWS Hack Day',
    problem: 'Supply chain disruptions require structured multi-stage triage and decision support before impact escalates.',
    approach: 'Built a 6-stage decision-support agent pipeline for supply chain monitoring and operational triage.',
    result: '273 passing automated tests.',
    // TODO(CONFIRM): add public repository URL if available
    github: '',
    tags: ['Python', 'AI Agents', 'Decision Support', 'Testing'],
  },
  {
    id: 4,
    title: 'DocLens',
    category: 'AI • Multi-LLM • Documentation',
    problem: 'Reviewing and comparing large technical documentation sites manually is slow and error-prone.',
    approach:
      'AI-powered documentation analyzer: multi-LLM, crawl caching, diff mode, competitor analysis.',
    result: '',
    github: 'https://github.com/CHANDU-M05/DocLens',
    tags: ['Python', 'Multi-LLM', 'Crawl Caching', 'Diff Mode'],
  },
  {
    id: 5,
    title: 'HireMatch',
    category: 'AI • Automation • Recruiting',
    problem: 'Tailoring applications across resume matching, job discovery, and outreach requires repetitive manual effort.',
    approach:
      'AI job application pipeline: resume parsing, live job scraping, ATS matching, cold email generation.',
    result: '',
    github: 'https://github.com/CHANDU-M05/HireMatch',
    tags: ['Python', 'Resume Parsing', 'ATS Matching', 'Automation'],
  },
  {
    id: 6,
    title: 'Retention Agent',
    category: 'Python • AI Agent',
    problem: '',
    approach: 'Python-based AI retention agent.',
    result: '',
    github: 'https://github.com/CHANDU-M05/retention-agent',
    tags: ['Python'],
  },
];

export const otherProjects = [
  {
    title: 'Insight_AI',
    description: 'AI-powered data analysis — local, private, auto profiling, code transparency, PDF reports',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/Insight_AI',
  },
  {
    title: 'MyGoodFoods-Agent',
    description:
      'Full-stack conversational AI agent for restaurant discovery and table booking. Built with OpenAI function-calling, FastAPI, Streamlit, and Google Gemini. Features multi-city support, cancellations, and an admin dashboard.',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/MyGoodFoods-Agent',
  },
  {
    title: 'DiagnoAI',
    description: 'AI-powered medical imaging diagnosis — multi-model, PDF reports, second opinion mode',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/DiagnoAI',
  },
];

export const experienceData = [
  {
    role: 'AI Engineer Intern',
    company: 'Deep Agent Labs',
    period: 'Sep 2026',
    bullets: [
      'Stopped high-risk refunds and customer deletions in an AI customer-support agent through runtime policy, risk and intent controls.',
      'Built tools for order lookup, refunds and customer deletion that permit safe operations and block destructive ones.',
      'Verified behaviour across observe and govern modes with 18/18 automated tests passing.',
    ],
    tags: ['AI Agents', 'Policy Controls', 'Python', '18/18 Tests'],
  },
  {
    role: 'Backend AI Engineer Intern',
    company: 'FlyRank AI',
    period: 'Jun 2026',
    bullets: [
      'Investigated workflow behaviour and debugged implementation issues, recording findings in structured documentation.',
      'Delivered a written workflow audit of a real process, classified by human-AI collaboration mode.',
    ],
    tags: ['Workflow Audit', 'Debugging', 'Backend', 'Documentation'],
  },
];

export const leadershipData = {
  organization: 'Rotaract Club of Atria Institute of Technology',
  roles: [
    { title: 'Secretary Operations', period: 'Jul 2026 - Present' },
    { title: 'Vice President', period: 'Jul 2025 - Jun 2026' },
    { title: 'Director, Professional Development', period: 'Jul 2024 - Jun 2025' },
  ],
  bullets: [
    'Kept records, MoMs and official documentation compliant with District and RI standards.',
    'Reduced manual admin by building an n8n, Google Workspace and Telegram workflow for onboarding, attendance and documentation.',
    'Coordinated 10+ teams and ran 8+ sessions for 200+ members.',
  ],
};

export const educationData = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'Atria Institute of Technology (VTU)',
  location: 'Bengaluru, India',
  period: 'Jul 2023 - May 2027',
  cgpa: '8.38',
  coursework: [
    'Operating Systems',
    'Computer Networks',
    'DBMS',
    'Data Structures and Algorithms',
    'OOP',
    'AI and ML',
  ],
};

export const certificationsData = [
  {
    title: 'AI Upskilling Certificate: Technical Foundation',
    issuer: 'Qualcomm Academy',
    cat: 'AI / ML • RAG',
    pdf: 'https://www.credly.com/go/Gt2AGg93yY3Jum742VMFXQ',
  },
  {
    title: 'Machine Learning with Python',
    issuer: 'freeCodeCamp',
    cat: 'Machine Learning • LLMs',
    pdf: 'https://freecodecamp.org/certification/chandu-m/machine-learning-with-python-v7',
  },
  {
    title: 'Frontend Development Libraries V8',
    issuer: 'freeCodeCamp',
    cat: 'Frontend • React',
    pdf: 'https://freecodecamp.org/certification/chandu-m/front-end-development-libraries',
  },
  {
    title: 'Data Structures and Algorithms | DSA Course - Self Paced',
    issuer: 'GeeksforGeeks',
    cat: 'DSA • Algorithms',
    pdf: 'https://media.geeksforgeeks.org/courses/certificates/d62275f5b8cbdb86977e91944e5ae807.pdf',
  },
  {
    title: 'HubSpot SEO II Certified',
    issuer: 'HubSpot Academy',
    cat: 'Technical SEO',
    pdf: 'https://app-na2.hubspot.com/academy/achievements/jdkw67m9/en/1/chandu-m/hubspot-seo-ii-certified',
  },
  {
    title: 'SEO Certified',
    issuer: 'HubSpot Academy',
    cat: 'SEO Strategy',
    pdf: 'https://app-na2.hubspot.com/academy/achievements/cxz5tvyr/en/1/chandu-m/seo-certified',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Coursera',
    cat: 'Generative AI • Prompting',
    pdf: 'https://www.coursera.org/account/accomplishments/records/G6GBAWQTANS7',
  },
  {
    title: 'Foundations of Cybersecurity',
    issuer: 'Coursera',
    cat: 'Cybersecurity',
    pdf: 'https://www.coursera.org/account/accomplishments/verify/WRP7RRYZE3JX',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    cat: 'Cloud',
    pdf: '',
  },
];

/*
// TODO(CONFIRM: verify on LinkedIn before restoring)
export const unverifiedCertifications = [
  { title: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', cat: 'Cloud • AI', pdf: 'https://drive.google.com/file/d/1h8e5p0a9T6f5gBaOP2ROfwWHZfkkspGn/view?usp=sharing' },
  { title: 'AWS Academy Graduate – Cloud Foundations', issuer: 'AWS Academy', cat: 'Cloud • AI', pdf: 'https://drive.google.com/file/d/1Ug1e2vENefBuvEeac1pZIPc05SpXoy3B/view?usp=sharing' },
  { title: 'Power BI Data Analyst Associate', issuer: 'Microsoft (NASSCOM)', cat: 'Data Analytics', pdf: 'https://drive.google.com/file/d/1YbzbnAlIMc_MSwov7Vwe0UFiL0tqzBL6/view?usp=sharing' },
  { title: 'GitHub Foundations', issuer: 'Microsoft / GitHub', cat: 'DevOps • Git', pdf: 'https://drive.google.com/file/d/18iMYb3WUgpp_q7k_sxikYLq1TacI63PD/view?usp=sharing' },
  { title: 'Microsoft Azure: Hands-On (AZ-900, 104, 305)', issuer: 'Udemy', cat: 'Cloud', pdf: 'https://drive.google.com/file/d/1KrXClhY0nJ3Acxs7DioNf4Q1rpaMvgPT/view?usp=sharing' },
  { title: 'MongoDB Certified Associate Developer', issuer: 'MongoDB Inc.', cat: 'Database', pdf: 'https://drive.google.com/file/d/1p-pvT9HwlzhBJXeI27Jj_Ajb_Uhb98JC/view?usp=sharing' },
  { title: 'Oracle Certified Foundations Associate – Java', issuer: 'Oracle Corp', cat: 'Java Core', pdf: 'https://drive.google.com/file/d/1g-yyceHtLg_k2RWiOIJqH0MMcGlaH90P/view?usp=sharing' },
  { title: 'Oracle Certified Foundations Associate – Database', issuer: 'Oracle Corp', cat: 'Database', pdf: 'https://drive.google.com/file/d/10-DzabbcH2vHrI6bAohoT8czKRZMa2kV/view?usp=sharing' },
  { title: 'NPTEL Elite – Fundamentals of AI', issuer: 'NPTEL / IIT', cat: 'NPTEL Elite', pdf: 'https://drive.google.com/file/d/1pzKtJculZOzLJ3Xt8godFhengMoEBTjm/view?usp=sharing' },
  { title: 'NPTEL Elite – Deep Learning', issuer: 'IIT Ropar', cat: 'NPTEL Elite', pdf: 'https://drive.google.com/file/d/1PWSRP5SQDPzkoTCF3A24eIJoSpTwgsff/view?usp=sharing' },
  { title: 'NPTEL Elite – Introduction to IoT', issuer: 'NPTEL / IIT', cat: 'NPTEL Elite', pdf: 'https://drive.google.com/file/d/1Jdhipw5z2j1EUrqdfDttHQaIEuUrsHl_/view?usp=sharing' },
  { title: 'NPTEL – Database Management System', issuer: 'NPTEL / IIT', cat: 'NPTEL', pdf: 'https://drive.google.com/file/d/1MqkJHchXeaGD4S8mzPmEGxEYddAsxAjN/view?usp=sharing' },
];
*/

export const socialLinks = [
  { name: 'GitHub', url: personalInfo.github, icon: 'github' },
  { name: 'LinkedIn', url: personalInfo.linkedin, icon: 'linkedin' },
  { name: 'Email', url: `mailto:${personalInfo.email}`, icon: 'mail' },
];
