import { profile } from "../../constants/portfolio";
import Icon from "../ui/Icon";

export default function SiteFooter({ time, year }: { time: string; year: number }) {
  return (
    <footer className="footer shell">
      <a className="footer-brand" href="/" aria-label={`${profile.name} home`}>
        <span className="wordmark" aria-hidden="true">dg<span>.</span></span>
        <span>{profile.name}</span>
      </a>
      <span className="footer-time">
        TBILISI <span>{time} GET</span>
      </span>
      <div className="footer-links">
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub <Icon name="arrow_outward" size={12} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <Icon name="arrow_outward" size={12} />
        </a>
        <span className="footer-copyright">© {year} {profile.name}</span>
        <a href="#" className="back-top" aria-label="Back to top">
          <Icon name="arrow_upward" size={15} />
        </a>
      </div>
    </footer>
  );
}
