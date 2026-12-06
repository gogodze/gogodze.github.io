import { type ReactNode } from "react";
import "./note-panel.css";

type NotePanelProps = {
  as?: "aside" | "div";
  "aria-label"?: string;
  className: string;
  label: string;
  headerEnd: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export default function NotePanel({
  as: Element = "div", "aria-label": ariaLabel, className, label, headerEnd, children, footer,
}: NotePanelProps) {
  return (
    <Element className={`note-panel ${className}`} aria-label={ariaLabel}>
      <div className="note-top">
        <span className="note-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{label}</span>
        <span className="note-top-end">{headerEnd}</span>
      </div>
      {children}
      {footer != null && <div className="note-footer">{footer}</div>}
    </Element>
  );
}
