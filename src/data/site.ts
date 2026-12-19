// Everything you'll want to edit lives in this file.

export const site = {
  name: 'Ali Boulbaze',
  role: 'Email security analyst',
  tagline: 'I catch the phish before it reaches your inbox.',
  caption: 'Phishing triage, BEC & threat hunting',
  year: '2026',
  email: 'hello@example.com', // TODO: your real contact address
  links: {
    github: 'https://github.com/Aliskyr',
    linkedin: 'https://www.linkedin.com/', // TODO: your LinkedIn URL
  },
};

// Words that pop up in green inside the character field.
export const skills = [
  'SPF', 'DKIM', 'DMARC', 'PHISHING', 'SPOOFING', 'EMAIL VALIDATION',
  'HEADER ANALYSIS', 'LOG ANALYSIS', 'SSH', 'INCIDENT RESPONSE',
  'THREAT RESEARCH', 'BEC', 'IOC', 'SANDBOX DETONATION', 'KQL', 'SIEM',
  'DEFANGING', 'MALWARE TRIAGE', 'QUARANTINE', 'THREAT HUNTING',
  'FP', 'FN', 'FP/FN TUNING', 'FILTER TUNING', 'CTI', 'THREAT INTEL',
  'CYBER NEWS', 'CVD',
];

export const about = {
  paragraphs: [
    "I'm an email security analyst. Every day I investigate reported emails, dig through headers and logs, and decide what's safe and what's a threat.",
    'I focus on phishing, business email compromise (BEC), spoofing and malicious attachments, and I build small tools to make triage faster and more consistent.',
  ],
  stack: ['Microsoft Defender for O365', 'Proofpoint', 'KQL', 'SIEM', 'Python', 'Sandboxing', 'SPF / DKIM / DMARC', 'Linux & SSH'],
  stats: [
    { label: 'Emails triaged', value: '10k+' },   // TODO: your real numbers
    { label: 'Avg triage time', value: '4 min' },
    { label: 'Campaigns blocked', value: '120' },
    { label: 'Certifications', value: '3' },
  ],
};

export const projects = [
  {
    title: 'Header parser',
    description: 'Python tool that reads raw email headers and flags spoofing, relay anomalies and auth failures.',
    tags: ['Python', 'SPF', 'DKIM', 'DMARC'],
    link: '',
  },
  {
    title: 'KQL hunt library',
    description: 'A set of hunting queries for phishing campaigns, suspicious inbox rules and risky sign-ins.',
    tags: ['KQL', 'Defender', 'Threat hunting'],
    link: '',
  },
  {
    title: 'Triage automation',
    description: 'Enriches user-reported emails with URL, domain and attachment reputation before an analyst opens them.',
    tags: ['Python', 'IOC', 'Automation'],
    link: '',
  },
];

export const caseStudies = [
  {
    title: 'Anatomy of a BEC attempt',
    summary: 'How a look-alike domain and a fake invoice thread nearly redirected a vendor payment.',
    steps: ['Alert', 'Header analysis', 'IOCs', 'Containment', 'Lessons'],
    minutes: 8,
  },
  {
    title: 'The QR code phishing wave',
    summary: 'Tracking a campaign that hid credential-harvesting links inside QR codes to dodge URL scanning.',
    steps: ['Detection', 'Pivoting', 'Blocking', 'User awareness'],
    minutes: 5,
  },
  {
    title: 'Fixing a weak DMARC policy',
    summary: 'Moving a domain from p=none to p=reject without breaking legitimate mail.',
    steps: ['Audit', 'Alignment', 'Rollout', 'Monitoring'],
    minutes: 6,
  },
];

export const posts = [
  { title: 'Reading email headers like a detective', date: '2026-12-01', tag: 'Guide' },
  { title: 'SPF, DKIM and DMARC in plain English', date: '2026-11-15', tag: 'Basics' },
  { title: 'Five red flags I see in every phishing email', date: '2026-10-28', tag: 'Awareness' },
];

// Spot-the-phish game. All samples are fictional.
export const phishSamples = [
  {
    from: 'IT Support <support@micros0ft-help.co>',
    subject: 'Urgent: your password expires in 1 hour',
    body: 'Click the link below to keep your account active or it will be locked.',
    isPhish: true,
    why: 'Look-alike domain (a zero instead of an "o"), fake urgency, and a request to click and sign in.',
  },
  {
    from: 'GitHub <noreply@github.com>',
    subject: '[GitHub] A new SSH key was added to your account',
    body: 'If you added this key, no action is needed. You can review keys in your account settings.',
    isPhish: false,
    why: "Real sender domain, no link that asks for credentials, and it tells you to check settings yourself.",
  },
  {
    from: 'CEO <ceo.office@gmail.com>',
    subject: 'Quick favor',
    body: "Are you at your desk? I need you to buy 5 gift cards for a client. Keep this between us.",
    isPhish: true,
    why: 'Classic BEC: executive impersonation from a free mail address, secrecy, and gift cards.',
  },
  {
    from: 'Accounts <billing@vendor-invoices.net>',
    subject: 'Updated bank details for invoice #4471',
    body: 'Please note our bank account has changed. Use the new details attached for this payment.',
    isPhish: true,
    why: 'Payment redirection: changed bank details by email should always be verified by phone.',
  },
  {
    from: 'Your bank <alerts@yourbank.com>',
    subject: 'Your monthly statement is ready',
    body: 'Your statement is available. Sign in through the app or by typing our address in your browser.',
    isPhish: false,
    why: 'Expected message, matching domain, and it tells you to go to the site yourself instead of clicking.',
  },
];
