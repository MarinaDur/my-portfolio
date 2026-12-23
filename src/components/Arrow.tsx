type ArrowProps = {
  /** "↗" for links that leave the site. */
  glyph?: "→" | "↗";
  className?: string;
};

/** Round arrow badge on tiles; turns when its link is hovered (see `.arrow` in globals.css). */
export function Arrow({ glyph = "→", className = "" }: ArrowProps) {
  return (
    <span aria-hidden="true" className={`arrow ${className}`}>
      {glyph}
    </span>
  );
}

type LinkArrowProps = {
  glyph?: "→" | "↗" | "←";
  /** Badge colours; dark ink by default, for light pills and links. */
  className?: string;
};

/**
 * The same round badge as `Arrow`, sized to the text of a pill, link or button, and turning the same way when hovered.
 * Give its link `inline-flex items-center` and a gap so the badge sits clear of the text.
 */
export function LinkArrow({ glyph = "→", className = "bg-ink text-cream" }: LinkArrowProps) {
  return (
    <span
      aria-hidden="true"
      className={`arrow size-[1.75em] text-[0.85em] ${glyph === "←" ? "arrow-back" : ""} ${className}`}
    >
      {glyph}
    </span>
  );
}
