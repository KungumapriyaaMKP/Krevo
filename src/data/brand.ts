export interface PillarItem {
  index: string;
  id: 'branding' | 'promotion' | 'marketing';
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
}

export type ServiceId = 'smm' | 'ads' | 'seo' | 'content' | 'webdev';

export interface ServiceItem {
  index: string;
  id: ServiceId;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  outcomeStat: string;
  outcomeLabel: string;
}

export interface CaseStudyItem {
  id: string;
  index: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  challenge: string;
  execution: string;
  channels: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  year: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  duration: string;
  summary: string;
  outputs: string[];
}

export const AGENCY_INFO = {
  name: 'Krevo Media',
  role: 'Digital Marketing Agency',
  tagline: 'Brand • Grow • Engage',
  instagramUrl: 'http://instagram.com/krevo_media_/',
  instagramHandle: '@krevo_media_',
  email: 'hello@krevomedia.com',
  phones: ['93440 34026', '82206 72838'],
  whatsappNumber: '919344034026',
  location: 'Coimbatore',
};

export const CORE_PILLARS: PillarItem[] = [
  {
    index: '01',
    id: 'branding',
    title: 'Branding',
    subtitle: 'Identity Architecture',
    description:
      'We craft sharp visual systems, positioning frameworks, and category-defining verbal identities that make ambitious brands instantly recognizable.',
    deliverables: [
      'Visual Identity & Logo Systems',
      'Brand Positioning & Guidelines',
      'Creative Direction & Motion Rules',
    ],
    metricLabel: 'Brand Recall Lift',
    metricValue: '+240%',
  },
  {
    index: '02',
    id: 'promotion',
    title: 'Promotion',
    subtitle: 'Cultural Momentum',
    description:
      'High-velocity campaign production, creator ecosystems, and omnichannel launches engineered to turn passive scrollers into vocal brand advocates.',
    deliverables: [
      'Launch Campaigns & Reels Production',
      'Creator & Influencer Seeding',
      'Omnichannel Distribution Sprints',
    ],
    metricLabel: 'Avg. Campaign Reach',
    metricValue: '4.8M+',
  },
  {
    index: '03',
    id: 'marketing',
    title: 'Marketing',
    subtitle: 'Compounding Revenue',
    description:
      'Full-funnel acquisition engines uniting paid media, organic search authority, conversion copy, and custom web builds for measurable pipeline growth.',
    deliverables: [
      'Full-Funnel Acquisition Strategy',
      'Conversion Rate Optimization',
      'Attribution & Revenue Analytics',
    ],
    metricLabel: 'Client Blended ROAS',
    metricValue: '4.6x',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    index: '01',
    id: 'smm',
    code: 'SOC // 01',
    title: 'Social Media Marketing',
    shortTitle: 'SMM',
    tagline: 'Retention-first reels, community architecture, and editorial grids.',
    description:
      'We transform social feeds into high-retention media channels. From hook-engineered short-form video to cohesive grid direction and active community loops, every post builds cultural equity.',
    deliverables: [
      'Reels & Short-Form Video Production',
      'Monthly Editorial Calendar & Grid Curation',
      'Community Management & Creator Partnerships',
      'Real-Time Trend & Sentiment Reporting',
    ],
    outcomeStat: '+310%',
    outcomeLabel: 'Organic Engagement Growth',
  },
  {
    index: '02',
    id: 'ads',
    code: 'PRF // 02',
    title: 'Performance Ads',
    shortTitle: 'Ads',
    tagline: 'Precision Meta, Google, and YouTube campaigns built for scale.',
    description:
      'Data-disciplined media buying paired with relentless creative testing. We structure multi-stage acquisition and retargeting funnels that cut wasted spend and scale winning creatives fast.',
    deliverables: [
      'Meta, Google & YouTube Campaign Architecture',
      'Weekly Creative Testing Sprints & UGC Hooks',
      'Audience Segmentation & Retargeting Funnels',
      'Live CAC, CPA & ROAS Attribution Dashboards',
    ],
    outcomeStat: '4.9x',
    outcomeLabel: 'Peak Quarter Return on Ad Spend',
  },
  {
    index: '03',
    id: 'seo',
    code: 'ORG // 03',
    title: 'Search Engine Optimization',
    shortTitle: 'SEO',
    tagline: 'Technical authority and search dominance that compounds monthly.',
    description:
      'We engineer clean technical foundations, high-intent topic clusters, and authoritative digital PR signals so your brand captures buyer demand right when customers search.',
    deliverables: [
      'Technical Site Audits & Core Web Vitals Tuning',
      'Commercial-Intent Keyword & Topic Architecture',
      'On-Page Schema & Internal Link Engineering',
      'High-Authority Backlink & Digital PR Outreach',
    ],
    outcomeStat: '3.4x',
    outcomeLabel: 'Qualified Non-Brand Organic Traffic',
  },
  {
    index: '04',
    id: 'content',
    code: 'EDT // 04',
    title: 'Content Writing',
    shortTitle: 'Content Writing',
    tagline: 'Persuasive brand storytelling, scripts, and conversion copywriting.',
    description:
      'Words that move markets. Our editorial strategists craft sharp landing page narratives, high-retention reel scripts, SEO pillars, and email sequences rooted in buyer psychology.',
    deliverables: [
      'Website & Landing Page Conversion Copy',
      'Long-Form Authority Articles & Whitepapers',
      'Video Scripts, Ad Hooks & Campaign Taglines',
      'Lifecycle Email Sequences & Brand Voice Playbooks',
    ],
    outcomeStat: '+68%',
    outcomeLabel: 'Landing Page Conversion Lift',
  },
  {
    index: '05',
    id: 'webdev',
    code: 'WEB // 05',
    title: 'Website Development',
    shortTitle: 'Website Development',
    tagline: 'Bespoke 3D interactive web experiences engineered to convert.',
    description:
      'Beyond static templates. We design and engineer ultra-fast, tactile web platforms featuring WebGL 3D storytelling, parallax motion choreography, and frictionless conversion paths.',
    deliverables: [
      'Interactive WebGL & 3D Brand Experiences',
      'High-Converting Custom React & Next.js Builds',
      'Scroll Choreography & Motion Systems',
      'Speed, Accessibility & Analytics Instrumentation',
    ],
    outcomeStat: '98 / 100',
    outcomeLabel: 'Performance & Interaction Craft',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'veloce-atelier',
    index: '01',
    client: 'Veloce Performance',
    industry: 'D2C Footwear & Apparel',
    title: '3D Flagship Launch & Paid Social Scale',
    summary:
      'Rebuilt brand positioning, deployed a WebGL 3D product drop experience, and scaled Meta + Reels acquisition across three core markets.',
    challenge:
      'Rising customer acquisition costs and flat organic reach were throttling seasonal footwear drops despite strong product quality.',
    execution:
      'Krevo Media overhauled the visual identity, launched an interactive 3D drop site with sub-second transitions, and paired weekly UGC creative sprints with tiered retargeting.',
    channels: ['Branding', 'SMM', 'Ads', 'Website Development'],
    metrics: [
      { label: 'Blended ROAS', value: '5.2x' },
      { label: 'Drop Revenue Lift', value: '+215%' },
      { label: 'Site Conversion', value: '4.8%' },
    ],
    accentColor: '#DF542B',
    year: '2026',
  },
  {
    id: 'kinetix-cloud',
    index: '02',
    client: 'Kinetix Infrastructure',
    industry: 'B2B Cloud & AI Platform',
    title: 'Technical SEO Engine & Authority Content System',
    summary:
      'Transformed a developer-led product into an organic category leader through programmatic SEO hubs and conversion-driven editorial assets.',
    challenge:
      'Zero non-branded search visibility and high reliance on expensive outbound sales cycles for enterprise pipeline.',
    execution:
      'Our SEO and Content Writing squads architected 140+ technical comparison hubs, interactive architecture guides, and targeted Google Search demand capture.',
    channels: ['SEO', 'Content Writing', 'Ads', 'Marketing'],
    metrics: [
      { label: 'Organic Pipeline', value: '+380%' },
      { label: 'Top-3 Keywords', value: '190+' },
      { label: 'Demo Cost Drop', value: '-44%' },
    ],
    accentColor: '#F26438',
    year: '2026',
  },
  {
    id: 'solis-hospitality',
    index: '03',
    client: 'Solis Resorts & Spaces',
    industry: 'Luxury Hospitality',
    title: 'Cinematic Reels Engine & Direct Booking Web Rebuild',
    summary:
      'Replaced OTA dependency with a high-emotion brand identity, viral short-form video direction, and an immersive parallax booking portal.',
    challenge:
      'Over 65% of room bookings were arriving through third-party aggregators charging heavy commissions.',
    execution:
      'Krevo Media directed a full visual refresh, built a multi-plane parallax digital flagship, and executed hyper-targeted seasonal promotion sprints across Instagram.',
    channels: ['Branding', 'Promotion', 'SMM', 'Website Development'],
    metrics: [
      { label: 'Direct Bookings', value: '+165%' },
      { label: 'Reels Reach', value: '6.4M' },
      { label: 'Bounce Rate Drop', value: '-39%' },
    ],
    accentColor: '#DF542B',
    year: '2025',
  },
  {
    id: 'novapay-fintech',
    index: '04',
    client: 'NovaPay Studio',
    industry: 'Consumer Fintech',
    title: 'Full-Funnel GTM Launch Across Paid, Social & Copy',
    summary:
      'Orchestrated pre-launch hype, conversion copywriting, and multi-channel performance ads to onboard 85,000 waitlist users in 60 days.',
    challenge:
      'Entering a saturated fintech market required unmistakable differentiation and crystal-clear product trust on day one.',
    execution:
      'Combined sharp manifesto copywriting, high-velocity motion teasers, creator amplification, and paid acquisition optimization into one unified launch engine.',
    channels: ['Branding', 'Promotion', 'Ads', 'Content Writing'],
    metrics: [
      { label: 'Waitlist Signups', value: '85K+' },
      { label: 'Cost Per Install', value: '-51%' },
      { label: 'Viral Share Rate', value: '3.1x' },
    ],
    accentColor: '#F26438',
    year: '2025',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: '01',
    title: 'Audit & Positioning',
    duration: 'Week 01',
    summary:
      'We dissect your market, competitors, unit economics, and existing digital footprint to isolate high-leverage growth bottlenecks.',
    outputs: ['Category Gap Audit', 'ICP & Messaging Matrix'],
  },
  {
    step: '02',
    title: 'Creative & Technical Architecture',
    duration: 'Weeks 02 - 03',
    summary:
      'Brand systems, conversion copy, interactive web experiences, and campaign creative assets are engineered under one unified aesthetic.',
    outputs: ['3D & Web Prototyping', 'SEO & Tracking Stack'],
  },
  {
    step: '03',
    title: 'Omnichannel Launch',
    duration: 'Week 04',
    summary:
      'Synchronized rollout across SMM, paid media, search hubs, and creator promotions with live telemetry tracking every touchpoint.',
    outputs: ['Multi-Channel Activation', 'Live ROAS Telemetry'],
  },
  {
    step: '04',
    title: 'Compounding Scale',
    duration: 'Ongoing',
    summary:
      'Winning creatives are scaled aggressively while organic SEO, retention copy, and web CRO lower blended acquisition costs month over month.',
    outputs: ['Weekly Creative Sprints', 'Budget Reallocation'],
  },
];
