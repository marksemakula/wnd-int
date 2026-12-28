import { Link } from 'react-router'
import { CONTACT_PATH } from '../content/site'

export function CallToAction() {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <div className="cta-text">
          <h2 className="cta-title">Which project requires supply next?</h2>
          <p className="cta-body">Submit the specification and receive datasheets, pricing and a lead time.</p>
        </div>
        <Link to={CONTACT_PATH} className="button button-black">Request a quotation</Link>
      </div>
    </section>
  )
}
