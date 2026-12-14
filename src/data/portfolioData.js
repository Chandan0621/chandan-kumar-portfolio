export const PROFILE = {
  name: 'Chandan Kumar',
  handle: 'chandan.kumar',
  email: 'chandan@proposaliqai.com',
  linkedin: 'https://www.linkedin.com/in/chandan-kumarwork',
  github: 'https://github.com/Chandan0621/Chandan0621.github.io',
  whatsappUrl: 'https://wa.me/?text=Hi%20Chandan%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  location: 'Patna, India',
};

export const STORY_HIGHLIGHTS = [
  { id: 'ai-agents', label: 'AI Agents', serviceIndex: 0 },
  { id: 'automation', label: 'Automation', serviceIndex: 0 },
  { id: 'websites', label: 'Websites', serviceIndex: 1 },
  { id: 'ai-training', label: 'AI Training', serviceIndex: 3 },
  { id: 'hindi', label: 'Hindi', serviceIndex: 4 },
];

export const HERO_STATS = [
  { value: '2+ yrs', label: 'building & automating' },
  { value: 'Solo Builder', label: 'SaaS & n8n systems' },
  { value: 'Bilingual', label: 'Hindi + English AI' },
];

export const ABOUT_METRICS = [
  {
    value: '2+',
    label: 'years building for the web',
    tag: 'SINCE 2024',
  },
  {
    value: '100',
    label: 'Lighthouse SEO & Best Practices',
    tag: 'OPTIMIZED BUILDS',
  },
  {
    value: '5+',
    label: 'products & workflows shipped',
    tag: 'SOLO & CLIENT BUILDS',
  },
  {
    value: '2',
    label: 'languages my AI systems speak',
    tag: 'HINDI + ENGLISH',
  },
];

export const WORKFLOW_STEPS = [
  { num: '01', label: 'A lead arrives' },
  { num: '02', label: 'AI responds' },
  { num: '03', label: 'Lead qualified', highlighted: true },
  { num: '04', label: 'CRM & Sheets update' },
  { num: '05', label: 'Right person notified' },
  { num: '06', label: 'Follow-up runs' },
  { num: '07', label: 'Dashboards update', centered: true },
];

export const SERVICES = [
  {
    num: '01',
    icon: 'workflow',
    title: 'n8n Workflow Automation',
    description:
      'Custom multi-step n8n pipelines that connect forms, AI agents, emails, and databases so repetitive operations run silently in the background.',
    tags: ['n8n', 'Webhooks', 'AI Agents', 'API Sync'],
  },
  {
    num: '02',
    icon: 'globe',
    title: 'Custom Websites & SaaS',
    description:
      'Fast, mobile-first React, Firebase, and WordPress websites or full SaaS products engineered from scratch to ship cleanly and convert.',
    tags: ['React', 'Firebase', 'Tailwind', 'Vercel'],
  },
  {
    num: '03',
    icon: 'message',
    title: 'WhatsApp & Lead Systems',
    description:
      'Instant WhatsApp & SMS lead capture, slot booking, and automated patient or client reminders that remove manual front-desk friction.',
    tags: ['WhatsApp API', 'Bookings', 'Reminders', 'Auto-Reply'],
  },
  {
    num: '04',
    icon: 'brain',
    title: 'AI Training & Evaluation',
    description:
      'Human-in-the-loop LLM quality evaluation, prompt grading, and preference ranking for global AI teams building reliable multilingual models.',
    tags: ['RLHF', 'LLM Eval', 'Quality QA', 'Prompting'],
  },
  {
    num: '05',
    icon: 'languages',
    title: 'Hindi Localization',
    description:
      'Natural cultural transcreation, SaaS UI adaptation, and bilingual copywriting in Hindi and English that resonates with real users.',
    tags: ['Hindi UX', 'Transcreation', 'Bilingual', 'Native Tone'],
  },
  {
    num: '06',
    icon: 'database',
    title: 'CRM & Google Sheets Ops',
    description:
      'Google Apps Script automations and live reporting sheets that turn raw daily leads and activity into clean dashboards teams act on.',
    tags: ['Google Sheets', 'Apps Script', 'CRM', 'Reporting'],
  },
  {
    num: '07',
    icon: 'gauge',
    title: 'SEO & Digital Growth',
    description:
      'Clean semantic structure, Core Web Vitals optimization, and answer-ready content architecture built for modern search and AI discovery.',
    tags: ['SEO', 'GEO', 'AEO', 'Performance'],
  },
];

export const WORK_POSTS = [
  {
    id: 'proposaliqai',
    title: 'ProposalIQ AI',
    subtitle: 'SaaS • AI Proposal Generator',
    visitLabel: 'Visit',
    visitUrl: 'https://proposaliqai.com',
    browserUrl: 'proposaliqai.com',
    mediaType: 'lighthouse',
    scores: [
      { label: 'Performance', value: 98 },
      { label: 'Accessibility', value: 97 },
      { label: 'Best Practices', value: 100 },
      { label: 'SEO', value: 100 },
    ],
    caption:
      'AI-powered freelance job post analyzer and personalized proposal generator. Flags scam red flags, recommends pricing, and drafts tailored pitches.',
    hashtags: ['#AI', '#SaaS', '#WebApp', '#Automation', '#FreelanceTools'],
    footerNote: 'Solo project • Live product',
    likesCount: 142,
  },
  {
    id: 'apnadera',
    title: 'ApnaDera',
    subtitle: 'Web App • Room & Roommate Finder',
    visitLabel: 'Visit',
    visitUrl: 'https://ai.studio/apps/9b420de9-c02b-43f5-b567-0aaa72fcd10d',
    browserUrl: 'ai.studio/apps/9b420de9...',
    mediaType: 'apnadera',
    caption:
      'Crowdsourced room-rental and roommate matching platform built with Firebase and 20-day auto-expiry listings so students never chase stale rooms.',
    hashtags: ['#Firebase', '#WebDevelopment', '#UIUX', '#SoloBuild'],
    footerNote: 'Solo build • Consumer web app',
    likesCount: 98,
  },
  {
    id: 'clinic-automation',
    title: 'Clinic Queue & Lead Automation',
    subtitle: 'n8n • WhatsApp & Sheets System',
    visitLabel: 'Visit',
    visitUrl: null,
    browserUrl: 'n8n.workflow / clinic-intake',
    mediaType: 'n8n',
    caption:
      'Automated appointment queue management and instant WhatsApp follow-up system for local clinics and businesses—cutting physical waiting chaos.',
    hashtags: ['#n8n', '#WorkflowAutomation', '#WhatsAppAPI', '#NoCode'],
    footerNote: 'Automation system • Client-ready workflow',
    likesCount: 116,
  },
];
