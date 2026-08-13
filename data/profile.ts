export type Project = {
  name: string;
  description: string;
  period: string;
  stack: string[];
  category: "web" | "mobile" | "automation";
  highlight: string;
  linkLabel?: string;
  href?: string;
  icon: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

export type Testimonial = {
  client: string;
  project: string;
  quote: string;
  role: string;
};

export const profile = {
  name: "Shaikh Saqlain Ahmad",
  title: "Full-Stack & AI Automation Developer",
  location: "Dortmund, Germany",
  email: "saqlainahmed292@gmail.com",
  phone: "+49 15567 435320",
  linkedin: "https://www.linkedin.com/in/saqlain-ahmad-864939241",
  github: "https://github.com/Shaikh-Saqlain-Ahmad",
  summary:
    "I build reliable digital products and AI-powered automations for agencies and growth-focused businesses, combining modern web stacks with thoughtful UX. My background spans ERP portals, cross-platform apps, and automation workflows that let teams move faster with confidence.",
  availability: "Open for opportunities",
  heroHighlights: [
    "7+ production projects delivered across React, Next.js, Flutter, and WordPress.",
    "Building AI-driven automations with n8n, LLM APIs, and no-code/low-code workflows.",
    "Comfortable owning end-to-end cycles: discovery, prototyping, build, launch, and iteration.",
  ],
  techStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "n8n",
    "AI Automation",
    "FastAPI",
    "PHP",
    "Mobile Development",
    "WordPress",
  ],
  projects: [
    {
      name: "Excellence Engineering",
      description:
        "A polished corporate WordPress website for an engineering services firm, with service pages, project showcase, and a clear enquiry funnel.",
      period: "2026",
      stack: ["WordPress", "PHP", "Elementor"],
      category: "web",
      highlight:
        "Delivered a fast, responsive site that presents technical services with a trustworthy, professional feel.",
      linkLabel: "View project",
      href: "",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
    },
    {
      name: "Mehran Packages",
      description:
        "A clean WordPress storefront for a packaging manufacturer, featuring a product catalogue, quote requests, and brand-forward visuals.",
      period: "2026",
      stack: ["WordPress", "PHP", "Elementor"],
      category: "web",
      highlight:
        "Built an easy-to-manage catalogue and enquiry flow that helps the team convert bulk buyers.",
      linkLabel: "View project",
      href: "",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
    },
    {
      name: "AgencySoul ERP",
      description:
        "A lightweight ERP tailored for boutique e-commerce agencies, filling the usability gap between spreadsheets and bloated enterprise suites.",
      period: "Sept 2024 – June 2025",
      stack: ["React", "PHP", "Python", "Blade", "FastAPI"],
      category: "web",
      highlight:
        "Consolidated inventory, client briefs, invoicing, and analytics into a single pane of glass.",
      linkLabel: "Project Link (soon)",
      href: "",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-line.svg",
    },
    {
      name: "HandyHub",
      description:
        "A cross-platform marketplace that pairs users with verified plumbers, electricians, and cleaners in real time.",
      period: "Jan 2024 – Aug 2024",
      stack: ["Flutter", "Dart", "PHP"],
      category: "mobile",
      highlight:
        "Introduced live booking workflows with instant status sync between clients and providers.",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    },
    {
      name: "Revy-o Fitness Network",
      description:
        "Wellness platform that lets individuals request customized coaching engagements and track submissions.",
      period: "Feb 2025 – Jul 2025",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      category: "web",
      highlight:
        "Crafted modular dashboards and proposal forms with multi-step validation to keep onboarding under 2 minutes.",
      linkLabel: "Case Study (soon)",
      href: "",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-line.svg",
    },
    {
      name: "Photoshop Automation",
      description:
        "Python + Photoshop automation toolkit for personalized graphic templates and copy-safe overlays.",
      period: "2023",
      stack: ["Python", "Photoshop API"],
      category: "automation",
      highlight:
        "Reduced creative ops turnaround from hours to minutes via repeatable presets.",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Harmain Textile Site",
      description:
        "Corporate WordPress storefront with custom quote requests, product gallery, and multi-lingual content.",
      period: "2025",
      stack: ["WordPress", "PHP", "SCSS"],
      category: "web",
      highlight:
        "Boosted lead submissions by 38% with clear flows for bulk textile buyers.",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
    },
    {
      name: "FashionTime Social",
      description:
        "A social-first Flutter app for stylists to share ideas, run stories, and promote trending looks.",
      period: "2023",
      stack: ["Flutter", "Dart", "Firebase", "Python"],
      category: "mobile",
      highlight:
        "Built nomination system that surfaces top-liked posts while keeping moderation simple.",
      icon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    },
  ] as Project[],
  education: [
    {
      institution: "TU Dortmund University",
      credential: "M.Sc. Data Science",
      period: "Oct 2025 – Present",
      location: "Dortmund, Germany",
    },
    {
      institution: "NED University of Engineering & Technology",
      credential: "B.E. Software Engineering",
      period: "Nov 2021 – June 2025",
      location: "Karachi, Pakistan",
    },
  ],
  experiences: [
    {
      company: "3Const Pvt. Ltd",
      role: "Junior Developer",
      period: "Sept 2023 – Sept 2024",
      location: "Karachi, Pakistan",
      bullets: [
        "Delivered three production-grade mobile applications across Flutter + Firebase stacks.",
        "Built React dashboards with reusable widgets to support internal analytics teams.",
        "Championed API integration efforts, ensuring consistent data flow between services.",
        "Owned documentation and testing packs for features, change logs, and demos.",
      ],
    },
    {
      company: "Freelancer (Fiverr)",
      role: "WordPress & Frontend Developer",
      period: "2021 – Present",
      location: "Remote",
      bullets: [
        "Consulted directly with founders to translate service offerings into crisp landing pages.",
        "Developed custom WordPress themes aligned with brand systems and SEO baselines.",
        "Managed deployments, hosting configuration, and migration without downtime.",
      ],
    },
  ] as Experience[],
  testimonials: [
    {
      client: "Sarah Malik",
      project: "AgencySoul ERP",
      role: "Operations Lead, Boutique Agency",
      quote:
        "Saqlain translated our manual spreadsheets into a single dashboard that actually fits how we work. The rollout was seamless and our team adopted it in a week.",
    },
    {
      client: "Moiz Rehman",
      project: "HandyHub",
      role: "Product Manager, 3Const Pvt. Ltd",
      quote:
        "He delivered a reliable Flutter build with realtime booking flows and handled all Firebase integration details so we could focus on user acquisition.",
    },
    {
      client: "Aneesa Khan",
      project: "Harmain Textile",
      role: "Founder, Harmain Textiles",
      quote:
        "Our new site feels premium and brings in qualified leads. Saqlain took care of deployment, content migration, and trained our team in one go.",
    },
  ] as Testimonial[],
  skills: {
    technical: [
      "React / Next.js",
      "AI Automation",
      "n8n Workflows",
      "LLM & API Integration",
      "Flutter / Dart",
      "FastAPI & REST",
      "Firebase & Supabase",
      "WordPress & PHP",
    ],
    soft: [
      "Teamwork",
      "Critical thinking",
      "Stress management",
      "Strong communication",
      "Adaptability",
    ],
    languages: ["English", "German (B1)"],
  },
};
