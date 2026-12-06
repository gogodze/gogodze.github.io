import { useEffect, useState } from "react";
import { profile } from "../../constants/portfolio";
import { type Page } from "../../site";
import { Button, ButtonLink } from "../ui/Button";
import SiteLogo from "./SiteLogo";

const navigation = [
  { kind: "experience", href: "/experience/", label: "Experience" },
  { kind: "about", href: "/about/", label: "About" },
  { kind: "faq", href: "/faq/", label: "Q&A" },
  { kind: "contact", href: "/contact/", label: "Contact" },
];

export default function SiteHeader({ pageKind }: { pageKind: Page["kind"] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(!document.documentElement.classList.contains("light-mode"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("light-mode", !nextDark);
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", nextDark ? "#151b17" : "#f7f7f2");
    try {
      sessionStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // The theme toggle still works when browser storage is unavailable.
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header shell">
      <a className="wordmark" href="/" aria-label={`${profile.name} home`}>
        <SiteLogo />
        <span className="wordmark-line" />
        <span className="wordmark-name">{profile.name}</span>
      </a>
      <nav id="main-navigation" className={menuOpen ? "navigation open" : "navigation"} aria-label="Main navigation">
        <a href={pageKind === "home" ? "#work" : "/#work"} onClick={closeMenu}>
          Work
        </a>
        {navigation.map(({ kind, href, label }) => (
          <a key={kind} href={href} aria-current={pageKind === kind ? "page" : undefined} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <Button
          variant="plain"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          startIcon={dark ? "light_mode" : "dark_mode"}
          iconSize={17}
        />
        <ButtonLink
          href="/davit-gogodze-cv-2026.pdf"
          download
          className="header-cv"
          startIcon="arrow_downward"
          iconSize={15}
        >
          Download CV
        </ButtonLink>
        <ButtonLink href="/contact/" className="header-contact" endIcon="arrow_outward" iconSize={15}>
          Let’s talk
        </ButtonLink>
        <Button
          variant="plain"
          className="mobile-menu theme-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          startIcon={menuOpen ? "close" : "menu"}
          iconSize={18}
        />
      </div>
    </header>
  );
}
