export const SITE = {
  name: "Vibe Create Media",
  shortName: "VCM",
  legalEntity: "SaaS Yaari OPC Private Limited",
  tagline: "Growth, Marketing & Branding Partner",
  url: "https://www.vibecreatemedia.com",
  email: "growth@vibecreatemedia.com",
  altEmail: "vibecreatemedia@gmail.com",
  phone: "+91 7020906559",
  phoneHref: "tel:+917020906559",
  whatsappUrl:
    "https://wa.me/917020906559?text=Hi%20Vibe%20Create%20Media%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  address:
    "SK Towers, Second Floor, Opposite Kayamkhane Petrol Pump, Ambajogai Road, Latur, India",
  copyrightYear: "2026",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
];

export interface ClientBrand {
  name: string;
  industry: string;
  slug?: string;
}

export const CLIENT_BRANDS: ClientBrand[] = [
  { name: "Mundada Interio", industry: "Furniture Manufacturing Retail Chain" },
  { name: "Guruganesh Sarees", industry: "Premium Clothing Retail Chain" },
  { name: "Water Science", industry: "Water Filter Solutions" },
  { name: "Marg Books", industry: "Billing Software" },
  { name: "Jenni.ai", industry: "AI Agent" },
  { name: "Gugale Hospital", industry: "Multispeciality Healthcare Industry" },
  { name: "Vision Hospital", industry: "Healthcare Industry" },
  { name: "Planet Healthcare", industry: "Healthcare Industry" },
  { name: "Come On Holidays", industry: "Travel Agency" },
  { name: "TDS", industry: "Educational Institute" },
  { name: "Andaman Bliss", industry: "Travel Agency" },
  { name: "Thinkly Gold", industry: "Media News Agency" },
  { name: "Story Buzz", industry: "Media News Agency" },
  { name: "All Works Immigration", industry: "Study Abroad Institute" },
  { name: "Grace Resillivia", industry: "Real Estate Project" },
  { name: "Hustle Deck", industry: "Co-working Space" },
  { name: "Just Start", industry: "Business Registration And Compliance Platform" },
  { name: "Med-X Code", industry: "Educational Institute" },
  { name: "Med-X Medical", industry: "Healthcare Industry" },
  { name: "Grand Sarovar Portico", industry: "Hospitality and Restaurant in Latur" },
  { name: "Jan-Seva Hospital Paithan", industry: "Healthcare" },
  { name: "Latur Dental Clinic", industry: "Dental Healthcare" },
  { name: "Joshi's Skin Clinic", industry: "Skin Healthcare" },
  { name: "Patil Ape Showroom", industry: "Automotive Industry" },
  { name: "Rudraksh Travel Latur", industry: "Travel Agency" },
  { name: "Gadekar Developers", industry: "Real Estate" },
  { name: "Ram-Krishna Residency", industry: "Real Estate" },
  { name: "Alert Box", industry: "Fintech Application" },
  { name: "Money Gram App", industry: "Fintech Application" },
  { name: "Ketki Oil", industry: "FMCG" },
];

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
  outcomes: string[];
  showcaseVideo?: {
    src: string;
    eyebrow: string;
    heading: string;
    description: string;
    highlights: string[];
    badgeLabel: string;
  };
  showcaseImage?: {
    src: string;
    alt: string;
    eyebrow: string;
    heading: string;
    description: string;
    badgeLabel: string;
    ctaLabel: string;
    aspectClass?: string;
  };
  studios?: {
    id: string;
    badge: string;
    name: string;
    location: string;
    description: string;
    highlights: string[];
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    shortDesc: "Full-funnel digital marketing systems that turn online attention into real business growth.",
    fullDesc:
      "We build integrated digital marketing campaigns combining social media, search visibility, content strategy, and paid media—designed around measurable revenue outcomes rather than vanity metrics.",
    deliverables: [
      "Full-Funnel Digital Strategy",
      "Social Media Marketing & Management",
      "Online Advertising Campaigns",
      "Analytics & Performance Reporting",
    ],
    timeline: "Strategy: 1–2 weeks. Ongoing monthly execution.",
    idealFor: "Ambitious local, D2C, and B2B businesses ready to scale visibility and inbound inquiries.",
    outcomes: [
      "Consistent multi-channel brand presence",
      "Qualified lead generation aligned to sales goals",
      "Transparent tracking across every marketing channel",
    ],
  },
  {
    slug: "branding-identity",
    number: "02",
    title: "Branding & Identity",
    shortDesc: "Brands that command attention and refuse to be forgotten.",
    fullDesc:
      "Before a prospect buys, they judge your credibility in seconds. We build strategic positioning, cohesive visual systems, and unmistakable brand voices that turn commodities into category leaders.",
    deliverables: [
      "Brand Strategy & Positioning",
      "Visual Identity Design",
      "Brand Voice & Messaging",
      "Brand Guidelines",
    ],
    timeline: "Brand strategy: 2 weeks. Full identity: 4–6 weeks.",
    idealFor: "New ventures launching with authority and established companies outgrowing an outdated look.",
    outcomes: [
      "Immediate perception shift across digital touchpoints",
      "Consistent typography, color, and messaging system",
      "Actionable brand guidelines for internal and agency teams",
    ],
  },
  {
    slug: "performance-marketing",
    number: "03",
    title: "Performance Marketing",
    shortDesc: "ROI-positive campaigns that turn ad spend into revenue machines.",
    fullDesc:
      "We architect full-funnel paid acquisition systems across Meta and Google Ads. Every rupee is tracked against pipeline and revenue—never vanity clicks or surface-level impressions.",
    deliverables: [
      "Meta & Google Ads Management",
      "Conversion Tracking & Attribution",
      "A/B Testing Framework",
      "Funnel Optimization",
    ],
    timeline: "Results visible in 2–4 weeks. Scaling phase: 60–90 days.",
    idealFor: "D2C brands, SaaS teams, and service businesses ready to scale predictable customer acquisition.",
    outcomes: [
      "Clear revenue attribution across every ad set",
      "Systematic creative & audience testing cadence",
      "Landing page & funnel alignment to lower CPA",
    ],
  },
  {
    slug: "gmb-seo-ai-optimization",
    number: "04",
    title: "GMB, SEO, & AI Optimization",
    shortDesc: "Dominate local search, organic rankings, and AI-driven discovery engines.",
    fullDesc:
      "We combine Google Business Profile optimization, technical & content SEO, and AI search optimization so customers find your brand first—whether they search on Google, Maps, or modern AI assistants.",
    deliverables: [
      "Google Business Profile (GMB) Optimization",
      "Technical & On-Page SEO Architecture",
      "AI Search & Generative Engine Optimization",
      "Local Citations & Review Growth Workflows",
    ],
    timeline: "GMB lift: 3–6 weeks. SEO & AI compounding: 3–6 months.",
    idealFor: "Local businesses, clinics, hospitality brands, and service providers winning high-intent search.",
    outcomes: [
      "Stronger local map-pack visibility and inbound calls",
      "Search-ready content & structured data for organic authority",
      "Higher discoverability across AI-powered answer engines",
    ],
  },
  {
    slug: "website-development",
    number: "05",
    title: "Website Development",
    shortDesc: "Websites that convert visitors into customers, not just look pretty.",
    fullDesc:
      "Your website is your highest-leverage salesperson. We engineer fast, responsive, SEO-architected websites and high-converting landing pages built to turn traffic into qualified inquiries.",
    deliverables: [
      "Conversion-optimized Design",
      "Responsive Development",
      "SEO Architecture",
      "Speed Optimization",
    ],
    timeline: "Landing page: 2 weeks. Full website: 6–8 weeks.",
    idealFor: "Businesses losing ad traffic to slow, dated, or confusing web experiences.",
    outcomes: [
      "Mobile-first responsive layouts with clear conversion paths",
      "Clean semantic HTML, metadata, and technical SEO foundations",
      "Fast load times engineered for Core Web Vitals",
    ],
    showcaseVideo: {
      src: "/images/Videos/website-dev-ad.mp4",
      eyebrow: "Watch In Action",
      heading: "See How We Turn Websites Into Revenue Engines.",
      description:
        "From sharp visual hierarchy to fast mobile performance, watch how our website development approach helps businesses stand out, earn instant trust, and convert visitors into inquiries.",
      highlights: [
        "Fast, mobile-first architecture tailored to your brand",
        "Conversion-focused layouts built for leads & sales",
        "SEO-ready structure with smooth interactive polish",
      ],
      badgeLabel: "VCM · Website Development Film",
    },
  },
  {
    slug: "automation",
    number: "06",
    title: "Automation",
    shortDesc: "AI workflows, WhatsApp automation, and CRM integrations that run 24/7.",
    fullDesc:
      "Never lose a warm lead to slow follow-ups or repetitive manual work. We engineer automated WhatsApp flows, CRM pipelines, webhook integrations, and AI-powered systems that qualify leads and streamline operations around the clock.",
    deliverables: [
      "WhatsApp Automation & 24/7 Lead Replies",
      "AI Workflow & LLM Integrations",
      "CRM, API & Webhook Connections",
      "Automated Follow-up & Retention Sequences",
    ],
    timeline: "Setup & launch: 5–10 days. Optimization: ongoing.",
    idealFor: "Local businesses, D2C brands, hospitality, and teams handling high daily inquiry volume.",
    outcomes: [
      "Instant sub-5-second response time 24/7",
      "Higher lead-to-call conversion without manual chasing",
      "Connected systems eliminating repetitive manual handoffs",
    ],
  },
  {
    slug: "podcast-studios",
    number: "07",
    title: "Podcast Studios",
    shortDesc: "Studio-grade podcast recording, multi-cam video production, and clip editing.",
    fullDesc:
      "Record broadcast-quality podcasts, founder interviews, and brand video series in our dedicated studio setups across Latur and Hadapsar—complete with acoustic treatment, lighting, multi-camera filming, and short-form social repurposing.",
    deliverables: [
      "Multi-Camera Video Podcast Recording",
      "Studio Audio Capture & Mixing",
      "Full Episode Editing & YouTube Packaging",
      "Short-Form Reels & Clip Repurposing",
    ],
    timeline: "Studio booking: on-demand. Edited episodes: 3–5 days.",
    idealFor: "Founders, educators, doctors, creators, and brands building authority through video podcasts.",
    outcomes: [
      "Crisp, studio-grade audio and cinema lighting",
      "One recording session turned into weeks of social content",
      "Effortless plug-and-play production across two locations",
    ],
    studios: [
      {
        id: "latur-podcast-studio",
        badge: "Studio 01 · Latur",
        name: "Latur Podcast Studio",
        location: "Latur, Maharashtra",
        description:
          "Our dedicated flagship studio environment in Latur built for founders, local leaders, creators, and healthcare or education professionals recording interviews, reels, and YouTube episodes.",
        highlights: [
          "Acoustic-treated recording environment with studio lighting",
          "Multi-camera framing tailored for YouTube and vertical reels",
          "Professional microphones and clean audio mixing",
          "Optional on-site direction, editing, and short-form clip packs",
        ],
      },
      {
        id: "hadapsar-podcast-studio",
        badge: "Studio 02 · Hadapsar",
        name: "Hadapsar Podcast Studio",
        location: "Hadapsar, Pune",
        description:
          "Our dedicated studio space in Hadapsar built for startups, agencies, founders, and creators across Pune looking for clean, modern sets and hassle-free video podcast production.",
        highlights: [
          "Modern studio backdrop engineered for high-authority brand content",
          "Multi-angle 4K camera setup with cinematic lighting control",
          "Broadcast-quality microphones for solo and guest conversations",
          "Turnkey post-production, thumbnails, and social distribution cuts",
        ],
      },
    ],
  },
  {
    slug: "content-creation",
    number: "08",
    title: "Content Creation",
    shortDesc: "Scroll-stopping reels, UGC videos, brand shoots, and performance creatives.",
    fullDesc:
      "We plan, script, shoot, and edit platform-native content built to stop the scroll and drive action. From high-retention short-form videos to graphic campaigns and ad creatives, every asset serves a clear brand goal.",
    deliverables: [
      "UGC & Short-Form Video Production",
      "Creative Scripting & Hook Strategy",
      "Video Editing, Motion Graphics & Color Grading",
      "Social Graphics & Ad Creative Packs",
    ],
    timeline: "First batch delivery: 7–10 days. Ongoing: weekly sprints.",
    idealFor: "Consumer brands, hospitality, startups, and founders scaling organic and paid social.",
    outcomes: [
      "Consistent studio-grade visual and video output",
      "Platform-native storytelling built for retention & saves",
      "Creative variations ready for testing across paid campaigns",
    ],
  },
  {
    slug: "offline-marketing",
    number: "09",
    title: "Offline Marketing",
    shortDesc: "High-impact physical branding, events, print campaigns, and local activations.",
    fullDesc:
      "Real-world visibility strengthens digital trust. We design and coordinate offline marketing initiatives—from retail branding and print collateral to outdoor campaigns, events, and QR-bridged activations that connect footfall directly to your online funnel.",
    deliverables: [
      "Print Collateral & Promotional Campaigns",
      "Outdoor, Retail & Event Branding",
      "Local Market Activations & Launch Strategy",
      "QR-to-Digital Tracking & VibeQR Integration",
    ],
    timeline: "Campaign design: 1–2 weeks. Execution by activation schedule.",
    idealFor: "Showrooms, hospitals, real estate projects, restaurants, retail chains, and local launches.",
    outcomes: [
      "Cohesive offline-to-online brand consistency",
      "Stronger local recall and showroom footfall",
      "Trackable QR bridges turning physical reach into digital leads",
    ],
  },
];

export interface IndustryItem {
  number: string;
  title: string;
  description: string;
  icon: "heart" | "building" | "utensils" | "graduation" | "plane" | "package";
}

export const INDUSTRIES: IndustryItem[] = [
  {
    number: "01",
    title: "Healthcare",
    description:
      "Patient-trust positioning, local GMB & SEO visibility, and inquiry-driven digital growth for hospitals, clinics, dental, and skin specialists.",
    icon: "heart",
  },
  {
    number: "02",
    title: "Real Estate",
    description:
      "Project branding, performance lead campaigns, and automated WhatsApp follow-ups that turn ad inquiries into qualified site visits.",
    icon: "building",
  },
  {
    number: "03",
    title: "Hospitality",
    description:
      "Visual storytelling, event promotions, social media presence, and direct-booking funnels for hotels, restaurants, and stays.",
    icon: "utensils",
  },
  {
    number: "04",
    title: "Educational Institutes",
    description:
      "Admission campaigns, high-converting landing pages, and engaging reel content built to grow enrollments consistently.",
    icon: "graduation",
  },
  {
    number: "05",
    title: "Travel Agencies",
    description:
      "Destination creatives, Meta & Google Ads acquisition, and streamlined inquiry pipelines for tour operators and travel brands.",
    icon: "plane",
  },
  {
    number: "06",
    title: "FMCG",
    description:
      "Scroll-stopping product content, brand identity systems, and full-funnel digital and offline campaigns for fast-moving consumer goods.",
    icon: "package",
  },
];

export const ADDITIONAL_CAPABILITIES = [
  {
    title: "SEO & Search Growth",
    badge: "Top #1 Rank",
    description:
      "Technical SEO, on-page architecture, and search-intent content engineered for compounding organic visibility.",
  },
  {
    title: "VibeQR & Smart Review QR",
    badge: "Smart Review QR",
    description:
      "QR-driven customer review collection, digital menus, NFC/digital v-cards, and loyalty workflows for local and hospitality businesses.",
  },
  {
    title: "WhatsApp Automation",
    badge: "Auto 24/7",
    description:
      "Automated 24/7 WhatsApp lead capture, qualification, and customer support flows that convert inquiries while you sleep.",
  },
  {
    title: "Google Business Profile Optimization",
    badge: "Local #1 Spot",
    description:
      "Local search dominance, profile optimization, and AI-assisted review workflows to capture high-intent nearby customers.",
  },
];

export interface UgcItem {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  videoSrc: string;
  description: string;
}

export const UGC_ITEMS: UgcItem[] = [
  {
    id: "mumbai-maya-nagari",
    title: "Mumbai Maya Nagari",
    category: "Brand Story",
    coverImage: "/images/ugc/ugc-cover-1.png",
    videoSrc: "/images/Videos/Recreate it.mp4",
    description:
      "Narrative-driven brand storytelling crafted to capture regional culture, emotion, and immediate viewer retention.",
  },
  {
    id: "hello-malik",
    title: "Hello Malik",
    category: "Behind The Scenes",
    coverImage: "/images/ugc/ugc-cover-2.jpg",
    videoSrc: "/images/Videos/fourth one.mp4",
    description:
      "Authentic behind-the-scenes creator format that builds human connection and lowers ad skepticism.",
  },
  {
    id: "different-faces",
    title: "Different Faces",
    category: "Local Business",
    coverImage: "/images/ugc/ugc-cover-3.jpg",
    videoSrc: "/images/Videos/fifth one.mp4",
    description:
      "Multi-perspective local business showcase designed to drive footfall, trust, and community recognition.",
  },
  {
    id: "chaya-kada",
    title: "Chaya Kada",
    category: "Storytelling",
    coverImage: "/images/ugc/ugc-cover-4.jpg",
    videoSrc: "/images/Videos/Arrow up ward.mp4",
    description:
      "High-retention vertical storytelling blending warm visual pacing with native social hooks.",
  },
];

export const UGC_CATEGORIES = [
  "Product Reviews",
  "Beauty & Skincare",
  "Health & Wellness",
  "Food & Grocery",
  "Fashion",
  "Education",
  "Travel",
  "Local Businesses",
];

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  coverImage: string;
  gallery?: { src: string; alt: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "digital-marketing-campaign",
    client: "Digital Marketing Campaign",
    industry: "Digital Marketing",
    summary:
      "Helping businesses grow through SEO, social media marketing and online advertising.",
    challenge:
      "Businesses competing online need consistent organic visibility, targeted acquisition, and strong social presence to turn attention into qualified leads.",
    approach:
      "We combined search engine optimization, high-intent Google Ads campaigns, and platform-native social media marketing into one cohesive growth system.",
    deliverables: [
      "SEO",
      "Google Ads",
      "Social Media Marketing",
    ],
    coverImage: "/images/campaigns/sarovar-new-year-2027.jpg",
    gallery: [
      {
        src: "/images/campaigns/sarovar-new-year-2027.jpg",
        alt: "Grand Sarovar Portico Latur — Family Fun New Year Event 2027 campaign creative",
      },
      {
        src: "/images/campaigns/technosoft-data-analysis.jpg",
        alt: "Technosoft Digital Space — Data Analysis Internship campaign creative",
      },
      {
        src: "/images/campaigns/technosoft-new-year-2027.jpg",
        alt: "Technosoft Digital Space — Happy New Year 2027 campaign creative",
      },
    ],
  },
  {
    slug: "performance-marketing-campaign",
    client: "Performance Marketing Campaign",
    industry: "Performance Marketing",
    summary:
      "ROI-focused paid acquisition systems across Meta and Google Ads designed to convert ad spend into measurable leads and sales.",
    challenge:
      "Many businesses burn ad budgets on unmeasured boosts and generic creatives without clear attribution or structured testing.",
    approach:
      "We build full-funnel paid campaigns backed by conversion tracking, systematic A/B creative testing, and landing page alignment to drive consistent, scalable results.",
    deliverables: [
      "Meta & Google Ads Management",
      "Conversion Tracking & Attribution",
      "A/B Creative Testing",
      "Funnel Optimization",
    ],
    coverImage: "/images/ugc/ugc-cover-2.jpg",
  },
  {
    slug: "website-development",
    client: "Website Development",
    industry: "Web & Digital Platforms",
    summary:
      "Fast, responsive, SEO-ready websites and high-converting landing pages engineered to turn visitors into customers.",
    challenge:
      "Outdated, slow, or cluttered websites leak hard-earned traffic and hurt brand credibility before a prospect ever reaches out.",
    approach:
      "We design and engineer modern, mobile-first websites with sharp visual hierarchy, fast load speeds, technical SEO foundations, and clear conversion journeys.",
    deliverables: [
      "Conversion-Optimized UI/UX",
      "Responsive Next.js Development",
      "SEO Architecture",
      "Speed & Performance Optimization",
    ],
    coverImage: "/images/ugc/ugc-cover-3.jpg",
  },
  {
    slug: "automation",
    client: "Automation",
    industry: "AI & Workflow Automation",
    summary:
      "Automated 24/7 WhatsApp flows, CRM integrations, and intelligent lead-qualification pipelines that eliminate manual follow-ups.",
    challenge:
      "Slow lead responses and repetitive manual tasks cause warm inquiries to go cold and drain team bandwidth.",
    approach:
      "We architect reliable automation systems using WhatsApp automation, webhooks, APIs, and AI-assisted workflows to respond instantly and route qualified leads cleanly.",
    deliverables: [
      "WhatsApp Automation Flows",
      "Lead Qualification & Routing",
      "CRM & Webhook Integrations",
      "AI Workflow Systems",
    ],
    coverImage: "/images/ugc/ugc-cover-4.jpg",
  },
  {
    slug: "podcast-studios",
    client: "Podcast Studios",
    industry: "Audio & Video Production",
    summary:
      "End-to-end podcast studio production, multi-camera recording, sound engineering, and short-form social repurposing.",
    challenge:
      "Founders and brands struggle to produce studio-grade conversations consistently and turn long-form recordings into daily social distribution.",
    approach:
      "We handle studio setup, lighting, multi-angle filming, crisp audio mixing, and bite-sized vertical clip edits tailored for YouTube, Instagram, and LinkedIn.",
    deliverables: [
      "Multi-Camera Studio Recording",
      "Audio Mixing & Mastering",
      "YouTube Episode Editing",
      "Short-Form Reel Repurposing",
    ],
    coverImage: "/images/ugc/ugc-cover-1.png",
  },
  {
    slug: "content-production",
    client: "Content Production",
    industry: "Creative & Media Production",
    summary:
      "Scroll-stopping reels, UGC videos, brand films, and campaign visuals crafted to earn attention and build lasting trust.",
    challenge:
      "Generic stock visuals and repetitive templates fail to stand out in crowded feeds where audiences decide in under a second.",
    approach:
      "We combine concept scripting, creator direction, crisp shooting, motion graphics, color grading, and sound design to ship cohesive, high-retention content.",
    deliverables: [
      "UGC & Reel Production",
      "Brand Film Direction",
      "Video Editing & Motion Graphics",
      "Color Grading & Sound Design",
    ],
    coverImage: "/images/ugc/ugc-cover-2.jpg",
  },
];

export const METHOD_STEPS = [
  {
    number: "01",
    phase: "Research",
    title: "Decode Before You Deploy",
    description:
      "We don't start with assumptions—we start with behavioral audits, competitive teardowns, and audience psychographic mapping. Before a single pixel moves, we've already decoded why your market buys, hesitates, and churns.",
    bullets: ["Behavioral audits", "Competitive teardowns", "Psychographic mapping"],
  },
  {
    number: "02",
    phase: "Strategy",
    title: "Engineer the Growth Path",
    description:
      "Research without strategy is just expensive curiosity. We engineer growth blueprints built on behavioral science—not best practices recycled from LinkedIn threads. Every tactic is tied to a metric, every metric to revenue.",
    bullets: ["Growth blueprints", "Revenue-linked KPIs", "Behavioral frameworks"],
  },
  {
    number: "03",
    phase: "Execution",
    title: "Ship, Measure, Compound",
    description:
      "Execution is where most agencies fold. We ship fast, measure relentlessly, and compound results through systematic iteration. No 'set it and forget it'—just continuous optimization that makes yesterday's results look like a warm-up.",
    bullets: ["Rapid shipping", "Continuous optimization", "Compounding results"],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Strategy Before Tactics",
    description:
      "We don't start with tools. We start with understanding your business, market, and customers. Then we build systems—not one-off campaigns.",
  },
  {
    number: "02",
    title: "Revenue-First Thinking",
    description:
      "Every creative, every campaign, every post is measured against one metric: did it generate revenue? Vanity metrics are for vanity agencies.",
  },
  {
    number: "03",
    title: "Full-Stack Growth",
    description:
      "Branding, performance, content, UGC, and development under one roof. No agency handoffs. No broken telephone. One team, one strategy.",
  },
  {
    number: "04",
    title: "Data-Driven Decisions",
    description:
      "We test, measure, iterate, and scale. No gut feelings. No 'we've always done it this way.' Every decision is backed by data.",
  },
  {
    number: "05",
    title: "Long-Term Partnerships",
    description:
      "Our 94% client retention rate isn't accidental. We build long-term partnerships, not short-term invoices. Your growth is our growth.",
  },
  {
    number: "06",
    title: "Speed of Execution",
    description:
      "While other agencies are scheduling meetings about meetings, we're already live and optimizing. Speed is a competitive advantage we take seriously.",
  },
];

export const VERIFIED_HIGHLIGHTS = [
  {
    label: "Client Retention Rate",
    value: 94,
    suffix: "%",
    caption: "Because results create loyalty, not contracts.",
  },
  {
    label: "Support Uptime",
    value: 99.99,
    suffix: "%",
    decimals: 2,
    caption: "Responsive WhatsApp & email support across campaigns.",
  },
  {
    label: "UGC Ad Outperformance",
    value: 4,
    suffix: "x",
    caption: "UGC creatives outperform traditional ads by up to 4x.",
  },
  {
    label: "Pan-India & Global Reach",
    statement: "Active",
    caption: "From startups at ₹0 revenue to established brands scaling past ₹100Cr.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Research",
    timeline: "30 minutes",
    description:
      "We learn your business, goals, and challenges. No sales pitch—just a genuine conversation about whether we're the right fit.",
  },
  {
    number: "02",
    title: "Strategy & Planning",
    timeline: "3–5 days",
    description:
      "We create a custom growth strategy with clear timelines, KPIs, and milestones. No fluff—just actionable plans.",
  },
  {
    number: "03",
    title: "Execution & Launch",
    timeline: "Week 1–2",
    description:
      "We hit the ground running. Campaigns go live, content gets created, and systems start working so you see momentum early.",
  },
  {
    number: "04",
    title: "Optimization & Growth",
    timeline: "Ongoing",
    description:
      "Data flows in, we optimize aggressively. What works gets scaled. What doesn't gets pivoted. Continuous improvement, compounding results.",
  },
];

export const COMPARISON_ROWS = [
  {
    category: "Strategy",
    typical: "Template strategies copy-pasted from last client",
    vcm: "Custom growth blueprints built on behavioral research",
  },
  {
    category: "Reporting",
    typical: "Monthly PDF reports no one reads",
    vcm: "Real-time dashboards with revenue attribution",
  },
  {
    category: "Creative",
    typical: "Stock visuals and generic copy",
    vcm: "Performance-engineered creative with A/B testing",
  },
  {
    category: "Pricing",
    typical: "Fixed retainers regardless of results",
    vcm: "Outcome-linked pricing with skin in the game",
  },
  {
    category: "Onboarding",
    typical: "Weeks of setup before anything ships",
    vcm: "First campaigns live in 7 days or less",
  },
  {
    category: "Optimization",
    typical: "Quarterly reviews after damage is done",
    vcm: "Continuous iteration with weekly sprint cycles",
  },
  {
    category: "Accountability",
    typical: "Vanity metrics that look good in decks",
    vcm: "Revenue metrics that look good in your bank account",
  },
  {
    category: "Growth Model",
    typical: "Linear—same effort, same results",
    vcm: "Compounding systems that scale exponentially",
  },
];

export const GROWTH_MAP = [
  {
    stage: "01",
    label: "Unaware",
    title: "You don't know what you don't know",
    description:
      "Most businesses don't realize they're leaving money on the table. That campaign that's 'doing okay'? It could be doing 3x. That brand that 'looks fine'? It's invisible to your ideal customer.",
  },
  {
    stage: "02",
    label: "Problem Aware",
    title: "Something's not working, but you can't name it",
    description:
      "You feel it—the plateau, the inconsistency, the growing suspicion that your competitors are outmaneuvering you digitally. Identifying the exact problem requires a diagnostic, not a guess.",
  },
  {
    stage: "03",
    label: "Solution Aware",
    title: "You know what you need, not who to trust",
    description:
      "You've read the case studies and understand the strategies, yet every agency claims the same things. We show you the framework before you sign anything. Transparency is our competitive advantage.",
  },
  {
    stage: "04",
    label: "Decision Ready",
    title: "You're ready. We're ready. Let's build.",
    description:
      "At this point, the only risk is inaction. Every day without a proper growth system is revenue your competitors are capturing. Book a call—we'll know within 15 minutes if we're a fit.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Dr. Aditya Fattepurkar",
    role: "Founder",
    bio: "The architect behind every growth strategy. Obsessed with data, driven by results, allergic to mediocrity.",
    image: "/images/team/founder.png",
  },
  {
    name: "Mrs. Shivani Fattepurkar",
    role: "CEO",
    bio: "Operational excellence meets creative vision. She ensures every project doesn't just launch—it lands.",
    image: "/images/team/ceo.png",
  },
  {
    name: "Prathviraj Jadhav",
    role: "Growth Lead",
    bio: "Turns ad spend into revenue machines. If he can't scale it, it probably doesn't exist.",
    image: "/images/team/prathviraj.png",
  },
  {
    name: "Ram Shingne",
    role: "Designer",
    bio: "Pixel-perfect obsessed. Every design he touches doesn't just look good—it converts.",
    image: "/images/team/ram.png",
  },
  {
    name: "Harish Lonkar",
    role: "Videographer",
    bio: "Frames stories that stop the scroll. His videos don't just get views—they get saved.",
    image: "/images/team/harsh.png",
  },
  {
    name: "Ritika",
    role: "Social Media Manager",
    bio: "She doesn't just manage feeds—she engineers virality. Every post has a purpose.",
    image: "/images/team/ritika.png",
  },
  {
    name: "Gajanan Bhakde",
    role: "Full Stack & AI Automation Developer",
    bio: "Builds scalable web applications and intelligent AI automation workflows that power modern digital growth systems.",
    image: "/images/team/gajanan.jpg",
  },
  {
    name: "Anisha Rubde",
    role: "Web Developer",
    bio: "Crafts fast, responsive web experiences with clean code and conversion-focused engineering.",
    image: "/images/team/anisha.jpg",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Vibe Create Media didn't just run our ads—they rebuilt our entire growth engine. 3x revenue in 90 days.",
    name: "Arjun M.",
    role: "Founder, D2C Brand",
  },
  {
    quote:
      "Their UGC videos outperformed every creative our in-house team made. By a lot. We've never looked back.",
    name: "Priya S.",
    role: "Marketing Head, SaaS Startup",
  },
  {
    quote:
      "Finally, an agency that talks in revenue, not impressions. The clarity alone was worth the investment.",
    name: "Rohan K.",
    role: "CEO, E-commerce Platform",
  },
  {
    quote:
      "They turned our brand from 'just another option' to 'the only logical choice' in our category. Powerful stuff.",
    name: "Meera T.",
    role: "Co-founder, Health Tech",
  },
];

export interface InsightArticle {
  slug: string;
  category: string;
  readTime: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  coverImage: string;
  sections: { heading: string; body: string[] }[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "why-most-digital-marketing-agencies-fail",
    category: "Research",
    readTime: "8 min",
    publishedAt: "Feb 2026",
    title: "Why Most Digital Marketing Agencies Fail (And How to Spot the Ones That Don't)",
    excerpt:
      "90% of agencies deliver vanity metrics. Here's the framework to identify the 10% that actually move revenue needles.",
    coverImage: "/images/ugc/ugc-cover-1.png",
    sections: [
      {
        heading: "The Vanity Metric Trap",
        body: [
          "Most agency decks look impressive on the surface: rising impressions, cheaper clicks, and colorful charts. Yet when founders check their bank account or qualified pipeline, nothing has moved.",
          "The root cause is structural. Agencies that sell hours or generic retainers optimize for deliverables—a fixed number of posts, blogs, or ad sets—rather than commercial outcomes.",
        ],
      },
      {
        heading: "What the Top 10% Do Differently",
        body: [
          "Revenue-first partners start with behavioral research and unit economics before touching an ad manager. They audit where prospects hesitate, why leads drop off, and how messaging aligns with real buyer objections.",
          "Instead of hiding behind monthly PDFs, they track attribution, test hypotheses in weekly sprints, and kill underperforming creatives ruthlessly.",
        ],
      },
      {
        heading: "Questions to Ask Before Signing",
        body: [
          "Ask how they connect creative testing to revenue, what their first 14 days look like, and how quickly they iterate when a hypothesis fails. Clear, unscripted answers separate growth partners from vendors.",
        ],
      },
    ],
  },
  {
    slug: "ugc-video-roi-framework",
    category: "Consulting",
    readTime: "12 min",
    publishedAt: "Feb 2026",
    title: "The UGC Video ROI Framework: How to 4x Your Ad Performance",
    excerpt:
      "User-generated content doesn't just perform better—it's mathematically superior. Here's the data-backed framework we use for every client.",
    coverImage: "/images/ugc/ugc-cover-2.jpg",
    sections: [
      {
        heading: "Why Native Formats Beat Polished Studio Ads",
        body: [
          "Modern feeds train users to scroll past anything that looks like a traditional commercial within half a second. UGC blends into the native feed rhythm while delivering structured persuasion.",
          "When paired with strong opening hooks and authentic creator delivery, UGC consistently outperforms studio ads by up to 4x on click-through and conversion efficiency.",
        ],
      },
      {
        heading: "The 3-Part Modular Script Architecture",
        body: [
          "Every high-converting UGC asset is built modularly: a 3-second pattern-interrupt hook, a relatable problem-agitation bridge, and a proof-backed call to action.",
          "By filming 3 hooks per body, brands can run structured A/B tests without reshooting entire campaigns.",
        ],
      },
    ],
  },
  {
    slug: "2026-performance-marketing-playbook",
    category: "Education",
    readTime: "15 min",
    publishedAt: "Jan 2026",
    title: "The 2026 Performance Marketing Playbook: What Actually Works Now",
    excerpt:
      "Forget what worked last year. The rules have changed. Here's what's generating actual ROI in the current landscape.",
    coverImage: "/images/ugc/ugc-cover-3.jpg",
    sections: [
      {
        heading: "Creative Is the New Targeting",
        body: [
          "Ad platforms have automated micro-targeting. Your competitive edge now lives in creative velocity, angle diversity, and post-click landing page clarity.",
        ],
      },
      {
        heading: "Full-Funnel Attribution & Speed",
        body: [
          "Winning teams pair clean server-side conversion tracking with rapid weekly creative sprints. Speed of learning compounds faster than budget size alone.",
        ],
      },
    ],
  },
  {
    slug: "5-branding-mistakes-killing-growth",
    category: "Promotional",
    readTime: "6 min",
    publishedAt: "Jan 2026",
    title: "5 Branding Mistakes That Are Quietly Killing Your Growth",
    excerpt:
      "Your brand might be the reason your marketing isn't working. Here are the silent growth killers most founders never notice.",
    coverImage: "/images/ugc/ugc-cover-4.jpg",
    sections: [
      {
        heading: "Inconsistency Across Touchpoints",
        body: [
          "When your ad promises a premium experience but your landing page looks generic, conversion rates collapse. Trust is built through visual and verbal consistency.",
        ],
      },
      {
        heading: "Sounding Like Everyone Else",
        body: [
          "Generic claims like 'best quality' and 'customer-first' make your brand invisible. Sharp positioning names a specific audience, a specific problem, and a clear point of view.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-creative-system-10l-month",
    category: "Consulting",
    readTime: "10 min",
    publishedAt: "Jan 2026",
    title: "The Meta Ads Creative System That Scales to ₹10L+/month",
    excerpt:
      "We've spent crores testing creative frameworks. This is the exact system we use to scale ad accounts profitably.",
    coverImage: "/images/ugc/ugc-cover-2.jpg",
    sections: [
      {
        heading: "Separating Testing from Scaling",
        body: [
          "Never mix unproven creative experiments into your primary scaling campaigns. Use a dedicated testing sandbox to validate hooks, angles, and formats before graduating winners.",
        ],
      },
      {
        heading: "Weekly Creative Sprints",
        body: [
          "Ad fatigue hits fast at scale. A predictable weekly cadence of fresh UGC, static comparison cards, and founder-led explainers keeps CPAs stable as spend climbs.",
        ],
      },
    ],
  },
  {
    slug: "business-development-playbook-beyond-cold-outreach",
    category: "Education",
    readTime: "11 min",
    publishedAt: "Dec 2025",
    title: "The Business Development Playbook: Beyond Cold Outreach",
    excerpt:
      "Cold DMs are dead. Here's how strategic business development actually works in 2026—and why most companies are doing it wrong.",
    coverImage: "/images/ugc/ugc-cover-3.jpg",
    sections: [
      {
        heading: "From Volume Spam to Strategic Value",
        body: [
          "Automated cold outreach has flooded every inbox. Modern business development wins through sharp market positioning, warm ecosystem partnerships, and proof-led conversations.",
        ],
      },
      {
        heading: "Building Repeatable Partnership Channels",
        body: [
          "Identify complementary businesses serving your exact buyer, co-create value, and build structured referral and channel agreements that compound over time.",
        ],
      },
    ],
  },
];

export const FAQS = [
  {
    q: "What makes Vibe Create Media different from every other agency?",
    a: "Most agencies sell hours. We sell outcomes. Our strategies are built on research frameworks, not guesswork. We don't do 'best practices'—we do 'what works for your specific business.' Also, we actually return calls. That alone puts us in the top 1%.",
  },
  {
    q: "How quickly can I expect results?",
    a: "Depends on what 'results' means to you. Performance marketing? You'll see movement in 2–4 weeks. SEO? 3–6 months of compounding growth. Branding? Immediate perception shift. We set realistic timelines because false promises are for agencies that churn clients, not retain them.",
  },
  {
    q: "Do you work with startups or only established brands?",
    a: "Both. We've built growth systems for brands at ₹0 revenue and scaled brands past ₹100Cr. The difference is strategy—and that's what we do best. If you're ambitious and willing to invest in growth, we're the right partner regardless of your current stage.",
  },
  {
    q: "What's your pricing like?",
    a: "We're not the cheapest, and we're proud of that. Cheap agencies cost you more in wasted ad spend and missed revenue. Our pricing reflects the value we create. We'll share exact numbers on a call because context matters more than price tags.",
  },
  {
    q: "How do you measure success?",
    a: "Revenue. Not impressions, not reach, not 'brand awareness.' We track metrics that actually impact your bank account. Every campaign, every creative, every strategy is tied to a business outcome. If it doesn't move revenue, we don't do it.",
  },
  {
    q: "What if it doesn't work?",
    a: "Then we figure out why, pivot, and try again fast. We don't disappear when things get hard. Our retention rate is 94% because we treat problems as puzzles, not lost causes.",
  },
  {
    q: "Do you offer UGC video production?",
    a: "It's one of our superpowers. UGC videos outperform traditional ads by up to 4x. We handle the entire pipeline—strategy, creator sourcing, production, editing, and performance optimization. Scroll-stopping content that doesn't look like an ad but converts like one.",
  },
  {
    q: "Can I work with you if I'm not in India?",
    a: "Absolutely. We work with brands globally. Time zones are a scheduling problem, not a business problem. Our communication systems and project management make remote collaboration seamless. We've never let geography limit growth.",
  },
];

export const CAREER_ROLES = [
  {
    title: "Growth Strategist",
    type: "Full-time · Latur / Remote",
    summary:
      "Own full-funnel performance marketing, behavioral audits, and revenue-linked growth roadmaps for ambitious brands.",
  },
  {
    title: "Content Writer",
    type: "Full-time · Latur / Remote",
    summary:
      "Craft high-converting ad copy, SEO articles, landing page messaging, and UGC scripts rooted in buyer psychology.",
  },
  {
    title: "Video Editor",
    type: "Full-time · Latur / Hybrid",
    summary:
      "Edit high-retention reels, UGC variations, motion graphics, and brand films engineered to stop the scroll.",
  },
  {
    title: "Social Media Executive",
    type: "Full-time · Latur / Hybrid",
    summary:
      "Manage content calendars, community engagement, trend spotting, and platform-native distribution.",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time · Latur / Remote",
    summary:
      "Design conversion-focused websites, brand identities, and editorial visual systems that elevate client perception.",
  },
  {
    title: "Other / General Application",
    type: "Open Role",
    summary:
      "Think you can add outsized value to Vibe Create Media? Pitch your craft and show us what you've built.",
  },
];

export interface FeaturedCareerPosition {
  id: string;
  title: string;
  department: string;
  status: string;
  type: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export const NEW_OPEN_POSITIONS: FeaturedCareerPosition[] = [
  {
    id: "web-developer",
    title: "Web Developer",
    department: "Technology",
    status: "Open Position",
    type: "Full-time · Latur / Remote",
    description:
      "Build fast, scalable, conversion-focused web applications and client websites that power Vibe Create Media's digital growth systems. You will collaborate closely with designers and strategists to turn editorial concepts into clean, production-ready code.",
    responsibilities: [
      "Develop responsive, accessible web interfaces and landing pages using React.js and Next.js.",
      "Write clean, semantic HTML, modern CSS, and maintainable JavaScript across client and internal projects.",
      "Build and integrate Node.js backend endpoints, third-party APIs, and form/automation workflows.",
      "Optimize site performance, Core Web Vitals, technical SEO foundations, and mobile responsiveness.",
      "Collaborate through Git and GitHub using pull requests, code reviews, and clean version control practices.",
    ],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "ai-automation-specialist",
    title: "AI Automation Specialist",
    department: "AI & Automation",
    status: "Open Position",
    type: "Full-time · Latur / Remote",
    description:
      "Design, build, and maintain intelligent workflow automations and AI-powered systems that streamline client operations, lead qualification, and marketing execution. You will turn manual processes into reliable, measurable automated pipelines.",
    responsibilities: [
      "Architect end-to-end automation workflows across n8n, Make, and Zapier for internal and client teams.",
      "Integrate LLM APIs and modern AI tools into lead capture, content ops, reporting, and WhatsApp/CRM pipelines.",
      "Develop custom scripts and connectors using Python or JavaScript to handle complex data transformations.",
      "Configure, debug, and monitor REST API integrations and webhooks for high uptime and error resilience.",
      "Document workflows clearly and continuously optimize automations for speed, cost efficiency, and reliability.",
    ],
    skills: [
      "AI tools",
      "LLM APIs",
      "n8n",
      "Make",
      "Zapier",
      "Python/JavaScript",
      "API integrations",
      "webhooks",
    ],
  },
];

export const BUDGET_RANGES = [
  "Under ₹50,000 / month",
  "₹50,000 – ₹1,50,000 / month",
  "₹1,50,000 – ₹3,00,000 / month",
  "₹3,00,000+ / month",
  "One-time Project / Branding / Website",
];
