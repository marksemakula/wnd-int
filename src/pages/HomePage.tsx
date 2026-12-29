import { Link } from 'react-router'
import engineer from '../assets/engineer-portrait.jpg'
import trainee from '../assets/trainee-technician.webp'
import { CallToAction } from '../components/CallToAction'
import { Pattern } from '../components/Pattern'
import { Photo } from '../components/Photo'
import { DiamondStage } from '../components/DiamondStage'
import { EnergyPattern } from '../components/EnergyPattern'
import { KEY_FIGURES, PARTNERSHIP_STAGES, PROCESS_STEPS, SERVICES, SUPPLY_RISKS } from '../content/home'
import { CONTACT_PATH } from '../content/site'
import { usePageSetup } from '../lib/usePageSetup'

/** Natural size of the cut-out, so the browser reserves its space before it loads. */
const TRAINEE_WIDTH = 1372
const TRAINEE_HEIGHT = 2052

export function HomePage() {
  usePageSetup('Solar and battery storage supply')

  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Photo src={engineer} alt="Engineer in a hard hat and safety glasses" focus="50% 40%" />
          <div aria-hidden="true" className="facet facet-wedge" />
          <div aria-hidden="true" className="facet facet-corner" />
        </div>
        <div className="wrap hero-text">
          <div className="hero-copy">
            <h1 className="hero-title">
              Solar and storage, from the factory <span className="highlight">to your port.</span>
            </h1>
            <p className="hero-intro">High-output bifacial solar modules and containerised battery storage, dispatched from Thailand to East Africa, the Pacific, Australia and New Zealand. One supplier remains accountable throughout.</p>
            <div className="actions">
              <Link to={CONTACT_PATH} className="button button-blue">Request a quotation</Link>
              <Link to={CONTACT_PATH} className="button button-outline">Request the datasheets</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Key figures" className="figures">
        <div className="figures-drift"><EnergyPattern /></div>
        <dl className="wrap figures-grid">
          {KEY_FIGURES.map(({ value, label }) => (
            <div key={value} className="figure">
              <dt className="figure-label">{label}</dt>
              <dd className="figure-value">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap section split">
        <div className="split-half">
          <h2 className="heading">A low price wins the tender. <span className="accent">Dependable supply protects the margin.</span></h2>
          <p className="lede">Once a contract is signed, commercial risk shifts to delivery. Shipping dates, compliance documents and warranty response determine whether a project remains profitable.</p>
        </div>
        <div className="split-half">
          {SUPPLY_RISKS.map(({ title, body }) => (
            <div key={title} className="ruled">
              <h3 className="subheading">{title}</h3>
              <p className="plain">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="dark patterned">
        <Pattern motif="blocks" tone="bold-blue" />
        <div className="wrap section">
          <h2 className="heading heading-light narrow">You own the client relationship. We supply and engineer the rest.</h2>
          <div className="grid grid-3">
            {SERVICES.map(({ title, body }) => (
              <div key={title} className="card card-sky">
                <h3 className="card-title">{title}</h3>
                <p className="plain">{body}</p>
              </div>
            ))}
            <Link to="/products" className="card card-link">Review the full product range</Link>
          </div>
        </div>
      </section>

      <section className="white">
        <div className="wrap section">
          <h2 className="heading">Specification to site in five steps</h2>
          <ol className="steps">
            {PROCESS_STEPS.map(({ title, body }, index) => (
              <li key={title} className="step">
                <span aria-hidden="true" className="step-number">{index + 1}</span>
                <h3 className="subheading">{title}</h3>
                <p className="plain">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="people">
        <DiamondStage />
        <div className="wrap people-row">
          <div className="people-figure">
            <img src={trainee} alt="Smiling trainee technician in overalls and a hard hat" className="photo-cutout" width={TRAINEE_WIDTH} height={TRAINEE_HEIGHT} />
          </div>
          <div className="people-copy">
            <h2 className="heading heading-light people-title">Equipment performs only as well as the <span className="highlight">people who run it</span></h2>
            <p className="lede sky">Training is available through SHE IS EMPOWER, the energy arm of SHE IS AI. It equips technicians, operators and facility managers to sustain performance long after the installer has left.</p>
          </div>
          <div className="people-panels">
            <div className="people-panel people-panel-white">
              <h3 className="card-title">Local skills</h3>
              <p className="plain">Technical and operator training, delivered in-country.</p>
            </div>
            <div className="people-panel people-panel-blue">
              <h3 className="card-title">Local partners</h3>
              <p className="plain">In-country partners keep support close to each site.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="patterned">
        <Pattern motif="weave" tone="blue" />
        <div className="wrap section">
          <h2 className="heading narrow">Begin with one project and <span className="accent">expand from there</span></h2>
          <div className="grid grid-3">
            {PARTNERSHIP_STAGES.map(({ title, body }, index) => (
              <div key={title} className="card card-white">
                <p className="tag">Stage {index + 1}</p>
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
