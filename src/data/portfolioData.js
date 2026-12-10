export const PROFILE = {
  name: 'Chandan Kumar',
  brandMark: 'CK',
  tagline:
    'AI Automation Architect • Full-Stack Web & SaaS Builder • Hindi Localization & LLM Quality Specialist',
  availability: 'Available for Global & India Projects',
  location: 'Patna, India — Working Globally',
  email: 'chandan@proposaliqai.com',
  web3formsAccessKey:
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '82d419c0-dee1-4d35-b35f-f26ecae34044',
  socials: [
    {
      name: 'LinkedIn',
      handle: 'in/chandan-kumarwork',
      url: 'https://www.linkedin.com/in/chandan-kumarwork',
    },
    {
      name: 'GitHub',
      handle: 'Chandan0621',
      url: 'https://github.com/Chandan0621/Chandan0621.github.io',
    },
    {
      name: 'Upwork',
      handle: 'Top-Rated Freelancer',
      url: 'https://www.upwork.com',
    },
    {
      name: 'Fiverr',
      handle: 'Pro Services',
      url: 'https://www.fiverr.com',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_METRICS = [
  {
    value: '02+ Live Products',
    label: 'SaaS & Consumer Web Apps',
    code: 'SHIPPED_TO_PROD',
  },
  {
    value: 'End-to-End Automation',
    label: 'Custom n8n & AI Agent Pipelines',
    code: 'WORKFLOW_ORCHESTRATION',
  },
  {
    value: 'Native Precision',
    label: 'Hindi Localization & LLM Evaluation',
    code: 'HUMAN_IN_THE_LOOP',
  },
];

export const EXPERTISE_PILLARS = [
  {
    index: '01',
    title: 'n8n & AI Workflow Automation',
    description:
      'Designing custom n8n pipelines, AI agents, automated content engines, CRM integrations, and WhatsApp/email automation systems that eliminate repetitive manual operations.',
    deliverables: [
      'n8n Pipelines',
      'AI Agents',
      'WhatsApp & CRM',
      'Google Apps Script',
    ],
    metric: '80%+ Ops Time Saved',
  },
  {
    index: '02',
    title: 'Web & SaaS Product Engineering',
    description:
      'Building high-speed websites, WordPress platforms, and full-stack web applications (React, Firebase, Vercel) from initial architecture to live deployment.',
    deliverables: ['React & Vite', 'Firebase Auth/DB', 'WordPress', 'Vercel Edge'],
    metric: 'Concept to Production',
  },
  {
    index: '03',
    title: 'Hindi Localization & LLM Evaluation',
    description:
      'Cultural transcreation, SaaS/app localization, bilingual copywriting, and human-in-the-loop LLM quality evaluation for global AI training platforms.',
    deliverables: [
      'Cultural Transcreation',
      'SaaS Localization',
      'RLHF & Eval',
      'Bilingual Copy',
    ],
    metric: 'Native Linguistic QA',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'SaaS & Apps',
  'n8n Automation',
  'Hindi & AI Evaluation',
];

export const PROJECTS = [
  {
    id: 'proposaliqai',
    category: 'SaaS & Apps',
    title: 'ProposalIQAI',
    subtitle: 'proposaliqai.com',
    summary:
      'AI-powered SaaS platform helping freelancers analyze job posts, detect scam risks, calculate pricing, and generate tailored proposals.',
    tags: ['SaaS Product', 'AI Integration', 'Full-Stack', 'Live'],
    liveUrl: 'https://proposaliqai.com',
    architectureTag: 'LIVE_SAAS // PROPOSALIQAI.COM',
    modal: {
      challenge:
        'Freelancers waste hours applying to low-quality or fraudulent job posts with generic proposals that fail to convert.',
      solution:
        'Built and launched ProposalIQAI—an end-to-end AI analysis tool that evaluates client job descriptions, flags red flags/scams, recommends optimal pricing, and drafts hyper-personalized proposals.',
      techAndImpact:
        'Deployed live at proposaliqai.com with companion blog infrastructure, serving global freelancers across multiple languages.',
    },
  },
  {
    id: 'apnadera',
    category: 'SaaS & Apps',
    title: 'ApnaDera',
    subtitle: 'Room & Roommate Discovery App',
    summary:
      'Hyper-local web application solving urban rental discovery challenges with crowdsourced availability tracking and automated listing expiry.',
    tags: ['React', 'Firebase', 'Product Architecture', 'Consumer App'],
    architectureTag: 'CONSUMER_APP // FIREBASE_REALTIME',
    modal: {
      challenge:
        'Students and working professionals struggle with outdated rental listings and brokerage friction when searching for rooms and roommates.',
      solution:
        'Engineered a mobile-first web platform featuring crowdsourced "room-filled" reporting and a 20-day auto-expiry refresh mechanism to ensure listing accuracy without heavy manual moderation.',
      techAndImpact:
        'Built solo using React, Firebase (Firestore & Auth), and responsive UI design tailored for rapid mobile browsing.',
    },
  },
  {
    id: 'ai-news-engine',
    category: 'n8n Automation',
    title: 'Automated AI News & Multi-Channel Content Engine',
    subtitle: 'n8n + LLM Publishing Pipeline',
    summary:
      'End-to-end n8n and Google Apps Script workflow that aggregates daily AI breakthroughs, summarizes insights, and drafts ready-to-publish social and blog content.',
    tags: ['n8n', 'Workflow Automation', 'AI Agents', 'Google Apps Script'],
    architectureTag: 'N8N_PIPELINE // MULTI_CHANNEL',
    modal: {
      challenge:
        'Tracking daily AI developments across multiple sources and formatting them consistently for LinkedIn and blogs consumed hours every week.',
      solution:
        'Architected an automated pipeline using n8n, Google Sheets, and LLM APIs to fetch trending AI news, filter noise, generate structured summaries, and queue drafts automatically.',
      techAndImpact:
        'Reduced manual research and drafting time by over 80% while maintaining consistent daily publishing.',
    },
  },
  {
    id: 'clinic-whatsapp-booking',
    category: 'n8n Automation',
    title: 'Automated Clinic Appointment & WhatsApp Booking System',
    subtitle: 'Zero-Friction Patient Intake Workflow',
    summary:
      'Zero-friction scheduling workflow designed to replace physical waiting lines with automated WhatsApp/SMS booking and patient reminders.',
    tags: ['n8n', 'WhatsApp Automation', 'Business Process'],
    architectureTag: 'OPS_AUTOMATION // WHATSAPP_API',
    modal: {
      challenge:
        'Local clinics face overcrowding and administrative chaos due to manual appointment tracking and missed patient updates.',
      solution:
        'Designed an automated workflow connecting booking triggers with WhatsApp/SMS notifications, slot confirmation, and automated queue reminders.',
      techAndImpact:
        'Streamlined patient intake and eliminated front-desk bottlenecks.',
    },
  },
  {
    id: 'hindi-localization-llm-eval',
    category: 'Hindi & AI Evaluation',
    title: 'Enterprise Hindi Localization & LLM Quality Evaluation',
    subtitle: 'Cultural Transcreation & RLHF Ranking',
    summary:
      'Cultural transcreation, educational/technical content localization, and LLM response evaluation for global AI training datasets.',
    tags: ['Hindi Localization', 'LLM Training', 'Transcreation', 'AI Quality'],
    architectureTag: 'LINGUISTIC_QA // LLM_EVALUATION',
    modal: {
      challenge:
        'Direct machine translation often sounds robotic and misses cultural nuance, reducing user trust in apps and AI models.',
      solution:
        'Delivered natural, context-aware Hindi localization, bilingual adaptation, and rigorous preference ranking/evaluation for large language models.',
      techAndImpact:
        'Improved linguistic naturalness, accuracy, and cultural resonance for both global AI platforms and Indian digital audiences.',
    },
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Audit & Strategy',
    description:
      'Understanding business goals, target audience (Global or Indian), and workflow bottlenecks.',
    artifact: 'Scope Brief & ROI Map',
  },
  {
    step: '02',
    title: 'Architecture & Nuance',
    description:
      'Designing clean system flows, UI wireframes, or linguistic style guides before building.',
    artifact: 'System Blueprint & Tone Matrix',
  },
  {
    step: '03',
    title: 'Rapid Build & Automation',
    description:
      'Developing with modern web stacks, n8n workflows, and native-grade copywriting.',
    artifact: 'Production Code & Pipelines',
  },
  {
    step: '04',
    title: 'Testing & Handoff',
    description:
      'Rigorous QA across devices and languages, followed by clean deployment and documentation.',
    artifact: 'Verified Launch & Playbook',
  },
];

export const STACK_BADGES = [
  'n8n Automation',
  'React',
  'Firebase',
  'Vercel',
  'Tailwind CSS',
  'WordPress',
  'Google Apps Script',
  'OpenAI / LLM APIs',
  'WhatsApp Business Flows',
  'Hindi Transcreation',
  'RLHF & Model Eval',
];

export const SERVICE_OPTIONS = [
  'n8n Workflow Automation',
  'Website / SaaS Development',
  'Hindi Localization & Translation',
  'AI Training & Evaluation',
  'Multiple / Custom Project',
];

export const BUDGET_TIERS = {
  USD: [
    '$500 – $1,500 (Starter Sprint)',
    '$1,500 – $3,500 (Core Build / Automation)',
    '$3,500 – $7,500 (Full SaaS / Multi-Workflow)',
    '$7,500+ (Enterprise / Retainer)',
  ],
  INR: [
    '₹25,000 – ₹60,000 (Starter Sprint)',
    '₹60,000 – ₹1,50,000 (Core Build / Automation)',
    '₹1,50,000 – ₹3,50,000 (Full SaaS / Multi-Workflow)',
    '₹3,50,000+ (Enterprise / Retainer)',
  ],
};
