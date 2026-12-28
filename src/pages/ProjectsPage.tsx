import { CallToAction } from '../components/CallToAction'
import { DataTable } from '../components/DataTable'
import { PageHero } from '../components/PageHero'
import { PROJECT_ROWS, REGION_ROWS } from '../content/projects'
import { usePageSetup } from '../lib/usePageSetup'

export function ProjectsPage() {
  usePageSetup('Regions and projects')

  return (
    <>
      <PageHero title="One hub, four regions, one supply agreement">
        We serve installers, EPC contractors, developers, distributors and institutions that buy at project scale.
      </PageHero>

      <section className="wrap section">
        <h2 className="heading narrow">What each market requires</h2>
        <p className="lede">Every order ships from Thailand’s Eastern Economic Corridor, so requirements across all four regions can sit under a single contract.</p>
        <DataTable caption="Regions served" columns={['Region', 'Market requirement', 'Recommended supply']} widths={[18, 42, 40]} rows={REGION_ROWS} />
      </section>

      <section className="white">
        <div className="wrap section">
          <h2 className="heading">Projects and pipeline</h2>
          <p className="lede">Current and planned destinations for our panels and batteries.</p>
          <DataTable caption="Projects and pipeline" columns={['Region', 'Project type', 'Scope']} widths={[18, 32, 50]} rows={PROJECT_ROWS} />
        </div>
      </section>

      <CallToAction />
    </>
  )
}
