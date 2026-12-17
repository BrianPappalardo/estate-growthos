/**
 * Flying Leap Studio wordmark.
 *
 * Two assets exist: the full-color mark (for light backgrounds) and the white
 * mark (for dark backgrounds). Pass `variant="light"` anywhere the logo sits on
 * a dark surface so it never disappears.
 */
const COLOR_LOGO =
  "https://files.leadconnectorhq.com/file/68e59196ce37be1189439353/flying-leap-v3-5.png";
const WHITE_LOGO =
  "https://assets.cdn.filesafe.space/33NL2L4kFbwfFAzRv5DM/media/6ae955f0736386d0dcf64711.png";

export function FlyingLeapLogo({
  className = "h-10",
  variant = "color",
}: {
  className?: string;
  /** "color" for light backgrounds (default), "light" for dark backgrounds. */
  variant?: "color" | "light";
}) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src={variant === "light" ? WHITE_LOGO : COLOR_LOGO}
        alt="Flying Leap Studio"
        className="h-10 sm:h-12 w-auto object-contain"
      />
    </div>
  );
}
