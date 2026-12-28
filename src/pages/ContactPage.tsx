import { PageHero } from '../components/PageHero'
import { QuoteForm } from '../components/QuoteForm'
import { CONTACTS, QUESTIONS } from '../content/contact'
import { usePageSetup } from '../lib/usePageSetup'

export function ContactPage() {
  usePageSetup('Request a quotation')

  return (
    <>
      <PageHero title="Which project requires supply next?">
        Provide the specification and we will respond with datasheets, a quotation and a lead time.
      </PageHero>

      <section className="wrap section split">
        <div className="split-form">
          <h2 className="heading">Request a quotation</h2>
          <QuoteForm />
        </div>
        <div className="split-side">
          <h2 className="heading heading-small">Speak to us directly</h2>
          {CONTACTS.map(({ name, role, email }) => (
            <div key={email} className="ruled">
              <h3 className="subheading">{name}</h3>
              <p className="plain">{role}</p>
              <a href={`mailto:${email}`} className="text-link">{email}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="white">
        <div className="wrap section">
          <h2 className="heading">Questions from buyers</h2>
          <div className="questions">
            {QUESTIONS.map(({ question, answer }) => (
              <details key={question} className="question">
                <summary className="question-title">{question}</summary>
                <p className="question-answer">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
