import { HEAT_LOSSES } from '../content/products'

const SCALE_MAX_PERCENT = 8

export function HeatLossChart() {
  return (
    <dl className="heat-chart">
      {HEAT_LOSSES.map(({ label, percent }, index) => (
        <div key={label} className="heat-row">
          <dt className="heat-label">{label}</dt>
          <dd className="heat-value">
            <span
              aria-hidden="true"
              className={index === 0 ? 'heat-bar heat-bar-strong' : 'heat-bar'}
              style={{ width: `${(percent / SCALE_MAX_PERCENT) * 80}%` }}
            />
            <span className="heat-number">~{percent}%</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
