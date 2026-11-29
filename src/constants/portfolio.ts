import pythonDatabaseScreenshot from "../assets/projects/python-database-reader.webp";
import onlineStoreManagerScreenshot from "../assets/projects/online-store-manager.webp";
import zebracraftScreenshot from "../assets/projects/zebracraft.webp";
import storeScreenshot from "../assets/projects/store.webp";
import portfolioScreenshot from "../assets/projects/personal.webp";
import workflowScreenshot from "../assets/projects/workflow.webp";
import bloomaromaScreenshot from "../assets/projects/bloomaroma.webp";
import sudokuScreenshot from "../assets/sudoku.png";
import enginiLogo from "../assets/employers/engini.png";
import childFamilySocietyLogo from "../assets/employers/child-family-society.png";
import childrenOfGeorgiaLogo from "../assets/employers/children-of-georgia.png";
import mavefundLogo from "../assets/employers/mavefund.png";

export const profile = {
  name: 'Davit Gogodze',
  firstName: 'Davit',
  location: 'Tbilisi, Georgia',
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

export const projectFilters = ["All projects", "Web apps", "Experiments"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  id: string;
  title: string;
  category: Exclude<ProjectFilter, "All projects">;
  type: string;
  description: string;
  tags: string[];
  preview: {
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
    id: "zebracraft",
    title: "Zebracraft",
    category: "Web apps",
    type: "3D printing · Full-stack",
    description: "I designed a modular .NET backend with ASP.NET Identity and PostgreSQL, containerized the application with Docker, and deployed it using Kubernetes and Traefik.",
    tags: ["ASP.NET Core", "PostgreSQL", "Kubernetes"],
    preview: {
      image: zebracraftScreenshot,
      label: "zebracraft.xyz",
      alt: "Zebracraft homepage with a 3D printer and a link to the product catalogue",
      width: 1120,
      height: 638,
    },
    url: "https://zebracraft.xyz",
  },
  {
    id: "bloomaroma",
    title: "Bloomaroma",
    category: "Web apps",
    type: "Production support",
    description: "I helped deploy and maintain the live application using Kubernetes and Traefik, worked with the business owner on maintenance, and fixed backend and integration bugs.",
    tags: ["Kubernetes", "Traefik"],
    preview: {
      image: bloomaromaScreenshot,
      label: "bloomaroma.ge",
      alt: "BloomAroma storefront showing the fragrance catalogue and featured products",
      width: 1120,
      height: 638,
    },
    url: "https://bloomaroma.ge/",
  },
  {
    id: "portfolio",
    title: "gogodze.dev",
    category: "Web apps",
    type: "Personal site · React",
    description: "My portfolio started as a React and Three.js project in 2024. I adapted a Figma design for this version and added the work history behind the projects.",
    tags: ["React", "Vite", "GitHub Pages"],
    preview: {
      image: portfolioScreenshot,
      label: "gogodze.dev",
      alt: "Davit Gogodze portfolio homepage with its green sculpture and work links",
      width: 1120,
      height: 638,
    },
    url: "https://github.com/gogodze/gogodze.github.io",
  },
  {
    id: "store",
    title: "Store Project",
    category: "Web apps",
    type: "Commerce · Open source",
    description: "I built a .NET store backend using vertical slice architecture, EF Core, and SQLite, added token-based authentication, and packaged it for deployment with Docker.",
    tags: ["ASP.NET Core", "EF Core", "SQLite"],
    preview: {
      image: storeScreenshot,
      label: "store.gogodze.dev",
      alt: "Store Project demo homepage with a shopping cart beside the shop introduction",
      width: 1120,
      height: 638,
    },
    demoUrl: "https://store.gogodze.dev/",
    url: "https://github.com/gogodze/StoreProject",
  },
  {
    id: "workflow",
    title: "Blazor Workflow Editor",
    category: "Experiments",
    type: "Engineering task for Engini",
    description: "I built a drag-and-drop workflow editor in two working days. I used Blazor.Diagrams for graph editing and created reusable components for nodes, edges, and configuration panels.",
    tags: ["Blazor WebAssembly", "Blazor.Diagrams"],
    preview: {
      image: workflowScreenshot,
      label: "Blazor Workflow Editor",
      alt: "Workflow Editor demonstration showing connected nodes and a configuration panel",
      width: 1120,
      height: 434,
    },
    url: "https://github.com/gogodze/mini-workflow-builder",
  },
  {
    id: "sudoku",
    title: "Sudoku",
    category: "Experiments",
    type: "Mobile app · Open source",
    description: "I built a React Native Sudoku game with a custom board generator and mistake tracking.",
    tags: ["React Native", "TypeScript"],
    preview: {
      image: sudokuScreenshot,
      label: "Sudoku for React Native",
      alt: "Sudoku game showing the nine-by-nine grid and mistake counter",
      width: 668,
      height: 729,
    },
    url: "https://github.com/gogodze/sudoku",
  },
  {
    id: "python-database-reader",
    title: "Python Database Reader",
    category: "Experiments",
    type: "Desktop app · University project",
    description: "I built a Tkinter desktop app for creating, reading, updating, and deleting records in a SQLite database.",
    tags: ["Python", "Tkinter", "SQLite"],
    preview: {
      image: pythonDatabaseScreenshot,
      label: "TkManager",
      alt: "Tkinter database app sign-in screen with a colorful abstract background",
      width: 1000,
      height: 528,
    },
    url: "https://github.com/gogodze/TkManager",
  },
  {
    id: "online-store-manager",
    title: "Online Store Manager",
    category: "Experiments",
    type: "ASP.NET MVC · Certification exercise",
    description: "I built an authenticated ASP.NET MVC app for managing records in a sample store database. The project ranked in the top three by score in an Azure certification exercise.",
    tags: ["C#", "ASP.NET MVC", "ADO.NET"],
    preview: {
      image: onlineStoreManagerScreenshot,
      label: "Online Store Manager",
      alt: "Online Store Manager sign-in form centered on a dark blue patterned background",
      width: 1120,
      height: 520,
    },
  },
];
