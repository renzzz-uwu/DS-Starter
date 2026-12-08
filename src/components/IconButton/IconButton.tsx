import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./IconButton.css";

/* Figma 393:9506 · imgGroup — the person glyph from asset f867f5199e189f3eed80de0769197dc2dd518fad.svg,
   both paths copied unchanged. The source stroke is a single flat colour, so it follows currentColor:
   --color-on-primary on Primary, --color-text on Secondary. The same geometry appears white on the
   Primary column and dark on the Secondary column of the source sheet. Shown only when the caller
   supplies neither `icon` nor `children`. */
const defaultGlyph = (
  <svg viewBox="-0.5 -0.5 20 20" fill="none" aria-hidden="true">
    <g>
      <path
        d="M18.25 9.5C18.25 14.3325 14.3325 18.25 9.5 18.25C4.66751 18.25 0.75 14.3325 0.75 9.5C0.75 4.66751 4.66751 0.75 9.5 0.75C14.3325 0.75 18.25 4.66751 18.25 9.5Z"
        strokeWidth="1.5"
        stroke="currentColor"
      />
      <path
        d="M16.0375 15.5125C15.05 13.7563 13.375 12.45 11.375 11.9312V11.4813C12.4937 10.8313 13.25 9.63125 13.25 8.25C13.25 6.18125 11.5687 4.5 9.5 4.5C7.43125 4.5 5.75 6.18125 5.75 8.25C5.75 9.6375 6.50625 10.8375 7.625 11.4813V11.9312C5.65 12.4437 3.98125 13.725 2.9875 15.4563"
        strokeWidth="1.5"
        stroke="currentColor"
      />
    </g>
  </svg>
);

export type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Variant */
  variant?: IconButtonVariant;
  /** Figma: Size */
  size?: IconButtonSize;
  /** Figma: Icon — if not given, `children` is used as the icon, then the Figma person glyph. */
  icon?: ReactNode;
  /**
   * What the button does. The button has no visible text, so this becomes its accessible name (aria-label) and its tooltip (title).
   * If you leave it out, a screen reader only says "button".
   */
  label: string;
  children?: ReactNode;
}

/** A button that shows only an icon. It is round, and `label` is its accessible name. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "primary", size = "md", icon, label, className, children, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-iconbutton", `ds-iconbutton--${variant}`, `ds-iconbutton--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-iconbutton" aria-label={label} title={label} {...rest}>
      <span className="ds-iconbutton__icon" aria-hidden>
        {icon ?? children ?? defaultGlyph}
      </span>
    </button>
  );
});
