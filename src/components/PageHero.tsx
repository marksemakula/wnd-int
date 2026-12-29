import type { ReactNode } from 'react'
import { Pattern } from './Pattern'

interface PageHeroProps {
  readonly title: string
  readonly children: ReactNode
}

export function PageHero({ title, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Pattern motif="blocks" tone="bold-blue" />
      <div aria-hidden="true" className="facet page-facet-blue" />
      <div className="wrap page-hero-text">
        <h1 className="page-title">{title}</h1>
        <p className="page-intro">{children}</p>
      </div>
    </section>
  )
}
