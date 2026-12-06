import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import Icon, { type IconName } from "./Icon";
import "./button.css";

const variants = {
  default: "button",
  accent: "button button-lime",
  "accent-outline": "button button-outline-lime",
  text: "text-link",
  plain: "",
} as const;

type ButtonAppearance = {
  variant?: keyof typeof variants;
  size?: "regular" | "touch";
};

type ButtonContentProps = {
  children?: ReactNode;
  startIcon?: IconName;
  endIcon?: IconName;
  iconSize?: number;
};

function ButtonContent({ children, startIcon, endIcon, iconSize = 16 }: ButtonContentProps) {
  return (
    <>
      {startIcon && <Icon name={startIcon} size={iconSize} />}
      {children}
      {endIcon && <Icon name={endIcon} size={iconSize} />}
    </>
  );
}

function buttonClass(variant: keyof typeof variants, size: ButtonAppearance["size"], className?: string) {
  return [variants[variant], size === "touch" && "button-touch", className].filter(Boolean).join(" ");
}

type ButtonProps = ButtonAppearance & ButtonContentProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "default", size = "regular", className, type = "button", children, startIcon, endIcon, iconSize, ...props },
  ref,
) {
  return (
    <button {...props} ref={ref} type={type} className={buttonClass(variant, size, className) || undefined}>
      <ButtonContent startIcon={startIcon} endIcon={endIcon} iconSize={iconSize}>
        {children}
      </ButtonContent>
    </button>
  );
});

type ButtonLinkProps = ButtonAppearance & ButtonContentProps
  & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function ButtonLink({
  variant = "default", size = "regular", className, children, startIcon, endIcon, iconSize, ...props
}: ButtonLinkProps) {
  return (
    <a {...props} className={buttonClass(variant, size, className) || undefined}>
      <ButtonContent startIcon={startIcon} endIcon={endIcon} iconSize={iconSize}>
        {children}
      </ButtonContent>
    </a>
  );
}
