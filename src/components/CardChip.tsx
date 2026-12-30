/** Simplified stand-in for the design's chip image, drawn in `currentColor`. */
export default function CardChip() {
  return (
    <svg
      aria-hidden="true"
      width="35"
      height="35"
      viewBox="0 0 35 35"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="shrink-0"
    >
      <rect x="1" y="4" width="33" height="27" rx="6" />
      <rect x="12" y="11" width="11" height="13" rx="3" />
      <path d="M1 13h11M1 22h11M23 13h11M23 22h11M17.5 4v7M17.5 24v7" />
    </svg>
  )
}
