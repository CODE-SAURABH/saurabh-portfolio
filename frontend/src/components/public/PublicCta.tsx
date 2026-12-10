import type { ReactNode } from 'react'
import { ButtonLink } from '../ui/ButtonLink'

interface PublicCtaProps {
  eyebrow?: string
  title: ReactNode
  body: string
  to?: string
  label?: string
}

export function PublicCta({
  eyebrow = '04 / Next',
  title,
  body,
  to = '/contact',
  label = 'Start a conversation',
}: PublicCtaProps) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band" data-reveal>
          <div className="cta-copy">
            <p className="section-index">{eyebrow}</p>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
          <ButtonLink to={to} variant="primary">
            {label} <span className="arrow" aria-hidden="true">→</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
