import {useRef, useState} from "react";
import {Button, ButtonLink} from "./ui/Button";
import Icon from "./ui/Icon";
// import ContactPostcard from "./ContactPostcard";
import NotePanel from "./ui/NotePanel";
import ContactFormPopup from "./ContactFormPopup";
import {profile} from "../constants/portfolio";
import "./contact.css";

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
            <ButtonLink href="/" variant="plain" className="contact-back" startIcon="arrow_back" iconSize={15}>
                Back to the portfolio
            </ButtonLink>
            <section className="contact-page-intro" aria-labelledby="contact-page-title">
                <div className="contact-intro-copy">
                    <h1 id="contact-page-title">
                        A little hello.
                        <br/>
                        <span>A lot of possibility.</span>
                    </h1>
                    <p>
                        Tell me what you’re working on, whether it’s a new project, a role, or an idea
                        you’d like to talk through.
                    </p>
                    <ButtonLink href="#conversation" variant="text" endIcon="arrow_downward" iconSize={13}>
                        Pull up a chair
                    </ButtonLink>
                </div>
                <NotePanel
                    className="about-notes"
                    label="contact.json"
                    headerEnd={<Icon name="code" size={14}/>}
                    footer={(
                        <>
                      <span>
                       contact
                      </span>
                            <span>
                ASCII <Icon name="mail" size={12}/>
              </span>
                        </>
                    )}
                >
                    <div className="note-body">
                        <div>
                            <span>1</span>
                            <code>
                                <i>const</i> contact = {"{"}
                            </code>
                        </div>
                        <div>
                            <span>2</span>
                            <code>
                                {" "}
                                name: <em>&quot;Davit&quot;</em>,
                            </code>
                        </div>
                        <div>
                            <span>3</span>
                            <code>
                                {" "}
                                email: <em>&quot;david@gogodze.dev&quot;</em>,
                            </code>
                        </div>
                        <div>
                            <span>4</span>
                            <code>
                                {" "}
                                website: <em>&quot;gogodze.dev&quot;</em>,
                            </code>
                        </div>
                        <div>
                            <span>5</span>
                            <code>
                                {" "}
                                linkedin: <em>&quot;https://www.linkedin.com/in/gogodze/&quot;</em>,
                            </code>
                        </div>
                        <div>
                            <span>6</span>
                            <code>
                                {" "}
                                github: <em>&quot;https://github.com/gogodze&quot;</em>
                            </code>
                        </div>
                        <div>
                            <span>7</span>
                            <code>{"};"}</code>
                        </div>
                    </div>
                </NotePanel>

            </section>

            <section id="conversation" className="contact-desk" aria-labelledby="conversation-title">
                <div className="conversation-card">
                    <h2 id="conversation-title">What’s on your mind?</h2>
                    <p className="conversation-subtitle">Pick a starting point. We’ll take it from there.</p>
                    <div className="conversation-topics" role="group" aria-label="Conversation topic">
                        {topics.map((item, i) => (
                            <Button key={item.label} variant="plain" aria-pressed={topic === i}
                                    onClick={() => setTopic(i)}>
                <span className="topic-indicator">
                  <Icon name={topic === i ? "check" : "add"} size={10}/>
                </span>
                                {item.label}
                            </Button>
                        ))}
                    </div>
                    <div className="conversation-preview" aria-live="polite">
                        <p>{selected.description}</p>
                        <span>{selected.prompt}</span>
                    </div>
                    <div className="conversation-action">
                        <ButtonLink href={emailHref} endIcon="arrow_outward">
                            Let’s start a conversation
                        </ButtonLink>
                        <span>Opens your email app with a draft.</span>
                    </div>
                    <Button
                        ref={formTriggerRef}
                        variant="plain"
                        className="contact-form-trigger"
                        aria-haspopup="dialog"
                        aria-expanded={formOpen}
                        onClick={() => setFormOpen(true)}
                    >
                        Send a message here
                    </Button>
                </div>
                <ContactFormPopup open={formOpen} onClose={closeForm}/>
                <aside className="contact-direct" aria-labelledby="direct-title">
                    <h2 id="direct-title">
                        Straight to
                        <br/>
                        <span>my inbox.</span>
                    </h2>
                    <p>
                        Email me directly or copy the address for later.
                    </p>
                    <div className="direct-email-row">
                        <a href={`mailto:${profile.email}`}>
                            {profile.email} <Icon name="arrow_outward" size={19}/>
                        </a>
                        <Button
                            variant="plain"
                            onClick={onCopy}
                            aria-label={copied ? "Email address copied" : "Copy email address"}
                            startIcon={copied ? "check" : "content_copy"}
                        />
                    </div>
                    <div className="contact-copy-feedback" role="status">
                        {copied ? "Copied. One step closer to hello." : ""}
                    </div>
                    <a
                        className="contact-github"
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                    >
            <span className="contact-github-icon">
              <Icon name="terminal" size={19}/>
            </span>
                        <span>
              More of the work.<span>Find me on GitHub</span>
            </span>
                        <Icon name="arrow_outward" size={16}/>
                    </a>
                    <div className="contact-local">
                        <span className="contact-local-dot"/>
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
        </div>
    );
}
