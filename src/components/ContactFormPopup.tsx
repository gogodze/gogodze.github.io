import { useEffect, useId, useRef } from "react";
import ContactForm from "./ContactForm";

type ContactFormPopupProps = {
  open: boolean;
  onClose: () => void;
};

export default function ContactFormPopup({ open, onClose }: ContactFormPopupProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLInputElement>("input[name='name']")?.focus();
    }
    if (!open && dialog.open) dialog.close();

    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="contact-popup"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <div className="contact-popup-head">
        <div className="section-eyebrow">
          <span /> SEND A MESSAGE
        </div>
        <h2 id={titleId}>
          Let’s talk
          <br />
          <span>here.</span>
        </h2>
        <p id={descriptionId}>A short note is enough. I’ll reply by email.</p>
      </div>
      <ContactForm />
    </dialog>
  );
}
