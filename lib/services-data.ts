export type ServiceIconName =
  | "megaphone"
  | "code"
  | "calendar"
  | "camera"
  | "compass";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  icon: ServiceIconName;
  accent: "saffron" | "navy" | "green";
  highlights: string[];
  deliverables: {
    title: string;
    detail: string;
  }[];
  process: {
    step: string;
    title: string;
    detail: string;
  }[];
  idealFor: string[];
  seoKeywords: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "digital-marketing-and-branding",
    title: "Digital Marketing & Branding",
    shortTitle: "Marketing & Branding",
    tagline: "Turn attention into affinity, and clicks into loyal customers.",
    summary:
      "360° marketing solutions that scale your brand to new heights — campaigns, brand identity, SEO, social, and performance media for Indian & global markets.",
    description:
      "At DIL (Digital India Line), we build brands people remember and campaigns that measurably grow revenue. From visual identity systems and brand positioning to search engine optimization, high-ROAS paid media, and viral social content, our strategists and creatives align every touchpoint.",
    icon: "megaphone",
    accent: "saffron",
    highlights: [
      "Brand Identity, Logos & Visual Systems",
      "SEO, Content Marketing & Organic Growth",
      "Performance Ads (Meta, Google & LinkedIn)",
      "Social Media Management & Creator Campaigns",
    ],
    deliverables: [
      {
        title: "Brand Strategy & Visual Identity",
        detail:
          "Positioning, naming, typography, color systems, packaging, and comprehensive brand guidelines.",
      },
      {
        title: "Search Engine Optimization (SEO)",
        detail:
          "Technical audits, keyword architecture, on-page optimization, and authority-building content.",
      },
      {
        title: "Performance & Paid Media",
        detail:
          "Data-backed ad campaigns across Google Search, YouTube, Meta, and LinkedIn with transparent ROI.",
      },
      {
        title: "Social Media & Campaign Creative",
        detail:
          "Always-on content calendars, short-form reels, copywriting, and community management.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Brand & Market Audit",
        detail:
          "Deep-dive into your audience, competitors, and growth bottlenecks.",
      },
      {
        step: "02",
        title: "Creative & Channel Strategy",
        detail:
          "Craft messaging, visual direction, and a high-leverage channel mix.",
      },
      {
        step: "03",
        title: "Launch & Iterate",
        detail:
          "Deploy campaigns, A/B test creatives, and optimize funnels weekly.",
      },
    ],
    idealFor: [
      "D2C & Retail Brands",
      "Startups & SaaS Companies",
      "Hospitality & Lifestyle Businesses",
      "Enterprises Refreshing Their Identity",
    ],
    seoKeywords: [
      "digital marketing agency India",
      "branding agency",
      "SEO services",
      "social media marketing",
      "performance marketing",
    ],
  },
  {
    slug: "web-and-software-development",
    title: "Web & IT Solutions",
    shortTitle: "Web & IT Solutions",
    tagline:
      "Reliable, scalable software and end-to-end IT solutions built for speed.",
    summary:
      "Complete IT services — custom websites, web & mobile apps, enterprise software, cloud infrastructure, API integrations, UI/UX design, and ongoing technical support.",
    description:
      "We are DIL (Digital India Line) — your full-stack technology partner. Whether you need a lightning-fast marketing website, a custom SaaS platform, mobile applications, ERP/CRM automation, cloud migration, or dedicated IT maintenance, our engineering team delivers clean, secure, production-ready systems.",
    icon: "code",
    accent: "navy",
    highlights: [
      "Custom Websites & E-Commerce Solutions",
      "Web, iOS, Android & Native App Development",
      "Cloud, DevOps, APIs & Enterprise IT",
      "UI/UX Design, QA Testing & 24/7 Maintenance",
    ],
    deliverables: [
      {
        title: "Websites & Web Applications",
        detail:
          "SEO-first static sites, Next.js platforms, e-commerce storefronts, and interactive portals.",
      },
      {
        title: "Mobile & Cross-Platform Apps",
        detail:
          "Smooth, native-feel iOS and Android applications backed by resilient APIs.",
      },
      {
        title: "Enterprise Software & Automation",
        detail:
          "Custom CRMs, ERPs, inventory systems, workflow automation, and third-party integrations.",
      },
      {
        title: "Cloud, DevOps & Managed IT",
        detail:
          "Cloud architecture, CI/CD pipelines, security hardening, performance tuning, and SLA support.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Understand & Plan",
        detail:
          "We learn how your business works, define what you need, and map out the website, app, or IT setup.",
      },
      {
        step: "02",
        title: "Design & Build",
        detail:
          "We design and develop in short cycles, test as we go, and share progress so you can review it early.",
      },
      {
        step: "03",
        title: "Launch & Support",
        detail:
          "We go live smoothly, keep everything monitored and secure, and stay on hand for ongoing IT support.",
      },
    ],
    idealFor: [
      "Growing SMEs & Enterprises",
      "Tech Startups & Founders",
      "E-Commerce & Retail Operations",
      "Organizations Modernizing Legacy IT",
    ],
    seoKeywords: [
      "web development company India",
      "software development",
      "IT services",
      "mobile app development",
      "cloud and DevOps",
    ],
  },
  {
    slug: "event-management",
    title: "Event Management",
    shortTitle: "Event Management",
    tagline:
      "Unforgettable experiences orchestrated down to the finest detail.",
    summary:
      "From corporate summits, product launches, and cultural festivals to birthdays and private parties of every kind — planned, designed, and executed seamlessly.",
    description:
      "Great events feel effortless because every cue behind the scenes is engineered with precision. DIL handles concept design, venue scouting, stage & AV production, artist & speaker coordination, guest hospitality, and on-ground operations across India.",
    icon: "calendar",
    accent: "saffron",
    highlights: [
      "Corporate Conferences, Offsites & Summits",
      "Birthdays, Private Parties & Celebrations",
      "Stage Design, Lighting, Sound & AV Production",
      "End-to-End Guest Hospitality & Logistics",
    ],
    deliverables: [
      {
        title: "Corporate & MICE Events",
        detail:
          "Annual general meetings, leadership summits, dealer meets, and award nights.",
      },
      {
        title: "Brand Activations & Launches",
        detail:
          "High-impact pop-ups, mall activations, press previews, and experiential booths.",
      },
      {
        title: "Production & Stagecraft",
        detail:
          "3D stage design, LED walls, concert-grade audio, lighting rigs, and live streaming.",
      },
      {
        title: "Hospitality & On-Ground Ops",
        detail:
          "VIP management, registrations, travel desks, vendor coordination, and show-calling.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Concept & Blueprint",
        detail:
          "Theme ideation, budgeting, venue shortlisting, and 3D spatial layouts.",
      },
      {
        step: "02",
        title: "Pre-Production",
        detail:
          "Vendor lock-ins, fabrication, talent booking, and run-of-show scripting.",
      },
      {
        step: "03",
        title: "Showtime Execution",
        detail:
          "On-site command team managing every minute from setup to teardown.",
      },
    ],
    idealFor: [
      "Corporate Teams & HR Leaders",
      "Consumer Brands & Agencies",
      "Trade Associations & Institutions",
      "Private & Luxury Celebrations",
    ],
    seoKeywords: [
      "event management company India",
      "corporate event planner",
      "product launch events",
      "brand activations",
      "MICE events",
    ],
  },
  {
    slug: "photography-and-videography",
    title: "Photography & Videography",
    shortTitle: "Photo & Video Production",
    tagline:
      "Cinematic visuals that make your brand and moments impossible to ignore.",
    summary:
      "From weddings and personal celebrations to brand films, product shoots, aerial drone cinematography, and social-first videos — every moment captured beautifully.",
    description:
      "Visual storytelling sits at the heart of modern communication. Our in-house directors, cinematographers, photographers, and editors craft studio-grade imagery and 4K/6K films tailored for campaigns, websites, events, and destinations.",
    icon: "camera",
    accent: "navy",
    highlights: [
      "Brand Films, Ad Commercials & Documentaries",
      "Product, Fashion & Architectural Photography",
      "Weddings, Pre-Weddings & Personal Events",
      "Aerial Drone Shoots & Color-Graded Post",
    ],
    deliverables: [
      {
        title: "Commercial & Brand Films",
        detail:
          "Script-to-screen ad films, founder stories, corporate profiles, and testimonial series.",
      },
      {
        title: "Studio & Lifestyle Photography",
        detail:
          "E-commerce product catalogs, editorial lookbooks, food, real estate, and executive portraits.",
      },
      {
        title: "Event & Live Coverage",
        detail:
          "Multi-cam shoots, same-day highlight edits, keynote recordings, and candid photography.",
      },
      {
        title: "Post-Production & Motion Graphics",
        detail:
          "Editing, sound design, DI color grading, 2D/3D titles, and multi-aspect social cuts.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Storyboard & Pre-Prod",
        detail:
          "Moodboards, shot lists, location scouting, casting, and gear prep.",
      },
      {
        step: "02",
        title: "Production Shoot",
        detail:
          "Cinema cameras, studio lighting, gimbal & licensed drone operation.",
      },
      {
        step: "03",
        title: "Edit & Master Delivery",
        detail:
          "Color-graded masters and ready-to-publish web & social formats.",
      },
    ],
    idealFor: [
      "E-Commerce & Consumer Brands",
      "Real Estate & Hospitality",
      "Event Organizers & Corporates",
      "Creators & Travel Destinations",
    ],
    seoKeywords: [
      "photography and videography India",
      "commercial video production",
      "product photography",
      "event videography",
      "corporate film makers",
    ],
  },
  {
    slug: "travel-and-tourism",
    title: "Travel & Tourism",
    shortTitle: "Travel & Trip Planning",
    tagline:
      "Thoughtful trip planning and seamless journeys across India & beyond.",
    summary:
      "Bespoke trip planning, curated holiday itineraries, corporate offsites, group tours, handpicked stays, and end-to-end travel logistics — backed by 24/7 concierge care.",
    description:
      "Whether it is a soul-refreshing family getaway, a cultural expedition through India, a honeymoon, or a 200-person corporate retreat, DIL's Travel & Tourism desk handles every detail. From personalized Trip Planning and route optimization to stays, transfers, and local experiences, you simply pack and enjoy.",
    icon: "compass",
    accent: "green",
    highlights: [
      "Custom Trip Planning & Day-by-Day Itineraries",
      "Domestic & International Holiday Packages",
      "Corporate Retreats, Offsites & Group Tours",
      "Hotels, Flights, Transfers & 24/7 Concierge",
    ],
    deliverables: [
      {
        title: "Bespoke Trip Planning",
        detail:
          "Tailor-made itineraries crafted around your pace, budget, interests, and travel dates.",
      },
      {
        title: "Corporate Offsites & MICE Travel",
        detail:
          "Team retreats, incentive trips, resort buyouts, and conference travel logistics.",
      },
      {
        title: "Curated India & Global Tours",
        detail:
          "Heritage trails, Himalayan escapes, beach retreats, wildlife safaris, and international getaways.",
      },
      {
        title: "Complete Booking & Concierge",
        detail:
          "Flights, handpicked hotels, vetted local transport, guided experiences, and live trip support.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Share Your Dream Trip",
        detail:
          "Tell us your destination, dates, group size, and travel style.",
      },
      {
        step: "02",
        title: "Custom Itinerary & Quote",
        detail:
          "Receive a transparent, day-by-day trip plan with curated stay options.",
      },
      {
        step: "03",
        title: "Travel Stress-Free",
        detail:
          "All vouchers, transfers, and 24/7 WhatsApp/phone assistance handled.",
      },
    ],
    idealFor: [
      "Families & Solo Explorers",
      "Corporate Teams Planning Offsites",
      "Honeymooners & Luxury Travelers",
      "Inbound Travelers Exploring India",
    ],
    seoKeywords: [
      "travel and tourism India",
      "trip planning service",
      "custom tour itineraries",
      "corporate offsite travel",
      "holiday packages India",
    ],
  },
];

export const stats = [
  { value: "5+", label: "Integrated Verticals", accent: "navy" as const },
  { value: "40+", label: "Projects & Campaigns", accent: "saffron" as const },
  { value: "60+", label: "Events & Trips Curated", accent: "green" as const },
  { value: "98%", label: "Client Satisfaction", accent: "navy" as const },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We listen closely to your goals — whether launching a product, building software, planning an event, or curating a trip.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Our cross-functional specialists design a unified roadmap with clear milestones, creative direction, and transparent pricing.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Designers, engineers, producers, and travel planners collaborate under one roof for cohesive, on-time delivery.",
  },
  {
    number: "04",
    title: "Elevate",
    description:
      "Post-launch analytics, IT support, media recaps, and ongoing optimization ensure lasting impact.",
  },
];

export const faqs = [
  {
    question: "What does DIL stand for, and what services do you offer?",
    answer:
      "We are DIL (Digital India Line) — a multidisciplinary Indian company uniting five core verticals: Digital Marketing & Branding, Web & IT Solutions, Event Management, Photography & Videography, and Travel & Tourism (including custom Trip Planning).",
  },
  {
    question:
      "Can we hire DIL for a single service or combine multiple verticals?",
    answer:
      "Both! Many clients engage us for a single need—like building a web application or planning a corporate trip—while others combine our services, such as launching a brand with a website, ad campaign, product shoot, and launch event all handled by one coordinated team.",
  },
  {
    question: "What is included in Web & IT Solutions?",
    answer:
      "We cover the full spectrum of modern IT services: static & dynamic websites, custom web & mobile apps, UI/UX design, e-commerce platforms, ERP/CRM software, cloud & DevOps setup, API integrations, QA testing, and ongoing technical support.",
  },
  {
    question: "How does your Travel & Tourism Trip Planning work?",
    answer:
      "Tell us your destination, travel dates, group size, and preferences. Our travel planners design a custom day-by-day itinerary with curated stays, transport, and experiences—handling all bookings and providing 24/7 support throughout your journey.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes! While we are proudly rooted in India and operate pan-India for on-ground events, shoots, and travel, our Digital Marketing & Branding and Web & IT Solutions teams serve clients globally.",
  },
];
