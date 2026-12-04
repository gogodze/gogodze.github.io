import { homelab, profile, projects, type Project } from "./constants/portfolio";

export const siteUrl = "https://gogodze.dev";
const cover = {
  image: "/social.jpg",
  alt: "Davit Gogodze, full-stack software developer in Tbilisi, Georgia",
  width: 1200,
  height: 630,
};

export type Page = {
  path: string;
  kind: "home" | "experience" | "about" | "faq" | "contact" | "project";
  title: string;
  description: string;
  project?: Project;
};

export const projectPath = (project: Project) => "/projects/" + project.id + "/";

export const pages: Page[] = [
  {
    path: "/",
    kind: "home",
    title: profile.name + " · " + profile.jobTitle,
    description: "Davit Gogodze is a full-stack software developer in Tbilisi, Georgia, working with .NET, Blazor, React, and Kubernetes. Explore his work experience and projects.",
  },
  {
    path: "/experience/",
    kind: "experience",
    title: "Work Experience · " + profile.name,
    description: "Work experience of Davit Gogodze, including production frontend engineering and full-stack ASP.NET Core development.",
  },
  {
    path: "/about/",
    kind: "about",
    title: "About · " + profile.name,
    description: "About Davit Gogodze, a full-stack developer in Tbilisi working with C# and .NET.",
  },
  {
    path: "/faq/",
    kind: "faq",
    title: "Q&A · " + profile.name,
    description: "Answers from Davit Gogodze about project inquiries and working together.",
  },
  {
    path: "/contact/",
    kind: "contact",
    title: "Contact · " + profile.name,
    description: "Contact Davit Gogodze about software development roles, contracts, and projects.",
  },
  ...[...projects, homelab].map((project): Page => ({
    path: projectPath(project),
    kind: "project",
    title: project.title + " · " + profile.name,
    description: project.description,
    project,
  })),
];

export function getPage(pathname: string): Page {
  const path = pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  return pages.find((page) => page.path === path) ?? pages[0];
}

export const canonicalUrl = (page: Page) => new URL(page.path, siteUrl).href;
export const shareImage = (page: Page) => page.project?.preview ?? cover;

export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": siteUrl + "/#davit-gogodze",
  name: profile.name,
  url: siteUrl + "/",
  jobTitle: profile.jobTitle,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tbilisi",
    addressCountry: "GE",
  },
  knowsAbout: profile.skills,
  sameAs: [profile.github, profile.linkedin],
  affiliation: {
    "@type": "Organization",
    name: profile.studio.name,
    url: profile.studio.url,
  },
};
