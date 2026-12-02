export const personalInfo = {
  name: 'Chandu M',
  role: 'Software Engineer | AI Engineering | Backend & Full-Stack Development',
  heroSubtext:
    'I build practical software systems that solve real problems. My experience spans AI-powered applications, agentic workflows, backend engineering, automation and full-stack development. I enjoy understanding problems, designing reliable solutions, testing them and taking them from an idea to a working product.',
  aboutParagraphs: [
    "I'm a final-year B.E. Computer Science Engineering student at Atria Institute of Technology (VTU, Bengaluru, graduating 2027, CGPA 8.38). I focus on turning ambiguous problems into tested backend services, AI/agentic workflows, and full-stack applications.",
    'Across internships at DeepAgentLabs and FlyRank AI, my Infosys Springboard project Veritas, and my major project KisanMitra, I care as much about runtime safety, automated test suites, and clear documentation as I do about shipping features.',
    'Beyond engineering, I serve as Secretary Operations at the Rotaract Club of Atria Institute of Technology, automating onboarding, attendance, and record-keeping workflows with n8n, Google Workspace, and Telegram.',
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
  availability: 'Open to internships & entry-level engineering roles',
  resumeUrl: '/Chandu_M_Resume.pdf',
};

export const skillsData = [
  {
    category: 'AI / ML Engineering',
    skills: ['Python', 'LangGraph', 'LLM APIs', 'RAG', 'Gemini', 'Claude', 'AI model integration'],
  },
  {
    category: 'Backend Engineering',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'API integrations'],
  },
  {
    category: 'Frontend / Full-Stack',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    category: 'Database Engineering',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'pgvector'],
  },
  {
    category: 'Automation Engineering',
    skills: ['n8n', 'Telegram Bot API', 'Google Workspace', 'workflow orchestration'],
  },
  {
    category: 'QA / Testing',
    skills: ['pytest', 'Playwright', 'API testing', 'integration testing', 'automated testing'],
  },
  {
    category: 'Cloud / DevOps / Operations',
    skills: ['Docker', 'GitHub Actions', 'Render', 'Cloudflare Pages', 'Linux', 'Git', 'deployment and debugging'],
  },
];

export const projectsData = [
  {
    id: 1,
    title: 'KisanMitra',
    status: 'Live Application',
    category: 'AI + ML + Backend + Full-Stack',
    problem: 'Karnataka smallholder farmers lack localized crop price forecasts and actionable advisory grounded in real market data.',
    approach: 'React and FastAPI architecture backed by a Python ML pipeline, PostgreSQL, and AI-generated explanations strictly separated from validated model predictions.',
    frontend: 'Responsive React UI on Cloudflare Pages with loading/error/freshness states consuming FastAPI endpoints.',
    result:
      'MAPE improved 19.19% → 13.90%, MAE ₹371 → ₹268/qtl, R² 0.4029 → 0.6853; 25/25 live end-to-end checks passing.',
    github: 'https://github.com/CHANDU-M05/kisanmitra',
    live: 'https://kisanmitra.pages.dev/farmer',
    tags: ['React', 'FastAPI', 'Python ML', 'PostgreSQL', 'Cloudflare Pages'],
  },
  {
    id: 2,
    title: 'Veritas Multi-Agent Stock Research Analyst',
    status: 'Source Code',
    category: 'Infosys Springboard • Multi-Agent AI',
    problem: 'Manual equity research across multiple signals is slow and prone to unverified or contradictory claims.',
    approach:
      'LangGraph-based agent orchestration coordinating research and evidence workflows with claim verification, contradiction matrix, FastAPI, PostgreSQL, and automated pytest suites.',
    result: 'In progress — active multi-agent backend & pytest suite.',
    github: 'https://github.com/springboardmentor23232a-eng/AI-Powered-Multi-Agent-System-for-Market-Analysis-and-Research',
    tags: ['LangGraph', 'FastAPI', 'PostgreSQL', 'Python', 'pytest'],
  },
  {
    id: 3,
    title: 'Agentic Sidecar',
    status: 'Source Code',
    category: 'Multi-Agent • Runtime Systems',
    problem: 'Autonomous tool-calling agents can execute destructive or over-budget actions without runtime governance.',
    approach:
      'LangGraph orchestration and tool calling with policy, risk, and intent validation, refund limits, budget enforcement, and human approval loops.',
    result: '18/18 automated guardrail tests passing across observe and govern modes.',
    github: 'https://github.com/CHANDU-M05/agentic-sidecar',
    docs: 'https://github.com/CHANDU-M05/agentic-sidecar-blog',
    tags: ['Python', 'LangGraph', 'Tool Calling', 'Runtime Guardrails', 'pytest'],
  },
  {
    id: 4,
    title: 'Supply Chain Control Tower',
    status: 'Source Code',
    category: 'Backend + Full-Stack + QA',
    problem: 'Supply chain teams need to link shipment delays to depot stock and revenue at risk before approving recovery actions.',
    approach:
      'Unified Python service exposing a CLI, FastAPI REST API (/docs), and Streamlit manager UI with schema/contract validation and human-approved recovery actions.',
    frontend: 'Interactive Streamlit manager console sharing the same service layer as the CLI and FastAPI REST API.',
    result: '369 passing pytest tests verified in repository (up from 273 historical).',
    github: 'https://github.com/CHANDU-M05/Supply-Chain-Control-Tower-Agent',
    tags: ['Python', 'FastAPI', 'Streamlit', 'pytest', 'Data Contracts'],
  },
];

export const engineeringMetrics = [
  {
    value: '369',
    label: 'Passing pytest tests',
    project: 'Supply Chain Control Tower',
    detail: 'Automated suite across CLI, FastAPI REST API, and Streamlit UI (up from 273 historical).',
  },
  {
    value: '13.90%',
    label: 'Forecasting MAPE',
    project: 'KisanMitra ML',
    detail: 'Improved from 19.19% (MAE ₹371 → ₹268/qtl, R² 0.4029 → 0.6853) after fixing temporal leakage.',
  },
  {
    value: '25/25',
    label: 'Live E2E checks',
    project: 'KisanMitra Deployment',
    detail: 'Verified live farmer routes, API responses, CORS, and model/explanation separation.',
  },
  {
    value: '18/18',
    label: 'Guardrail tests passing',
    project: 'Agentic Sidecar',
    detail: 'Verified safe tool calls vs. blocked high-risk refunds/deletions in observe & govern modes.',
  },
];

export const otherProjects = [
  {
    title: 'DocLens',
    description: 'AI-powered documentation analyzer — multi-LLM, crawl caching, diff mode, competitor analysis',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/DocLens',
  },
  {
    title: 'HireMatch',
    description: 'AI job application pipeline — resume parsing, live job scraping, ATS matching, cold email generation',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/HireMatch',
  },
  {
    title: 'Retention Agent',
    description: 'Python-based customer retention agent repository.',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/retention-agent',
  },
  {
    title: 'LedgerLens',
    description:
      'AI-assisted two-stage financial reconciliation engine for invoice-to-settlement fuzzy matching and bank credit verification.',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/ledgerlens',
  },
  {
    title: 'MyGoodFoods-Agent',
    description:
      'Full-stack conversational AI agent for restaurant discovery and table booking with OpenAI function-calling, FastAPI, Streamlit, and Gemini.',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/MyGoodFoods-Agent',
  },
  {
    title: 'Insight_AI',
    description: 'AI-powered data analysis — local, private, auto profiling, code transparency, PDF reports',
    lang: 'Python',
    github: 'https://github.com/CHANDU-M05/Insight_AI',
  },
];

export const experienceData = [
  {
    role: 'AI Engineer Intern',
    company: 'DeepAgentLabs',
    period: 'June 2026',
    bullets: [
      'Stopped high-risk refunds and customer deletions in an AI customer-support agent through runtime policy, risk and intent controls.',
      'Built tools for order lookup, refunds and customer deletion that permit safe operations and block destructive ones.',
      'Verified behaviour across observe and govern modes with 18/18 automated tests passing.',
    ],
    tags: ['LangGraph', 'Policy Controls', 'Python', '18/18 pytest'],
  },
  {
    role: 'Backend Track Intern',
    company: 'FlyRank AI',
    period: 'July 1 – October 21, 2026 (16 weeks)',
    bullets: [
      'Completed backend engineering capstones including CRUD APIs, Supabase auth, polite web scraping, LLM triage, and an embeddable widget platform.',
      'Investigated workflow behaviour and debugged implementation issues, recording findings in structured documentation.',
      'Delivered a written workflow audit of a real process, classified by human-AI collaboration mode.',
    ],
    tags: ['Backend APIs', 'Workflow Audit', 'Debugging', 'Documentation'],
  },
  {
    role: 'AI / Multi-Agent Project Contributor',
    company: 'Infosys Springboard (Veritas)',
    period: '2026 · In progress',
    bullets: [
      'Built a LangGraph supervisor coordinating Fundamental, Technical, News/Sentiment, Risk, and Report agents over a 20-stock NSE universe.',
      'Implemented FastAPI endpoints, PostgreSQL persistence, a claim ledger, and a contradiction matrix for auditable outputs.',
    ],
    tags: ['LangGraph', 'FastAPI', 'PostgreSQL', 'pytest'],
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

export const socialLinks = [
  { name: 'GitHub', url: personalInfo.github, icon: 'github' },
  { name: 'LinkedIn', url: personalInfo.linkedin, icon: 'linkedin' },
  { name: 'Email', url: `mailto:${personalInfo.email}`, icon: 'mail' },
];
