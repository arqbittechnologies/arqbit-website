export interface NavLink {
  label: string;
  href: string;
  num?: string;
}

export interface ScientistProfile {
  index: string;
  name: string;
  role: string;
  badge: 'Founder' | 'Co-Founder' | 'R&D Scientist';
  badgeVariant: 'founder' | 'cofounder' | 'scientist';
  credential: string;
  bio: string;
  image?: string;
  monogram?: string;
}

export interface PillarCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export const SITE_CONFIG = {
  companyName: 'ArQbit Technologies Pvt. Ltd.',
  divisionName: 'ArQbit Quantum AI',
  tagline: 'Evidence, Not Hype',
  email: 'arqbitofficial@gmail.com',
  secondaryEmails: [
    'manna.cseresearch08@gmail.com',
    'arqbit.technologies@gmail.com',
  ],
  phone: '+91 83340 52718',
  whatsapp: '918334052718',
  rdOffice:
    'Department of CSE, NIT Arunachal Pradesh, Jote, Papum Pare – 791113, India',
  researchRecord:
    '1 journal article & 1 conference paper published, 5 manuscripts under review, 1 granted German patent on a hybrid quantum-enhanced detection system; teaching at QUIKSTART X Winter School, RPTU Kaiserslautern, Germany (2025).',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Evidence Model', href: '/evidence' },
  { label: 'Programs', href: '/programs' },
  { label: 'Leadership', href: '/#leadership' },
  { label: 'Brochures', href: '/programs#documents' },
];

export const DRAWER_LINKS: NavLink[] = [
  { label: 'Home', href: '/', num: '00' },
  { label: 'About ArQbit', href: '/#about', num: '01' },
  { label: 'Capabilities', href: '/capabilities', num: '02' },
  { label: 'Evidence Model', href: '/evidence', num: '03' },
  { label: 'R2I Internship', href: '/programs#r2i-internship', num: '04' },
  { label: 'AI School', href: '/programs#school', num: '05' },
  { label: 'Leadership', href: '/#leadership', num: '06' },
  { label: 'Brochures', href: '/programs#documents', num: '07' },
  { label: 'Contact', href: '/contact', num: '08' },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: 'About ArQbit', href: '/#about' },
  { label: '9 Core Focus Areas', href: '/capabilities' },
  { label: 'Evidence Ladder', href: '/evidence' },
  { label: 'R2I AICTE Internship', href: '/programs#r2i-internship' },
  { label: 'Quantum AI School', href: '/programs#school' },
  { label: 'Contact Us', href: '/contact' },
];

export const PILLAR_CARDS: PillarCard[] = [
  {
    title: '9 Core Capabilities',
    description:
      'Quantum Computing, QML, Post-Quantum Cryptography, AI Chip Co-Design, Agentic AI, Robotics & Sustainable Engineering.',
    ctaLabel: 'Explore Capabilities',
    href: '/capabilities',
  },
  {
    title: 'Evidence Model',
    description:
      'Five gated milestones from tuned baselines and ablation-led QML to silicon-aware edge prototypes.',
    ctaLabel: 'View Evidence Ladder',
    href: '/evidence',
  },
  {
    title: 'Programs & School',
    description:
      'AICTE-aligned R2I Industrial Training & Internship, ArQbit Quantum AI School (LKG–12), and official brochures.',
    ctaLabel: 'Explore Programs',
    href: '/programs',
  },
  {
    title: 'Contact & R&D Office',
    description:
      'Connect with our research scientists for sponsored R&D sprints, partnerships, or internship cohorts.',
    ctaLabel: 'Get in Touch',
    href: '/contact',
  },
];

export const LEADERSHIP_TEAM: ScientistProfile[] = [
  {
    index: '01',
    name: 'Arun Manna',
    role: 'Founder & R&D Scientist',
    badge: 'Founder',
    badgeVariant: 'founder',
    credential: 'PhD Scholar, CSE, NIT Arunachal Pradesh.',
    bio: 'Quantum-AI research, strategic orchestration, computer vision, medical imaging & partner R&D architecture.',
    image: '/assets/images/arun.jpeg',
  },
  {
    index: '02',
    name: 'Alenrex Maity',
    role: 'Co-Founder & R&D Scientist',
    badge: 'Co-Founder',
    badgeVariant: 'cofounder',
    credential: 'PhD Scholar, Jadavpur University.',
    bio: 'Core R&D workstreams, Cryptography, AI/ML, algorithm-to-prototype translation & supervised cohorts.',
    image: '/assets/images/alenrex.jpeg',
  },
  {
    index: '03',
    name: 'Souvik Halder',
    role: 'Co-Founder & R&D Scientist',
    badge: 'Co-Founder',
    badgeVariant: 'cofounder',
    credential: 'PhD Scholar, Jadavpur University.',
    bio: 'Multimodal AI, Large Language Models (LLMs), RAG, computer vision & sensor fusion.',
    image: '/assets/images/souvik.jpeg',
  },
  {
    index: '04',
    name: 'Surajit Sarkar',
    role: 'R&D Scientist',
    badge: 'R&D Scientist',
    badgeVariant: 'scientist',
    credential: 'PhD Scholar, Jadavpur University.',
    bio: 'Computational modelling, AI/ML, Aerodynamics, Aircraft Design & Satellite Technology.',
    image: '/assets/images/surajit.jpeg',
  },
  {
    index: '05',
    name: 'Bijit Banerjee',
    role: 'R&D Scientist',
    badge: 'R&D Scientist',
    badgeVariant: 'scientist',
    credential: 'PhD Scholar with industry experience including Wipro Technologies.',
    bio: 'AI/ML, LLMs, Blockchain, Sustainable Engineering & enterprise-grade delivery.',
    monogram: 'BB',
  },
];

export const HERO_STATS = [
  { value: 9, suffix: '', label: 'Core Deep-Tech Focus Areas' },
  { value: 4, suffix: '', label: 'Gated Evidence Milestones' },
  { value: 5, suffix: '', label: 'Doctoral R&D Scientists' },
  { value: 24, suffix: ' mo', label: 'Lab-to-Fab Roadmap' },
] as const;

export const MARQUEE_PRIMARY = [
  { label: 'Quantum Computing', accent: false },
  { label: 'Quantum Machine Learning', accent: true },
  { label: 'Post-Quantum Cryptography', accent: false },
  { label: 'AI Chip Co-Design', accent: true },
  { label: 'Agentic AI & RAG', accent: false },
  { label: 'Robotics & Drones', accent: true },
  { label: 'Sustainable Engineering', accent: false },
] as const;

export const MARQUEE_EVIDENCE = [
  { label: 'Evidence, Not Hype', accent: false },
  { label: 'Tuned Baselines First', accent: true },
  { label: 'Ablation-Led QML', accent: false },
  { label: 'NIST FIPS 203 / 204 / 205', accent: true },
  { label: 'Human-in-the-Loop AI', accent: false },
  { label: 'Silicon-Aware Edge Models', accent: true },
] as const;
