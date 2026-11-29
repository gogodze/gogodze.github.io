import { useRef, useState } from "react";
import ContactFormPopup from "./ContactFormPopup";
import { profile } from "../constants/portfolio";
import "./contact.css";

function ContactIcon({
  name,
  size = 18,
}: {
  name: "arrow" | "back" | "copy" | "check" | "mail" | "github" | "plus";
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "arrow" && <path d="M6 18 18 6M6 6h12v12" />}
      {name === "back" && <path d="M19 12H5m7-7-7 7 7 7" />}
      {name === "copy" && (
        <>
          <rect x="8" y="8" width="12" height="13" rx="2" />
          <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
        </>
      )}
      {name === "check" && <path d="m5 12 4 4L19 6" />}
      {name === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
      {name === "github" && (
        <path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3-.3 6-1.5 6-5a4 4 0 0 0-1-3c.3-1 .3-2-.1-3-1-.3-3 1-3 1a10 10 0 0 0-6 0s-2-1.3-3-1c-.4 1-.4 2-.1 3a4 4 0 0 0-1 3c0 3.5 3 4.7 6 5a3.5 3.5 0 0 0-1 3v4" />
      )}
      {name === "plus" && <path d="M12 5v14M5 12h14" />}
    </svg>
  );
}

const topics = [
  {
    label: "A new project",
    subject: "Let’s build something together",
    description:
      "An idea on a napkin or a carefully considered brief. Wherever you’re starting, I’d like to hear about it.",
    prompt:
      "Tell me what you have in mind, who it’s for, and any timing or budget you’re working with.",
    body: "Hi Davit,\n\nI have a project in mind:\n\nThe idea:\nTimeline:\nBudget range (if known):\n\nLooking forward to talking!",
  },
  {
    label: "A collaboration",
    subject: "Let’s collaborate",
    description:
      "Good work gets better with good people. Have a team, a shared idea, or something interesting to contribute to?",
    prompt:
      "A little about you, what you’re working on, and where you think we could make a good team.",
    body: "Hi Davit,\n\nI’d love to explore a collaboration.\n\nA little about me:\nWhat I’m working on:\nHow we could work together:\n\nLet’s chat!",
  },
  {
    label: "Just saying hello",
    subject: "A hello from the internet",
    description:
      "Not everything needs a project brief. A question, a shared interest, or a simple hello is a perfectly good start.",
    prompt: "No pitch required. Just be yourself.",
    body: "Hi Davit,\n\n",
  },
];
const questions = [
  {
    question: "What can we build together?",
    answer:
      "Full-stack web applications, .NET backends, Blazor interfaces, storefronts, and creative React experiences are all in my wheelhouse. If your idea doesn’t fit neatly into a category, that’s a good reason to talk.",
  },
  {
    question: "What should I include in my first message?",
    answer:
      "A short introduction, what you’re hoping to build, and any timeline or budget you have in mind are a great start. You don’t need a polished brief — we can work out the details together.",
  },
  {
    question: "What happens after I reach out?",
    answer:
      "We’ll start with a conversation about your idea, what you need, and whether we’re a good fit. From there, we can discuss scope, approach, and next steps. No commitment needed to say hello.",
  },
];

export default function ContactPage({
  time,
  copied,
  onCopy,
}: {
  time: string;
  copied: boolean;
  onCopy: () => Promise<void>;
}) {
  const [topic, setTopic] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const formTriggerRef = useRef<HTMLButtonElement>(null);
  const selected = topics[topic];
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(selected.subject)}&body=${encodeURIComponent(selected.body)}`;

  const closeForm = () => {
    setFormOpen(false);
    requestAnimationFrame(() => formTriggerRef.current?.focus());
  };

  return (
    <div className="contact-page shell">
      <a href="/" className="contact-back">
        <ContactIcon name="back" size={15} /> Back to the portfolio
      </a>
      <section className="contact-page-intro" aria-labelledby="contact-page-title">
        <div className="contact-intro-copy">
          <div className="section-eyebrow">
            <span /> GOOD THINGS START WITH A CONVERSATION
          </div>
          <h1 id="contact-page-title">
            A little hello.
            <br />
            <span>A lot of possibility.</span>
          </h1>
          <p>
            Tell me what you’re working on, whether it’s a new project, a role, or an idea
            you’d like to talk through.
          </p>
          <a href="#conversation" className="text-link">
            Pull up a chair <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="contact-postcard" aria-label="Based in Georgia, connecting everywhere">
          <div className="postcard-grid" />
          <div className="postcard-top">
            <span>
              <span className="status-dot" /> OPEN TO INTERESTING CONVERSATIONS
            </span>
            <span>DG—003</span>
          </div>
          <div className="postcard-orbit orbit-a" />
          <div className="postcard-orbit orbit-b" />
          <div className="postcard-letter" aria-hidden="true">
            <div className="letter-topline">
              <span>TO: DAVIT</span>
              <ContactIcon name="plus" size={14} />
            </div>
            <span className="letter-hello">
              hello<span>.</span>
            </span>
            <div className="letter-lines">
              <i />
              <i />
            </div>
          </div>
          <div className="postcard-envelope" aria-hidden="true">
            <div className="envelope-back" />
            <div className="envelope-front" />
            <div className="envelope-seal">
              <ContactIcon name="arrow" size={22} />
            </div>
          </div>
          <div className="postcard-note">
            <ContactIcon name="mail" size={14} /> A note from Tbilisi.
          </div>
          <div className="postcard-bottom">
            <span>
              GEORGIA <span className="postcard-route">————→</span> EVERYWHERE
            </span>
            <span>{time || "—"} GET</span>
          </div>
        </div>
      </section>

      <section id="conversation" className="contact-desk" aria-labelledby="conversation-title">
        <div className="conversation-card">
          <div className="section-eyebrow">
            <span /> 01 / START SOMEWHERE
          </div>
          <h2 id="conversation-title">What’s on your mind?</h2>
          <p className="conversation-subtitle">Pick a starting point. We’ll take it from there.</p>
          <div className="conversation-topics" role="group" aria-label="Conversation topic">
            {topics.map((item, i) => (
              <button key={item.label} aria-pressed={topic === i} onClick={() => setTopic(i)}>
                <span className="topic-indicator">
                  {topic === i ? (
                    <ContactIcon name="check" size={10} />
                  ) : (
                    <ContactIcon name="plus" size={10} />
                  )}
                </span>
                {item.label}
              </button>
            ))}
          </div>
          <div className="conversation-preview" aria-live="polite">
            <div className="conversation-preview-label">A GOOD PLACE TO START</div>
            <p>{selected.description}</p>
            <span>{selected.prompt}</span>
          </div>
          <div className="conversation-action">
            <a className="button" href={emailHref}>
              Let’s start a conversation <ContactIcon name="arrow" size={16} />
            </a>
            <span>Opens your email app with a draft.</span>
          </div>
          <button
            ref={formTriggerRef}
            type="button"
            className="contact-form-trigger"
            aria-haspopup="dialog"
            aria-expanded={formOpen}
            onClick={() => setFormOpen(true)}
          >
            Send a message here
          </button>
        </div>
        <ContactFormPopup open={formOpen} onClose={closeForm} />
        <aside className="contact-direct" aria-labelledby="direct-title">
          <div className="section-eyebrow">
            <span /> 02 / THE DIRECT ROUTE
          </div>
          <h2 id="direct-title">
            Straight to
            <br />
            <span>my inbox.</span>
          </h2>
          <p>
            Email me directly or copy the address for later.
          </p>
          <div className="direct-email-row">
            <a href={`mailto:${profile.email}`}>
              {profile.email} <ContactIcon name="arrow" size={19} />
            </a>
            <button
              onClick={onCopy}
              aria-label={copied ? "Email address copied" : "Copy email address"}
            >
              <ContactIcon name={copied ? "check" : "copy"} size={16} />
            </button>
          </div>
          <div className="contact-copy-feedback" role="status">
            {copied ? "Copied. One step closer to hello." : "EMAIL IS THE BEST WAY TO REACH ME."}
          </div>
          <a
            className="contact-github"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-github-icon">
              <ContactIcon name="github" size={19} />
            </span>
            <span>
              More of the work.<span>Find me on GitHub</span>
            </span>
            <ContactIcon name="arrow" size={16} />
          </a>
          <div className="contact-local">
            <span className="contact-local-dot" />
            <span>
              Based in Georgia<span>Different time zone? Same internet.</span>
            </span>
            <span>
              {time || "—"}
              <small>LOCAL TIME / GET</small>
            </span>
          </div>
        </aside>
      </section>

      <section className="contact-faq" aria-labelledby="contact-faq-title">
        <div>
          <div className="section-eyebrow">
            <span /> BEFORE YOU HIT SEND
          </div>
          <h2 id="contact-faq-title">
            A few things
            <br />
            <span>you might wonder.</span>
          </h2>
          <p>Less guesswork. A better first conversation.</p>
        </div>
        <div className="contact-faq-list">
          {questions.map((item, i) => (
            <details key={item.question}>
              <summary>
                <span className="faq-number">0{i + 1}</span>
                {item.question}
                <span className="faq-toggle">
                  <ContactIcon name="plus" size={17} />
                </span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="contact-signoff">
        <div className="contact-signoff-mark" aria-hidden="true">
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" />
          </svg>
        </div>
        <span>THANKS FOR STOPPING BY.</span>
        <a href="/#work">
          See what we could build <ContactIcon name="arrow" size={14} />
        </a>
      </div>
    </div>
  );
}
