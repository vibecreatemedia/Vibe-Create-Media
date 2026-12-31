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
  { label: "UGC", href: "/ugc" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
];

export const CLIENT_BRANDS = [
  { name: "All Works Immigration", industry: "Immigration & Visa Consultancy", slug: "digital-marketing-campaign" },
  { name: "Andaman Bliss", industry: "Travel & Hospitality", slug: "andaman-bliss" },
  { name: "ThinklyGold", industry: "Gold Investment Platform", slug: "thinklygold" },
  { name: "Room Hug", industry: "Hospitality & Stays", slug: "room-hug" },
  { name: "Story Buzz", industry: "Content Studio & Media", slug: "story-buzz" },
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
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "performance-marketing",
    number: "01",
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
    showcaseImage: {
      src: "/images/services/performance-marketing-overview.jpg",
      alt: "Vibe Create Media Performance Marketing framework covering Meta & Google Ads Management, Conversion Tracking & Attribution, A/B Testing Framework, and Funnel Optimization",
      eyebrow: "Framework Overview",
      heading: "How Our Full-Funnel Paid Acquisition System Works.",
      description:
        "Meta & Google Ads management, conversion tracking, structured A/B testing, and funnel optimization—unified into one transparent revenue engine.",
      badgeLabel: "VCM · Performance Marketing System",
      ctaLabel: "Launch Your Campaign",
    },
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
    showcaseImage: {
      src: "/images/services/branding-identity-overview.jpg",
      alt: "Vibe Create Media Branding & Identity system covering Brand Strategy & Positioning, Visual Identity Design, Brand Voice & Messaging, and Brand Guidelines",
      eyebrow: "Brand System Overview",
      heading: "Stronger Brand. Bigger Impact.",
      description:
        "Strategic positioning, distinctive visual identity, cohesive brand voice, and comprehensive guidelines—built to command trust across every touchpoint.",
      badgeLabel: "VCM · Branding & Identity System",
      ctaLabel: "Build Your Brand",
      aspectClass: "aspect-[16/9]",
    },
  },
  {
    slug: "ugc-video-creation",
    number: "03",
    title: "UGC Video Creation",
    shortDesc: "Scroll-stopping content that sells without looking like an ad.",
    fullDesc:
      "User-generated content outperforms traditional studio ads by up to 4x. We manage the entire pipeline from hook scripting and creator sourcing to production, editing, and multi-variant testing.",
    deliverables: [
      "UGC Strategy & Scripting",
      "Creator Sourcing & Management",
      "Video Production & Editing",
      "A/B Variations",
    ],
    timeline: "First batch delivery: 7–10 days. Ongoing: weekly sprints.",
    idealFor: "E-commerce, beauty, wellness, food, education, and local brands scaling paid social.",
    outcomes: [
      "Native-feeling hooks engineered for thumb-stop rate",
      "Multiple hook and CTA variations for paid testing",
      "End-to-end creator coordination without operational overhead",
    ],
  },
  {
    slug: "content-marketing",
    number: "04",
    title: "Content Marketing",
    shortDesc: "Content that ranks, converts, and compounds over time.",
    fullDesc:
      "Paid ads stop the moment you pause spend. Strategic content builds compounding organic authority, captures high-intent search demand, and nurtures buyers into inbound leads.",
    deliverables: [
      "SEO Content Strategy",
      "Blog & Article Writing",
      "Content Calendar Management",
      "Lead Magnet Creation",
    ],
    timeline: "SEO results: 3–6 months. Authority building: ongoing.",
    idealFor: "B2B, SaaS, fintech, and high-consideration service brands building long-term organic equity.",
    outcomes: [
      "Search-first editorial pillars mapped to buyer intent",
      "Conversion-ready articles and lead magnets",
      "Consistent publishing rhythm aligned with sales cycles",
    ],
    showcaseImage: {
      src: "/images/services/content-marketing-overview.jpg",
      alt: "Vibe Create Media Content Marketing system covering SEO Content Strategy, Blog & Article Writing, Content Calendar Management, and Lead Magnet Creation",
      eyebrow: "Content Engine Overview",
      heading: "Create. Rank. Grow.",
      description:
        "SEO content strategy, blog and article writing, editorial calendar management, and lead magnet creation—built to compound organic authority and inbound leads.",
      badgeLabel: "VCM · Content Marketing System",
      ctaLabel: "Start Creating Impact",
      aspectClass: "aspect-[3/2]",
    },
  },
  {
    slug: "social-media-marketing",
    number: "05",
    title: "Social Media Marketing",
    shortDesc: "Social presence that builds communities, not just followers.",
    fullDesc:
      "We replace random posting with platform-native storytelling, audience listening, and consistent publishing systems designed to build genuine brand affinity and inbound demand.",
    deliverables: [
      "Platform Strategy",
      "Content Creation & Scheduling",
      "Community Management",
      "Social Listening",
    ],
    timeline: "Engagement lift: 2–4 weeks. Community growth: 60–90 days.",
    idealFor: "Consumer brands, hospitality, creators, and modern service businesses.",
    outcomes: [
      "Platform-tailored formats across Instagram, LinkedIn, and YouTube",
      "Active community engagement and brand voice consistency",
      "Clear alignment between organic reach and business goals",
    ],
    showcaseImage: {
      src: "/images/services/social-media-marketing-overview.jpg",
      alt: "Vibe Create Media Social Media Marketing system covering Platform Strategy, Content Creation & Scheduling, Community Management, and Social Listening",
      eyebrow: "Social Growth Overview",
      heading: "Plan. Engage. Grow.",
      description:
        "Platform strategy, consistent content creation and scheduling, community management, and social listening—built to turn attention into loyal brand demand.",
      badgeLabel: "VCM · Social Media Marketing System",
      ctaLabel: "Grow Your Social Presence",
      aspectClass: "aspect-[3/2]",
    },
  },
  {
    slug: "website-development",
    number: "06",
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
    slug: "business-development",
    number: "07",
    title: "Business Development",
    shortDesc: "Strategic partnerships and growth channels you haven't thought of yet.",
    fullDesc:
      "Growth isn't limited to ad platforms. We help ambitious founders identify untapped revenue channels, structure strategic partnerships, and enter new markets with confidence.",
    deliverables: [
      "Growth Strategy",
      "Partnership Development",
      "Market Expansion",
      "Revenue Channel Identification",
    ],
    timeline: "Strategy: 2–3 weeks. Implementation: ongoing.",
    idealFor: "Founders and leadership teams looking to unlock B2B partnerships and new distribution.",
    outcomes: [
      "Structured outbound and partnership playbooks",
      "New revenue channel validation without bloated overhead",
      "Commercial positioning tailored to decision-makers",
    ],
    showcaseImage: {
      src: "/images/services/business-development-overview.jpg",
      alt: "Vibe Create Media Business Development system covering Growth Strategy, Partnership Development, Market Expansion, and Revenue Channel Identification",
      eyebrow: "Expansion Strategy Overview",
      heading: "Plan. Strategize. Expand.",
      description:
        "Growth strategy, partnership development, market expansion, and revenue channel identification—built to unlock scalable B2B and distribution opportunities.",
      badgeLabel: "VCM · Business Development System",
      ctaLabel: "Unlock New Growth Opportunities",
      aspectClass: "aspect-[3/2]",
    },
  },
  {
    slug: "video-editing-production",
    number: "08",
    title: "Video Editing & Production",
    shortDesc: "Professional video content that commands attention in a skip-happy world.",
    fullDesc:
      "From pacing and motion graphics to color grading and sound design, we craft high-retention video assets for reels, YouTube, brand films, and performance campaigns.",
    deliverables: [
      "Professional Video Editing",
      "Motion Graphics",
      "Color Grading",
      "Sound Design",
    ],
    timeline: "Single video: 3–5 days. Series: ongoing sprints.",
    idealFor: "Brands, studios, and founders producing recurring video series or campaign launches.",
    outcomes: [
      "Crisp storytelling paced for modern retention",
      "Cohesive motion typography and color treatment",
      "Platform-ready exports in vertical and widescreen ratios",
    ],
    showcaseImage: {
      src: "/images/services/video-editing-production-overview.jpg",
      alt: "Vibe Create Media Video Editing & Production pipeline covering Professional Video Editing, Motion Graphics, Color Grading, and Sound Design",
      eyebrow: "Production Pipeline Overview",
      heading: "Edit. Enhance. Inspire.",
      description:
        "Professional video editing, motion graphics, cinematic color grading, and crisp sound design—crafted for reels, YouTube, brand films, and paid campaigns.",
      badgeLabel: "VCM · Video Editing & Production",
      ctaLabel: "Create Impactful Videos",
      aspectClass: "aspect-[3/2]",
    },
  },
  {
    slug: "meta-ads-creatives",
    number: "09",
    title: "Meta Ads Creatives",
    shortDesc: "Ad creatives that break through the noise and force clicks.",
    fullDesc:
      "On Meta, creative is the targeting. We combine behavioral hooks, sharp copywriting, and rapid A/B iteration to keep ad fatigue low and acquisition efficiency high.",
    deliverables: [
      "Creative Strategy",
      "Ad Design & Copy",
      "A/B Testing",
      "Dynamic Creative Optimization",
    ],
    timeline: "Creative batch: 5–7 days. Optimization: ongoing.",
    idealFor: "Performance teams needing a reliable creative engine to fuel scaling ad budgets.",
    outcomes: [
      "Scroll-stopping static, carousel, and motion ad concepts",
      "Hypothesis-driven A/B creative testing sprints",
      "Faster winner discovery to sustain scaling budgets",
    ],
    showcaseImage: {
      src: "/images/services/meta-ads-creatives-overview.jpg",
      alt: "Vibe Create Media Meta Ads Creatives system covering Creative Strategy, Ad Design & Copy, A/B Testing, and Dynamic Creative Optimization",
      eyebrow: "Creative Testing Overview",
      heading: "Strategy. Creativity. Conversions.",
      description:
        "Creative strategy, persuasive ad design and copy, structured A/B testing, and dynamic creative optimization—built to keep ad fatigue low and acquisition efficiency high.",
      badgeLabel: "VCM · Meta Ads Creatives System",
      ctaLabel: "Create High-Performing Ads",
      aspectClass: "aspect-[3/2]",
    },
  },
  {
    slug: "whatsapp-automation",
    number: "10",
    title: "WhatsApp Automation",
    shortDesc: "Automated 24/7 lead capture, qualification, and customer support flows.",
    fullDesc:
      "Never lose a warm lead to slow follow-ups. We design and deploy automated 24/7 WhatsApp workflows that greet prospects, qualify intent, share catalogs or booking links, and route hot inquiries straight to your team.",
    deliverables: [
      "Automated Lead Qualification Flows",
      "24/7 Instant Inquiry Responses",
      "CRM & Webhook Integration",
      "Broadcast & Retention Sequences",
    ],
    timeline: "Setup & launch: 5–7 days. Optimization: ongoing.",
    idealFor: "Local businesses, D2C brands, hospitality, and service teams handling high inquiry volume.",
    outcomes: [
      "Instant sub-5-second response time 24/7",
      "Higher lead-to-call conversion without manual chasing",
      "Seamless handoff between automated triage and human closers",
    ],
    showcaseImage: {
      src: "/images/services/whatsapp-automation-overview.jpg",
      alt: "Vibe Create Media WhatsApp Automation system covering Automated Lead Qualification Flows, 24/7 Instant Inquiry Responses, CRM & Webhook Integration, and Broadcast & Retention Sequences",
      eyebrow: "Automation Workflow Overview",
      heading: "Respond Instantly. Convert 24/7.",
      description:
        "Automated lead qualification flows, instant 24/7 inquiry responses, CRM and webhook integrations, and broadcast retention sequences—built to turn WhatsApp chats into qualified pipeline.",
      badgeLabel: "VCM · WhatsApp Automation System",
      ctaLabel: "Automate Your WhatsApp",
      aspectClass: "aspect-[3/2]",
    },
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
    slug: "andaman-bliss",
    client: "Andaman Bliss",
    industry: "Travel & Hospitality",
    summary:
      "Turning a paradise destination into a bookable brand with performance marketing and stunning visuals.",
    challenge:
      "Travelers comparing dozens of tour operators needed an unmistakable reason to choose Andaman Bliss over generic aggregators.",
    approach:
      "We combined visual destination storytelling with full-funnel performance campaigns and optimized booking touchpoints.",
    deliverables: [
      "Performance Marketing",
      "Visual Creative Direction",
      "Social Media Storytelling",
      "Booking Funnel Optimization",
    ],
    coverImage: "/images/ugc/ugc-cover-1.png",
  },
  {
    slug: "thinklygold",
    client: "ThinklyGold",
    industry: "Fintech & Gold Investment",
    summary:
      "Building trust and driving inquiries for a premium gold investment platform through strategic content.",
    challenge:
      "Financial and gold investment products demand transparency, clarity, and credible education before users commit capital.",
    approach:
      "We developed trust-first content pillars, clear value communication, and structured inquiry flows designed for discerning investors.",
    deliverables: [
      "Content Marketing",
      "Brand Messaging & Positioning",
      "Digital Inquiry Funnels",
      "Creative Assets",
    ],
    coverImage: "/images/ugc/ugc-cover-2.jpg",
  },
  {
    slug: "room-hug",
    client: "Room Hug",
    industry: "Hospitality & Stays",
    summary:
      "From zero to fully booked—a hospitality brand's journey through performance marketing and social proof.",
    challenge:
      "Launching a hospitality brand from scratch requires rapid awareness, social proof, and direct booking momentum.",
    approach:
      "We deployed high-impact social creatives, local visibility systems, and conversion-driven paid campaigns focused on direct bookings.",
    deliverables: [
      "Performance Marketing",
      "Social Proof & UGC",
      "Social Media Marketing",
      "Meta Ads Creatives",
    ],
    coverImage: "/images/ugc/ugc-cover-4.jpg",
  },
  {
    slug: "story-buzz",
    client: "Story Buzz",
    industry: "Content Studio & Media",
    summary:
      "Amplifying a content studio's reach through UGC-first strategy and multi-platform growth systems.",
    challenge:
      "Standing out in a crowded media landscape requires consistent high-retention formats and disciplined distribution.",
    approach:
      "We engineered a UGC-first content engine and multi-platform distribution system built for repeatable audience growth.",
    deliverables: [
      "UGC Video Strategy",
      "Video Editing & Production",
      "Multi-Platform Distribution",
      "Audience Growth Systems",
    ],
    coverImage: "/images/ugc/ugc-cover-1.png",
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
