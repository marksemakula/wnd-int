import { CallToAction } from '../components/CallToAction'
import { DataTable } from '../components/DataTable'
import { PageHero } from '../components/PageHero'
import { Pattern } from '../components/Pattern'
import { ASSURANCES, SAFETY_FEATURES, WARRANTY_ROWS } from '../content/assurance'
import { usePageSetup } from '../lib/usePageSetup'

export function AssurancePage() {
  usePageSetup('Assurance and warranty')

  return (
    <>
      <PageHero title="Documentation that withstands scrutiny">
        Certificates, origin records and warranty terms are prepared for clients, funders and customs authorities.
      </PageHero>

      <section className="wrap section">
        <h2 className="heading">Evidence supplied with each order</h2>
        <div className="grid grid-2 grid-roomy">
          {ASSURANCES.map(({ title, body }) => (
            <div key={title} className="topped">
              <h3 className="card-title">{title}</h3>
              <p className="plain">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="white">
        <div className="wrap section">
          <h2 className="heading">Warranty terms</h2>
          <DataTable caption="Warranty terms" columns={['Product', 'Warranty']} widths={[32, 68]} rows={WARRANTY_ROWS} />
        </div>
      </section>

      <section className="dark patterned">
        <Pattern motif="blocks" tone="bold-blue" />
        <div className="wrap section">
          <h2 className="heading heading-light">Battery safety and resilience</h2>
          <div className="grid grid-3">
            {SAFETY_FEATURES.map(({ title, body }) => (
              <div key={title} className="card card-sky">
                <h3 className="card-title">{title}</h3>
                <p className="plain">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  )
}
