import "./icon.css";

// Google Material Symbols Outlined. Update the font subset when adding a glyph.
const glyphs = {
  add: "\uE145",
  arrow_back: "\uE5C4",
  arrow_downward: "\uE5DB",
  arrow_forward: "\uE5C8",
  arrow_outward: "\uF8CE",
  arrow_upward: "\uE5D8",
  auto_awesome: "\uE65F",
  check: "\uE668",
  close: "\uE5CD",
  code: "\uE86F",
  content_copy: "\uE14D",
  dark_mode: "\uE51C",
  language: "\uEA07",
  layers: "\uE53B",
  light_mode: "\uE518",
  local_shipping: "\uE558",
  mail: "\uE159",
  menu: "\uE5D2",
  terminal: "\uEB8E",
} as const;

export type IconName = keyof typeof glyphs;

export default function Icon({ name, size = 18, className }: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={className ? `material-icon ${className}` : "material-icon"}
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      {glyphs[name]}
    </span>
  );
}
