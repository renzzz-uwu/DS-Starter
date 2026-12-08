import { forwardRef } from "react";
import type { ReactElement } from "react";
import "./Icon.css";

export type IconName =
  | "add"
  | "close"
  | "search"
  | "typeprofile"
  | "typemenu"
  | "typesearch"
  | "typeredirect"
  | "typeprevious"
  | "typenext";
export type IconSize = "sm" | "md" | "lg";
export type IconTone = "inherit" | "default" | "secondary";

export interface IconProps {
  /** One name from a fixed list of icons whose source has been checked. */
  name: IconName;
  /** Size when the icon is shown on its own. Inside an IconButton, it follows the parent slot's size. */
  size?: IconSize;
  /** With inherit, the icon follows the parent's semantic color. */
  tone?: IconTone;
  /** Decorative icons are hidden from screen readers; meaningful mode (false) requires a label. */
  decorative?: boolean;
  /** The accessible name in meaningful mode. Do not provide it in decorative mode. */
  label?: string;
}

/**
 * Original sources in this repository for the approved spec Icon revision 2. Every viewBox is 0 0 16 16.
 * add: src/components/IconButton/IconButton.stories.tsx
 * close: src/components/Modal/Modal.tsx
 * search: src/components/Search/Search.tsx
 * The original geometry, stroke and fill are kept unchanged. These are not student Figma assets.
 *
 * Revision 3 (2026-12-09): six student Figma glyphs, approved vectors in my-assets/icons, each
 * 24x24 (`viewBox="0 0 24 24"`) with stroke-width 1.5 and a single source colour, so the stroke
 * follows currentColor. Paths are copied unchanged from the named file:
 * typeprofile: my-assets/icons/typeprofile.svg · typemenu: my-assets/icons/typemenu.svg
 * typesearch: my-assets/icons/typesearch.svg · typeredirect: my-assets/icons/typeredirect.svg
 * typeprevious: my-assets/icons/typeprevious.svg · typenext: my-assets/icons/typenext.svg
 */
const glyphs: Record<IconName, { viewBox: string; shape: ReactElement }> = {
  add: {
    viewBox: "0 0 16 16",
    shape: <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" fill="none" />,
  },
  close: {
    viewBox: "0 0 16 16",
    shape: <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth={1.5} fill="none" strokeLinecap="round" />,
  },
  search: {
    viewBox: "0 0 16 16",
    shape: (
      <>
        <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth={1.5} fill="none" />
        <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </>
    ),
  },
  typeprofile: {
    viewBox: "0 0 24 24",
    shape: (
      <>
        <path
          d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
          strokeWidth="1.5"
          stroke="currentColor"
          fill="none"
        />
        <path
          d="M19.8451 19.215C18.6601 17.1075 16.6501 15.54 14.2501 14.9175V14.3775C15.5926 13.5975 16.5001 12.1575 16.5001 10.5C16.5001 8.0175 14.4826 6 12.0001 6C9.51756 6 7.50006 8.0175 7.50006 10.5C7.50006 12.165 8.40756 13.605 9.75006 14.3775V14.9175C7.38006 15.5325 5.37756 17.07 4.18506 19.1475"
          strokeWidth="1.5"
          stroke="currentColor"
          fill="none"
        />
      </>
    ),
  },
  typemenu: {
    viewBox: "0 0 24 24",
    shape: <path d="M2 11.7143H22M2 17.4286H22M2 6H22" strokeWidth="1.5" stroke="currentColor" fill="none" />,
  },
  typesearch: {
    viewBox: "0 0 24 24",
    shape: (
      <>
        <path d="M14.9163 14.9163L21.1663 21.1663" strokeWidth="1.5" stroke="currentColor" fill="none" />
        <path
          d="M17.0002 9.91681C17.0002 13.8289 13.8289 17.0002 9.91681 17.0002C6.00481 17.0002 2.8335 13.8289 2.8335 9.91681C2.8335 6.00481 6.00481 2.8335 9.91681 2.8335C13.8289 2.8335 17.0002 6.00481 17.0002 9.91681Z"
          strokeWidth="1.5"
          stroke="currentColor"
          fill="none"
        />
      </>
    ),
  },
  typeredirect: {
    viewBox: "0 0 24 24",
    shape: (
      <path
        d="M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21"
        strokeWidth="1.5"
        stroke="currentColor"
        fill="none"
      />
    ),
  },
  typeprevious: {
    viewBox: "0 0 24 24",
    shape: (
      <path
        d="M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2"
        strokeWidth="1.5"
        stroke="currentColor"
        fill="none"
      />
    ),
  },
  typenext: {
    viewBox: "0 0 24 24",
    shape: (
      <path
        d="M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22"
        strokeWidth="1.5"
        stroke="currentColor"
        fill="none"
      />
    ),
  },
};

/** A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = "md", tone = "inherit", decorative = true, label },
  ref,
) {
  if (!Object.hasOwn(glyphs, name)) throw new Error(`Icon: name is not registered: ${String(name)}`);
  if (decorative && label !== undefined) throw new Error("Icon: do not provide a label in decorative mode.");
  if (!decorative && (typeof label !== "string" || label.trim().length === 0)) {
    throw new Error("Icon: meaningful mode needs a non-empty label.");
  }

  const glyph = glyphs[name];

  return (
    <svg
      ref={ref}
      className={`ds-icon ds-icon--${size} ds-icon--${tone}`}
      data-testid="ds-icon"
      viewBox={glyph.viewBox}
      fill="currentColor"
      focusable="false"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {glyph.shape}
    </svg>
  );
});
