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
  intro: [
    'I work on the backend of an email security platform, where everything happens in real time. Mail flows through the filters 24/7, and when something looks wrong, an alarm fires and I respond.',
    'Most of my day is spent on live mail traffic: IP reputation, sending rates, block lists and mail logs. I decide what gets through, what gets blocked, and why.',
  ],
  realtime: [
    {
      title: 'Relay rate bans',
      text: 'When an IP or a domain suddenly sends hundreds of emails over its limit, I check whether it is a spam run, a compromised account or a legit bulk send, then keep the ban or adjust the threshold.',
    },
    {
      title: 'Blacklisted relays',
      text: 'When a sending IP shows up on a blocklist, I check its reputation on sources like Spamhaus and decide whether to clear the alarm or escalate.',
    },
    {
      title: 'RBL management',
      text: 'I trace why an IP or an IP range is blocked by our RBL, remove false positives, rebuild the list, verify the fix and explain it to the customer.',
    },
    {
      title: 'Mail logs over SSH',
      text: 'I work on Linux servers over SSH to search mail logs and follow a single message from the moment it arrives to the moment it is delivered or blocked.',
    },
    {
      title: 'Mail bombing & queues',
      text: 'I handle mail bombing attacks, stuck or duplicated deliveries, and inbound and outbound routing for Microsoft 365 tenants.',
    },
  ],
  stack: ['SPF / DKIM / DMARC', 'RBL', 'Spamhaus', 'Linux & SSH', 'vi', 'Mail logs', 'Monitoring & alarms', 'Microsoft 365', 'Python'],
};

export const projects = [
  {
    title: 'AB Hunter',
    description: 'Look-alike domain recon. Give it a real domain and it builds every look-alike an attacker could register (typos, swapped letters, Unicode tricks, -login / -secure combos, other TLDs), checks with DNS which ones actually exist, and sorts them so you know what to look at first.',
    tags: ['Python', 'DNS', 'Typosquatting', 'Homoglyphs', 'Threat hunting'],
    link: 'https://github.com/Aliskyr/phishing-hunter',
    image: 'projects/ab-hunter-scan.png',
    imageAlt: 'AB Hunter terminal output: look-alike domains of google.com sorted into suspect, live, mail, parked and dormant',
  },
];

export const caseStudies: { title: string; summary: string; steps: string[]; minutes: number }[] = [];

export const posts: { title: string; date: string; tag: string }[] = [];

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
