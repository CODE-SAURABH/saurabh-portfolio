import { ButtonLink } from '../components/ui/ButtonLink'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <section className="page-head">
      <div className="container">
        <p className="eyebrow">404 / Off the map</p>
        <h1>
          This page doesn&apos;t exist<span className="accent">.</span>
        </h1>
        <p className="page-lede">
          The link may be outdated, or the page may still be in progress. The work is a good place
          to pick up the trail.
        </p>
        <div className="not-found-actions">
          <ButtonLink to="/" variant="primary">
            Back home
          </ButtonLink>
          <ButtonLink to="/projects">Explore the work</ButtonLink>
        </div>
      </div>
    </section>
  )
}
