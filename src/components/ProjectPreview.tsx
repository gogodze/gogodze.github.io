import { type Project } from "../constants/portfolio";
import Icon from "./ui/Icon";

export default function ProjectPreview({
  preview,
  decorative = false,
}: {
  preview: NonNullable<Project["preview"]>;
  decorative?: boolean;
}) {
  const Frame = preview.label ? "div" : "figure";

  return (
    <Frame className={preview.label ? "project-preview" : "project-preview project-photo"} aria-hidden={decorative || undefined}>
      {preview.label && (
        <div className="browser-bar" aria-hidden="true">
          <span />
          <span />
          <span />
          <div><Icon name="language" size={8} />{preview.label}</div>
          <Icon name="arrow_outward" size={10} />
        </div>
      )}
      <img
        className="project-screenshot"
        src={preview.image}
        alt={decorative ? "" : preview.alt}
        width={preview.width}
        height={preview.height}
        loading={decorative ? "lazy" : "eager"}
      />
    </Frame>
  );
}
