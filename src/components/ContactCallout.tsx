import { profile } from "../constants/portfolio";
import { Button, ButtonLink } from "./ui/Button";

export default function ContactCallout({ copied, onCopy }: {
  copied: boolean;
  onCopy: () => Promise<void>;
}) {
  return (
    <section id="contact" className="contact-section shell">
      <div className="contact-card">
        <div className="contact-glow" />
        <div>
          <h2>
            Something in mind?
            <br />
            Let’s make it <span>happen.</span>
          </h2>
          <p>For jobs, contracts, or a project you’d like to discuss.</p>
        </div>
        <div className="contact-right">
          <ButtonLink href="/contact/" variant="accent" endIcon="arrow_outward" iconSize={18}>
            Say hello
          </ButtonLink>
          <Button variant="plain" className="copy-email" onClick={onCopy} endIcon={copied ? "check" : "content_copy"} iconSize={14}>
            {profile.email}
          </Button>
          <span className="copy-status" role="status">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
