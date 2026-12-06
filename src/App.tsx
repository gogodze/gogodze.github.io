import { useEffect, useState } from "react";
import AboutPage from "./components/AboutPage";
import ContactCallout from "./components/ContactCallout";
import ContactPage from "./components/ContactPage";
import Experience from "./components/Experience";
import FaqSection from "./components/FaqSection";
import HomeHero from "./components/HomeHero";
import ProjectGallery from "./components/ProjectGallery";
import ProjectPage from "./components/ProjectPage";
import SiteFooter from "./components/layout/SiteFooter";
import SiteHeader from "./components/layout/SiteHeader";
import { profile } from "./constants/portfolio";
import { type Page } from "./site";

export default function App({ page, year }: { page: Page; year: number }) {
  const isExperience = page.kind === "experience";
  const isContact = page.kind === "contact";
  const isFaq = page.kind === "faq";
  const isAbout = page.kind === "about";
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const id = window.location.hash.slice(1);
    document.getElementById(id)?.scrollIntoView();
  }, []);

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tbilisi",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date()),
      );
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <div className="site">
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader pageKind={page.kind} />

      <main id="content" tabIndex={-1}>
        {isContact ? (
          <ContactPage time={time} copied={copied} onCopy={copyEmail} />
        ) : isAbout ? (
          <AboutPage />
        ) : isFaq ? (
          <FaqSection />
        ) : isExperience ? (
          <Experience />
        ) : page.project ? (
          <ProjectPage project={page.project} />
        ) : (
          <>
            <HomeHero />
            <ProjectGallery />
          </>
        )}

        {!isContact && !isExperience && <ContactCallout copied={copied} onCopy={copyEmail} />}
      </main>
      <SiteFooter time={time} year={year} />
    </div>
  );
}
