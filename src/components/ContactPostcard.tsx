import Icon from "./ui/Icon";

export default function ContactPostcard({ time }: { time: string }) {
  return (
    <div className="contact-postcard" aria-label="Based in Georgia, connecting everywhere">
      <div className="postcard-grid" />
      <div className="postcard-orbit orbit-a" />
      <div className="postcard-orbit orbit-b" />
      <div className="postcard-letter" aria-hidden="true">
        <div className="letter-topline">
          <span>TO: DAVIT</span>
          <Icon name="add" size={14} />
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
          <Icon name="arrow_outward" size={22} />
        </div>
      </div>
      <div className="postcard-note">
        <Icon name="mail" size={14} /> A note from Tbilisi.
      </div>
      <div className="postcard-bottom">
        <span>Tbilisi</span>
        <span>{time || "—"} GET</span>
      </div>
    </div>
  );
}
