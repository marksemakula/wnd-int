const CENTRE = 500

/** Corner points of a diamond with the given half-width, centred on the stage. */
const diamond = (reach: number) =>
  `${CENTRE},${CENTRE - reach} ${CENTRE + reach},${CENTRE} ${CENTRE},${CENTRE + reach} ${CENTRE - reach},${CENTRE}`

/** The site's diamond motif at full scale: one flat blue shape with thin outlines, set behind the cut-out photograph. */
export function DiamondStage() {
  return (
    <div aria-hidden="true" className="diamond-stage">
      <svg viewBox="0 0 1000 1000" className="diamond-shape">
        <polygon points={diamond(446)} fill="none" stroke="#0183F3" strokeWidth={2} />
        <polygon points={diamond(396)} fill="#0183F3" />
        <polygon points={diamond(330)} fill="none" stroke="#000000" strokeWidth={2} />
        <polygon points={diamond(264)} fill="none" stroke="#000000" strokeWidth={2} />
      </svg>
    </div>
  )
}
