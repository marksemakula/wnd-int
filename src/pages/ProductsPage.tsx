import { CallToAction } from '../components/CallToAction'
import { DataTable } from '../components/DataTable'
import { HeatLossChart } from '../components/HeatLossChart'
import { PageHero } from '../components/PageHero'
import { Pattern } from '../components/Pattern'
import { MODULE_ROWS, REFERENCE_SYSTEM, STORAGE_ROWS, TECHNOLOGY_CHOICES } from '../content/products'
import { usePageSetup } from '../lib/usePageSetup'

const COLUMNS = ['Product', 'Output', 'Best suited to'] as const
const WIDTHS = [36, 22, 42] as const

export function ProductsPage() {
  usePageSetup('Products')

  return (
    <>
      <PageHero title="Modules and batteries matched to the site">
        Two module lines and two battery containers cover rooftops, utility-scale arrays and remote microgrids.
      </PageHero>

      <section className="wrap section">
        <h2 className="heading">Solar modules</h2>
        <DataTable caption="Solar modules" columns={COLUMNS} widths={WIDTHS} rows={MODULE_ROWS} />
        <h2 className="heading heading-spaced">Battery storage</h2>
        <DataTable caption="Battery storage" columns={COLUMNS} widths={WIDTHS} rows={STORAGE_ROWS} />
      </section>

      <section className="white">
        <div className="wrap section split">
          <div className="split-half">
            <h2 className="heading">Fewer modules for every megawatt</h2>
            <p className="big-number">30–40%</p>
            <p className="lede">That is the reduction in modules per megawatt when 805 W panels replace 500–550 W panels. The project needs less racking, less DC cabling and fewer hours on the roof.</p>
          </div>
          <div className="split-half">
            <h2 className="heading">Designed for heat</h2>
            <p className="lede">Output lost when cells run 25°C above test conditions:</p>
            <HeatLossChart />
            <p className="lede">Across a tropical asset life of 20 to 30 years, the difference accumulates into delivered energy.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="heading">When to select each technology</h2>
        <div className="grid grid-2">
          {TECHNOLOGY_CHOICES.map(({ name, reasons }) => (
            <div key={name} className="choice">
              <h3 className="choice-tab"><span className="choice-name">{name}</span></h3>
              <ul className="choice-list">
                {reasons.map((reason) => <li key={reason} className="choice-item">{reason}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="dark patterned">
        <Pattern motif="blocks" tone="bold-blue" />
        <div className="wrap section">
          <h2 className="heading heading-light narrow">Reference system: 1 MWp of solar with 1 MW / 2.28 MWh of storage</h2>
          <div className="grid grid-3">
            {REFERENCE_SYSTEM.map(({ title, body }) => (
              <div key={title} className="card card-sky">
                <h3 className="card-title">{title}</h3>
                <p className="plain">{body}</p>
              </div>
            ))}
          </div>
          <p className="footnote">Illustrative configuration. Sizing is set for each project.</p>
        </div>
      </section>

      <CallToAction />
    </>
  )
}
