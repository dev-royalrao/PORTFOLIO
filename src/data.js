// Everything configurable lives in .env (copy .env.example). The fallbacks keep
// the site working if a var is missing — an empty var means "hide that feature".
const env = import.meta.env ?? {}

// A blank var counts as missing, so a copied-but-unfilled .env.example still
// renders. Genuinely optional fields pass no fallback, so blank stays blank
// and the feature hides.
export const val = (v, fallback = '') => (v ?? '').trim() || fallback

// Both of these end up in the public JS bundle whatever route they take, so the
// live values sit here as defaults and .env / CI vars override them.
const formEndpoint = val(
  env.VITE_FORM_ENDPOINT,
  'https://script.google.com/macros/s/AKfycbyyoGAQlc1FlKJCZ1bEp4K1wEoUjUNvK4MfsCykXlxFnj9M9cvDya5rH6nn4q7LbuSO/exec',
)

export const profile = {
  name: val(env.VITE_NAME, 'Royal Rao'),
  initials: val(env.VITE_INITIALS, 'RR'),
  role: val(env.VITE_ROLE, 'Senior Developer'),
  headline: val(env.VITE_HEADLINE, 'AI Automation Engineer & Full-Stack Developer'),
  blurb:
    'I design and ship scalable web and mobile platforms, self-hosted LLM assistants and RAG-based AI search — production systems that cut manual operations work by 80%+, serve 1,000+ customers a day and power a B2B platform of 500+ clients.',
  location: val(env.VITE_LOCATION, 'New Delhi, India'),
  credential: 'IIT Jodhpur',
  email: val(env.VITE_EMAIL, 'royalrao.edu@gmail.com'),
  phone: val(env.VITE_PHONE),
  github: val(env.VITE_GITHUB, 'https://github.com/dev-royalrao'),
  linkedin: val(env.VITE_LINKEDIN, 'https://www.linkedin.com/in/royal-rao-443298228'),
  resume: val(env.VITE_RESUME_URL, './Royal_Rao_Resume.pdf'),
  photo: val(env.VITE_PHOTO_URL, './profile.jpg'),
  video: val(env.VITE_VIDEO_URL),
  scheduleUrl: val(env.VITE_SCHEDULE_URL, 'https://cal.com/royalrao/quick-chat'),
  formEndpoint,
}

export const work = [
  {
    company: 'UK Telecom Distribution Ltd.',
    title: 'B2B eSIM Platform',
    period: 'Aug 2025 — Present',
    context:
      'A B2B eSIM distribution platform serving wholesale partners, plus a customer-facing mobile app and a live provisioning tracker.',
    owned: [
      'TypeScript backend and React frontend for the web platform',
      'Redis caching and Apache Kafka event streaming',
      'Cross-platform mobile app in React Native and Go — one-step eSIM install without QR scanning',
      'Google Cloud infrastructure (VM, load balancer, DNS, SSL) behind Cloudflare WAF',
      'End-to-end PostgreSQL work — schema design, migrations and query tuning',
    ],
    decisions: [
      'Kafka for provisioning events so activation flows stay decoupled and replayable',
      'Redis in front of hot lookups to keep partner-facing API latency predictable',
      'Go for the provisioning service where throughput and concurrency mattered most',
    ],
    results: [
      'Scaled to 500+ clients, 1,000+ eSIM provisions a day and 10,000+ API requests an hour',
      'Database query latency cut from seconds to milliseconds',
      'Blocked malicious traffic doubled, from 20% to 40%',
      '20+ B2B clients onboarded through API setup and end-to-end webhook testing',
    ],
    tags: ['TypeScript', 'React', 'React Native', 'Go', 'Redis', 'Kafka', 'PostgreSQL', 'Google Cloud'],
  },
  {
    company: 'UK Telecom Distribution Ltd.',
    title: 'AI Support Assistant — WhatsApp & Telegram',
    period: 'Aug 2025 — Present',
    context:
      'Customer support and wholesale onboarding were absorbing hours of repetitive queries arriving over WhatsApp and Telegram, in many languages.',
    owned: [
      'End-to-end AI assistant on a self-hosted LLM (Ollama / Qwen2.5 7B)',
      'LangChain and FastAPI services for context-aware replies and conversation memory',
      'WhatsApp Business Platform and Telegram Bot API integrations',
      'A companion PWA admin dashboard for live conversation monitoring, analytics and bot configuration',
    ],
    decisions: [
      'A self-hosted LLM rather than a hosted API — customer conversation data never leaves our own infrastructure',
      'Conversation memory keyed per contact, so multi-turn troubleshooting actually holds context',
      'A PWA over a native app, so the ops team can install the dashboard on any device, with offline support',
    ],
    results: [
      'Manual support and onboarding work cut by 80%+',
      'Handles 700+ queries a month in 100+ languages',
    ],
    tags: ['Python', 'Ollama', 'Qwen2.5', 'LangChain', 'FastAPI', 'WhatsApp API', 'Telegram', 'PWA'],
  },
  {
    company: 'UK Telecom Distribution Ltd.',
    title: 'RAG-based AI Product Search',
    period: 'Aug 2025 — Present',
    context:
      'Customers on the retail eSIM storefronts needed help choosing the right plan and quick answers to product questions.',
    owned: [
      'RAG search across two customer-facing eSIM sites',
      'A local LLM (Ollama / Qwen2.5) for answer generation',
      'Vector search over the product catalogue with Qdrant and pgvector',
    ],
    decisions: [
      'A local LLM instead of a paid API, keeping per-query cost flat as traffic grows',
    ],
    results: [
      '1,000+ customers a day find best-fit eSIM products and get instant answers',
    ],
    tags: ['RAG', 'Ollama', 'Qwen2.5', 'Qdrant', 'pgvector', 'LangChain'],
  },
  {
    company: 'UK Telecom Distribution Ltd.',
    title: 'n8n Business Process Automation',
    period: 'Aug 2025 — Present',
    context:
      'Routine back-office work — email handling, price updates, invoice creation — was done by hand.',
    owned: [
      'n8n workflows across 10+ business processes',
      'Integrations with email, pricing and invoicing systems via REST APIs and webhooks',
    ],
    results: ['90%+ of manual effort saved across the automated processes'],
    tags: ['n8n', 'Webhooks', 'REST APIs', 'Automation'],
  },
  {
    company: 'Microtek New Technologies Pvt. Ltd.',
    title: 'MIS Automation & KPI Dashboards',
    period: 'Aug 2024 — Aug 2025',
    context:
      'Manufacturing reporting across Sales, Purchase, BOM Costing, NPD, Quality and R&D ran on manual spreadsheet work, slowing decisions at the top.',
    owned: [
      'KPI dashboards and MIS reports for 10+ departments using SAP, Google Sheets and Power BI',
      'A real-time web app tracking PDCL lab test runs with a completion-time estimation algorithm',
      'Coordination across 10+ cross-functional projects with R&D, Quality and Production',
    ],
    decisions: [
      'Pulled reporting straight off SAP rather than re-keyed exports, removing a whole class of manual error',
      'Estimated lab completion times from historical run data instead of fixed slot assumptions',
    ],
    results: [
      'Weekly reporting automated for 10+ departments',
      'New product development cycles shortened by 23%, with earlier defect detection',
      'Lab tracking time cut by 20%',
    ],
    tags: ['SAP', 'Power BI', 'JavaScript', 'Google Sheets', 'Data Modelling'],
  },
  {
    company: 'Extech Digital',
    title: 'Python Data Processing & Reporting',
    period: 'Aug 2023 — Aug 2024',
    context:
      'Recurring client reporting depended on datasets arriving in inconsistent shapes from several sources.',
    owned: [
      'Reusable Python applications for data processing and reporting',
      'Collection, cleaning and preparation of datasets with Python, SQL and Excel',
      'Interactive Power BI and Google Sheets dashboards for self-serve insight',
    ],
    decisions: [
      'A shared cleaning layer instead of per-client scripts, so a new source meant config rather than new code',
    ],
    results: ['Recurring reports delivered 98% on time'],
    tags: ['Python', 'SQL', 'Pandas', 'Power BI', 'Excel'],
  },
]

export const experience = [
  {
    role: 'Senior Developer',
    company: 'UK Telecom Distribution Ltd.',
    location: 'New Delhi, India',
    period: 'Aug 2025 — Present',
    points: [
      'Cut manual support and wholesale onboarding work by 80%+ across 700+ monthly queries in 100+ languages with a WhatsApp and Telegram AI assistant on a self-hosted LLM (Ollama, Qwen2.5 7B), LangChain, FastAPI and a PWA admin dashboard.',
      'Helped 1,000+ customers a day find best-fit eSIM products with a RAG-based AI search on a local LLM, using Qdrant and pgvector vector search.',
      'Saved 90%+ of manual effort across 10+ business processes — email handling, price updates, invoice creation — with n8n automation workflows.',
      'Scaled a B2B eSIM platform to 500+ clients, 1,000+ eSIM provisions a day and 10,000+ API requests an hour with a TypeScript backend, React frontend, Redis caching and Kafka event streaming.',
      'Leading a cross-platform mobile app in React Native and Go for one-step eSIM installation without QR scanning, with secure provisioning and OTA activation.',
      'Doubled blocked malicious traffic (20% → 40%) and cut database query latency from seconds to milliseconds by provisioning Google Cloud with Cloudflare WAF and owning PostgreSQL schema design and query tuning.',
      'Onboarded 20+ B2B clients by leading client meetings, API setup, and end-to-end API and webhook testing with Postman.',
    ],
  },
  {
    role: 'Analyst',
    company: 'Microtek New Technologies Pvt. Ltd.',
    location: 'Himachal Pradesh, India',
    period: 'Aug 2024 — Aug 2025',
    points: [
      'Automated weekly reporting for 10+ departments with KPI dashboards and MIS reports (Sales, Purchase, BOM Costing, NPD, Quality, R&D) in SAP, Google Sheets and Power BI.',
      'Shortened new product development cycles by 23% and enabled earlier defect detection by coordinating 10+ cross-functional projects across R&D, Quality and Production.',
      'Saved 20% of lab tracking time with a real-time web app for PDCL lab test runs, including a completion-time estimation algorithm.',
      'Accelerated leadership decisions by presenting data-driven insights directly to the CMD and senior management.',
    ],
  },
  {
    role: 'Python Developer / Data Analyst',
    company: 'Extech Digital',
    location: 'Punjab, India',
    period: 'Aug 2023 — Aug 2024',
    points: [
      'Delivered recurring reports with 98% on-time delivery using reusable Python applications for data processing and reporting.',
      'Improved the reliability of analysis inputs by collecting, cleaning and preparing datasets with Python, SQL and Excel.',
      'Gave business teams self-serve insights with interactive dashboards in Power BI and Google Sheets.',
    ],
  },
  {
    role: 'Integrated Telecom Networks & Cybersecurity Trainee',
    company: 'ALTTC, BSNL',
    location: 'Uttar Pradesh, India',
    period: 'Jul 2023',
    points: [
      'Industrial training in telecom and data network architecture, protocols and cybersecurity practice.',
    ],
  },
]

export const capabilities = [
  {
    group: 'AI & Automation',
    items: ['n8n', 'Ollama', 'Qwen2.5', 'OpenAI API', 'LangChain', 'RAG', 'Prompt Engineering', 'TensorFlow', 'scikit-learn', 'OpenCV'],
  },
  {
    group: 'Web & Mobile',
    items: ['React', 'React Native', 'Next.js', 'TypeScript', 'JavaScript', 'PWA'],
  },
  {
    group: 'Backend & Integrations',
    items: ['Node.js', 'Python', 'Go', 'FastAPI', 'REST APIs', 'Webhooks', 'Redis', 'Apache Kafka', 'WhatsApp Business Platform', 'Telegram Bot API'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'Qdrant', 'pgvector', 'SQL'],
  },
  {
    group: 'Cloud & Security',
    items: ['Google Cloud', 'Microsoft Azure', 'Firebase', 'Cloudflare WAF', 'Docker', 'Git / GitHub', 'Postman'],
  },
  {
    group: 'Data & Analytics',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Power BI', 'Tableau', 'SAP', 'Excel', 'Google Sheets'],
  },
]

export const projects = [
  {
    group: 'AI & Machine Learning',
    items: [
      { name: 'SignSense', note: '99% accuracy in real-time webcam sign-language-to-text recognition (OpenCV, TensorFlow).' },
      { name: 'Diabetic Retinopathy Diagnosis', note: '98.2% accuracy in multi-class grading with a CNN–Transformer model, deployed with a clinical-recommendation GUI.' },
      { name: 'Predictive ML Models', note: 'Fraud detection, stock price forecasting and movie rating models (scikit-learn, TensorFlow).' },
    ],
  },
  {
    group: 'Data Engineering',
    items: [
      { name: 'AQI Forecasting & Analysis', note: 'End-to-end Azure data engineering pipeline for air quality ingestion, processing and forecasting.' },
      { name: 'KPI Dashboard Suite', note: 'Automated dashboards across Sales, Purchase, BOM Costing, NPD, Quality and R&D.' },
      { name: 'Madhav E-commerce Dashboard', note: 'Sales and performance analytics for an e-commerce business.' },
    ],
  },
  {
    group: 'Web, Mobile & Hardware',
    items: [
      { name: 'eSIM Mobile App', note: 'React Native and Go — one-step eSIM install without QR scanning, with OTA activation.' },
      { name: 'Lab Test Run Tracker', note: 'Real-time run tracking with completion-time estimation.' },
      { name: 'Hardware (B.Tech)', note: 'Mobile signal jamming circuit; wireless power transmission system.' },
    ],
  },
]

export const education = [
  { degree: 'M.Tech, Data Engineering', school: 'IIT Jodhpur', period: '2024 — 2026' },
  {
    degree: 'B.Tech, Electronics & Communication Engineering',
    school: 'Guru Jambheshwar University of Science and Technology, Hisar',
    period: '2020 — 2024',
  },
]

export const certifications = [
  'AI For India 2.0 — GUVI (Skill India Digital)',
  'AWS — Simplilearn',
  'Data Science Internship — Codsoft, Internpe',
  'Python — LUDIFU, Excellence Technology',
  'Power BI — LUDIFU',
  'C / C++ — Aptech Learning',
]

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
