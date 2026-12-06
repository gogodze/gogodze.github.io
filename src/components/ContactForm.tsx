import { useState, type FormEvent, type ChangeEvent } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "./ui/Button";

type ContactFormProps = {
  onSent?: () => void;
};

export default function ContactForm({ onSent }: ContactFormProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = ({ target: { name, value } }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((previous) => ({ ...previous, [name]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus("idle");
    setStatusMessage("");

    emailjs
      .send(
        "service_3t55m4g",
        "template_o4sgdnj",
        {
          name: form.name,
          email: form.email,
          message: form.message,
          title: "Portfolio",
          time: new Date().toLocaleString("en-GB", { timeZone: "Asia/Tbilisi" }),
        },
        "AIabWisXJ3Rthf3RJ",
      )
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          setStatusMessage("Thanks — your message was sent.");
          setForm({ name: "", email: "", message: "" });
          onSent?.();
        },
        () => {
          setLoading(false);
          setStatus("error");
          setStatusMessage("Couldn’t send that. Email me directly instead.");
        },
      );
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-busy={loading}>
      <label>
        <span>Name</span>
        <input
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        <span>Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={5}
          placeholder="What are you working on?"
          value={form.message}
          onChange={handleChange}
          required
        />
      </label>
      <div className="contact-form-actions">
        <Button type="submit" disabled={loading} endIcon="arrow_outward">
          {loading ? "Sending…" : "Send message"}
        </Button>
        <p
          className={`contact-form-status${status !== "idle" ? ` is-${status}` : ""}`}
          role="status"
          aria-live="polite"
        >
          {statusMessage}
        </p>
      </div>
    </form>
  );
}
