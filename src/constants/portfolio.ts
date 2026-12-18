import { type IconName } from "../components/ui/Icon";
import zebracraftScreenshot from "../assets/projects/zebracraft.webp";
import storeScreenshot from "../assets/projects/store.webp";
import studioKvaliScreenshot from "../assets/projects/studio-kvali.webp";
import bloomaromaScreenshot from "../assets/projects/bloomaroma.webp";
import boxingScreenshot from "../assets/projects/boxing.webp";
import homelabPhoto from "../assets/projects/homelab.webp";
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
    engagement: 'Freelance',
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
    label?: string;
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
      "Pages are prerendered at build time for fast loading and SEO, and the site runs on my own Kubernetes cluster.",
    ],
    tags: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Kubernetes"],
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
    id: "studio-kvali",
    title: "Studio Kvali",
    type: "Studio website · Design and development",
    description: "I built the bilingual website for Studio Kvali, my web design and development studio in Tbilisi.",
    notes: [
      "The website introduces the studio’s services, shows selected client work, and gives visitors a way to get in touch in English or Georgian.",
      "I built the site with React and TypeScript, prerendered both languages, and used Three.js for the interactive project showcase.",
    ],
    tags: ["React", "TypeScript", "Three.js", "Tailwind CSS"],
    preview: {
      image: studioKvaliScreenshot,
      label: "studiokvali.com",
      alt: "Studio Kvali’s homepage with the headline Websites with a pulse",
      width: 1200,
      height: 675,
    },
    url: "https://studiokvali.com/",
  },
  {
    id: "zebracraft",
    title: "Zebracraft",
    type: "Own business · Full-stack",
    description: "I built and run Zebracraft, my own 3D printing business in Tbilisi: a Blazor and .NET platform with a modular backend, PostgreSQL, and a Kubernetes deployment I manage myself.",
    notes: [
      "Zebracraft is my own working 3D printing business. The site has a catalogue that lets customers browse models and get in touch to order, with delivery across Tbilisi.",
      "On the backend, I organized the domain around separate modules and used MediatR to keep reads and writes separate. EF Core and PostgreSQL handle persistence, and ASP.NET Identity and JWT handle authentication, with the ASP.NET Core Data Protection API securing keys and tokens.",
      "I packaged the application with Docker and deployed it on Kubernetes. Traefik routes public traffic to the application.",
    ],
    tags: ["ASP.NET Core", "Blazor", "PostgreSQL", "Docker", "Kubernetes", "Data protection", "MediatR"],
    preview: {
      image: zebracraftScreenshot,
      label: "zebracraft.xyz",
      alt: "Zebracraft’s English homepage in dark mode featuring a gold 3D-printed star topper",
      width: 1200,
      height: 675,
    },
    url: "https://zebracraft.xyz",
  },
  {
    id: "bloomaroma",
    title: "BloomAroma",
    type: "Production support",
    description: "I helped deploy and maintain a live fragrance catalogue with Docker, Kubernetes, Traefik, and Nginx, and fixed backend and integration bugs in production.",
    notes: [
      "BloomAroma is a live fragrance catalogue. My role was production support, working with the owner on deployments, hosting, and maintenance.",
      "I helped containerize the app with Docker, set up the Kubernetes deployment with Traefik routing and Nginx, and investigated and fixed backend and integration bugs as they came up in production.",
    ],
    tags: ["Docker", "Kubernetes", "Traefik", "Nginx"],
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
    id: "store",
    title: "Store Project",
    type: "Commerce · Open source",
    description: "An open-source .NET store backend built with vertical slice architecture and CQRS, EF Core with SQLite, token-based authentication, and a Docker setup shared by the live demo and local development.",
    notes: [
      "Store Project is an open-source commerce application. I grouped features into vertical slices and used MediatR to separate commands from queries, so each feature lives in one place and is easy to change.",
      "I chose SQLite with EF Core for a lightweight setup. I added token-based authentication and packaged the app with Docker so the demo and local setup use the same deployment approach.",
    ],
    tags: ["ASP.NET Core", "EF Core", "MediatR", "SQLite", "Docker"],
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
  tags: ["Linux", "Docker", "Kubernetes", "DevOps", "OpenWrt", "Networking", "IoT", "MicroControllers"],
  preview: {
    image: homelabPhoto,
    alt: "Green LabRax homelab rack with two mini PCs, an Ethernet switch, and patch cables",
    width: 1600,
    height: 1316,
  },
};
