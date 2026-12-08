import { forwardRef } from "react";
import type { ButtonHTMLAttributes, MouseEvent } from "react";
import { imageUrl } from "@/assets/images";
import "./ServiceTab.css";

export type ServiceTabPicture = "all" | "homes" | "hotels" | "experiences" | "services";

export interface ServiceTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
  /** Figma: the text under the base; also the button's accessible name. */
  label: string;
  /** Figma: Service Icon — one of the five approved pictures in my-assets/images. */
  picture: ServiceTabPicture;
  /** Figma: Status=Selected. The parent group owns single-selection. */
  selected?: boolean;
  /** Called with this item's picture when the button is activated. */
  onSelect?: (picture: ServiceTabPicture) => void;
}

/** A selectable category tile from the Figma "Service tab" set (node 418:3150): a white
 * rounded-square base carrying one approved picture, with Default / Hover / Selected states. */
export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  { label, picture, selected = false, onSelect, onClick, className, type = "button", ...rest },
  ref,
) {
  const url = imageUrl(picture);
  if (url === undefined) throw new Error(`ServiceTab: no approved picture named "${picture}" in my-assets/images`);

  const classes = ["ds-servicetab", selected ? "ds-servicetab--selected" : "", className].filter(Boolean).join(" ");

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    onSelect?.(picture);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-servicetab"
      aria-pressed={selected}
      onClick={handleClick}
      {...rest}
    >
      <span className="ds-servicetab__base" aria-hidden>
        <span className="ds-servicetab__slot">
          <span className="ds-servicetab__tint" />
          <img className="ds-servicetab__picture" src={url} alt="" />
        </span>
      </span>
      <span className="ds-servicetab__label">{label}</span>
    </button>
  );
});
