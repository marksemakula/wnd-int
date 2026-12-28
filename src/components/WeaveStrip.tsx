/** Woven band in the brand colours. All shapes are straight-edged. */
export function WeaveStrip() {
  return (
    <svg aria-hidden="true" className="weave" width="100%" height="14">
      <defs>
        <pattern id="weave" width="112" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 14L14 0H28L14 14Z" fill="#0183F3" />
          <path d="M28 14L42 0H56L42 14Z" fill="#FFFFFF" />
          <path d="M56 0L70 14H84L70 0Z" fill="#D9EDFF" />
          <path d="M84 0L98 14H112L98 0Z" fill="#0183F3" />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill="url(#weave)" />
    </svg>
  )
}
