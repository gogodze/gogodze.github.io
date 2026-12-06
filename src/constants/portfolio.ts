import { type IconName } from "../components/ui/Icon";
import zebracraftScreenshot from "../assets/projects/zebracraft.webp";
import storeScreenshot from "../assets/projects/store.webp";
import bloomaromaScreenshot from "../assets/projects/bloomaroma.webp";
import boxingScreenshot from "../assets/projects/boxing.webp";
import enginiLogo from "../assets/employers/engini.png";
import childFamilySocietyLogo from "../assets/employers/child-family-society.png";
import childrenOfGeorgiaLogo from "../assets/employers/children-of-georgia.png";
import mavefundLogo from "../assets/employers/mavefund.png";

export const profile = {
  name: 'Davit Gogodze',
  location: 'Tbilisi, Georgia',
  jobTitle: 'Full-stack Software Developer',
  skills: ['.NET', 'Blazor', 'React', 'Kubernetes', 'DevOps'],
  intro: 'I build web interfaces, APIs, and the infrastructure they run on.',
  email: 'david@gogodze.dev',
  github: 'https://github.com/gogodze',
  linkedin: 'https://www.linkedin.com/in/gogodze/',
};

type Experience = {
  company: string;
  role: string;
  period: string;
  engagement: string;
  mark: string;
  logo?: string;
  icon?: IconName;
  discipline: string;
  summary: string;
  highlights: string[];
  tools: string[];
};

export const experience: Experience[] = [
  {
    company: 'Engini',
    logo: enginiLogo,
    role: 'Frontend Software Engineer',
    period: '2025–2026',
    engagement: 'Full time',
    mark: 'en',
    discipline: 'Production frontend',
    summary: 'Built and maintained production web features from implementation through testing and release validation.',
    highlights: [
      'Created reusable Blazor UI components, integrated REST APIs, and managed client-side data and state.',
      'Worked with backend and QA engineers to resolve frontend and integration issues.',
      'Improved responsive layouts and frontend performance, and reviewed code for maintainability.',
    ],
    tools: ['Blazor WebAssembly', 'Tailwind CSS', 'JavaScript'],
  },
  {
    company: 'SanGoWay',
    role: 'Full-stack ASP.NET Core Developer',
    period: '2024–2025',
    engagement: 'Contract',
    mark: 'sg',
    icon: 'local_shipping',
    discipline: 'Payments & performance',
    summary: 'Worked on the ASP.NET Core application that handled package invoices, payments, and customer sign-in.',
    highlights: [
      'Reduced API latency by 30% with Redis caching and helped grow website traffic by 40% through SEO changes.',
      'Integrated Stripe, Google and Meta sign-in, and Amazon S3 storage for package invoices.',
      'Added Seq logging, rate limiting, and FluentValidation rules for business workflows.',
      'Integrated a custom API for barcode generation.',
    ],
    tools: ['ASP.NET Core', 'Redis', 'Stripe', 'Amazon S3'],
  },
  {
    company: 'Child Family Society',
    logo: childFamilySocietyLogo,
    role: 'Full-stack ASP.NET Core Developer',
    period: '2024',
    engagement: 'Contract',
    mark: 'cf',
    discipline: 'Authorization & testing',
    summary: 'Contributed to a server-rendered Blazor application on a four-person team.',
    highlights: [
      'Built flag-based permission checks and contributed to frontend screens.',
      'Wrote unit tests that helped reach 96% test coverage, fixed bugs, and helped with QA.',
    ],
    tools: ['ASP.NET Core', 'Blazor Server'],
  },
  {
    company: 'Children of Georgia',
    logo: childrenOfGeorgiaLogo,
    role: 'Full-stack ASP.NET Core Developer',
    period: '2023–2024',
    engagement: 'Contract',
    mark: 'cg',
    discipline: 'Transaction reliability',
    summary: 'Built and maintained an ASP.NET Core application with Blazor Server, EF Core, and MediatR.',
    highlights: [
      'Made business transactions idempotent.',
      'Added database indexes to improve query performance.',
    ],
    tools: ['Blazor Server', 'EF Core', 'MediatR'],
  },
  {
    company: 'Mavefund',
    logo: mavefundLogo,
    role: 'Frontend React Developer',
    period: '2022',
    engagement: 'Freelance via Upwork',
    mark: 'mf',
    discipline: 'Charting & account flows',
    summary: 'Worked on a stock-analysis web application as a React developer through Upwork.',
    highlights: [
      'Contributed to the stock analysis and charting pages.',
      'Implemented parts of the registration and authentication flow.',
    ],
    tools: ['React'],
  },
];

export type Project = {
  id: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  notes: string[];
  preview?: {
    image: string;
    label: string;
    alt: string;
    width: number;
    height: number;
  };
  demoUrl?: string;
  url?: string;
};

export const projects: Project[] = [
  {
    id: "mm-boxing-club",
    title: "MM Boxing Club",
    type: "Boxing gym website",
    description: "I built a Georgian and English website for a boxing gym in Tbilisi, with an interactive 3D ring, a class timetable, and membership information.",
    notes: [
      "The site gives the gym a place to publish its training timetable and membership information in Georgian and English.",
      "I built an interactive boxing ring for the homepage and organized the practical information into pages visitors can reach when they want to check a class or membership.",
    ],
    tags: ["3D", "Bilingual"],
    preview: {
      image: boxingScreenshot,
      label: "mmboxingclub.ge",
      alt: "MM Boxing Club homepage with orange lettering and two boxers in a 3D ring",
      width: 1200,
      height: 675,
    },
    url: "https://mmboxingclub.ge/en/",
  },
  {
    id: "bloomaroma",
    title: "BloomAroma",
    type: "Production support",
    description: "I helped deploy and maintain the live application using Kubernetes and Traefik, worked with the business owner on maintenance, and fixed backend and integration bugs.",
    notes: [
      "BloomAroma is a live fragrance catalogue. My role was production support, working with the owner on deployments, hosting, and maintenance.",
      "I helped set up the Kubernetes deployment and Traefik routing. I also investigated and fixed backend and integration bugs as they came up in production.",
    ],
    tags: ["Kubernetes", "Traefik"],
    preview: {
      image: bloomaromaScreenshot,
      label: "bloomaroma.ge",
      alt: "BloomAroma storefront showing the fragrance catalogue and featured products",
      width: 1200,
      height: 675,
    },
    url: "https://bloomaroma.ge/",
  },
  {
    id: "zebracraft",
    title: "Zebracraft",
    type: "3D printing · Full-stack",
    description: "I designed a modular .NET backend with ASP.NET Identity and PostgreSQL, containerized the application with Docker, and deployed it using Kubernetes and Traefik.",
    notes: [
      "Zebracraft is a web platform for custom 3D printing, with a catalogue that lets customers browse models before getting in touch.",
      "On the backend, I organized the domain around separate modules and used MediatR to keep reads and writes separate. EF Core and PostgreSQL handle persistence, and ASP.NET Identity and JWT handle authentication.",
      "I packaged the application with Docker and deployed it on Kubernetes. Traefik routes public traffic to the application.",
    ],
    tags: ["ASP.NET Core", "PostgreSQL", "Kubernetes"],
    preview: {
      image: zebracraftScreenshot,
      label: "zebracraft.xyz",
      alt: "Zebracraft homepage showing a purple and green 3D-printed vase",
      width: 1200,
      height: 675,
    },
    url: "https://zebracraft.xyz",
  },
  {
    id: "store",
    title: "Store Project",
    type: "Commerce · Open source",
    description: "I built a .NET store backend using vertical slice architecture, EF Core, and SQLite, added token-based authentication, and packaged it for deployment with Docker.",
    notes: [
      "Store Project is an open-source commerce application. I grouped features into vertical slices and used MediatR to separate commands from queries.",
      "I chose SQLite with EF Core for a lightweight setup. I added token-based authentication and packaged the app with Docker so the demo and local setup could use the same deployment approach.",
    ],
    tags: ["ASP.NET Core", "EF Core", "SQLite"],
    preview: {
      image: storeScreenshot,
      label: "store.gogodze.dev",
      alt: "Store Project demo homepage with a shopping cart beside the shop introduction",
      width: 1200,
      height: 675,
    },
    demoUrl: "https://store.gogodze.dev/",
    url: "https://github.com/gogodze/StoreProject",
  },
];

export const homelab: Project = {
  id: "homelab",
  title: "Homelab",
  type: "Self-hosted infrastructure",
  description: "I run a homelab to self-host services, manage Linux servers, and try out deployment setups.",
  notes: [
    "The homelab is where I practice the operational side of running software. I use it to work through containerized deployments, service routing, and day-to-day server administration.",
    "It gives me a place to try changes in a setup I control and understand how the pieces fit together before I use similar approaches in production.",
  ],
  tags: ["Linux", "Docker", "Kubernetes", "DevOps"],
};
