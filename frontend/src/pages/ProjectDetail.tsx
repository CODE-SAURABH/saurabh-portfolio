import { Link, useParams } from 'react-router-dom'
import { ProjectVisual } from '../components/home/ProjectVisual'
import { PageIntro } from '../components/public/PageIntro'
import { PublicCta } from '../components/public/PublicCta'
import { projects } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'
import { categoryLabels, projectDetails } from '../data/publicContent'
import { NotFoundPage } from './StubPage'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  usePageTitle(project?.title ?? 'Project not found')

  if (!project) {
    return <NotFoundPage />
  }

  const detail = projectDetails[project.slug]
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <>
      <PageIntro
        eyebrow={`Work / ${categoryLabels[project.category]}`}
        title={project.title}
        lede={detail?.summary ?? project.description}
      >
        <div className="detail-meta-row">
          <span>{detail?.role ?? project.type}</span>
          <span>{detail?.timeline ?? project.year}</span>
          <span>{project.technologies.length} technologies</span>
        </div>
      </PageIntro>

      <section className="section section--tight">
        <div className="container project-detail-grid">
          <div className="project-detail-visual" data-reveal>
            <ProjectVisual variant={project.visual} />
          </div>

          <aside className="project-detail-aside" data-reveal style={{ animationDelay: '80ms' }}>
            <div>
              <span className="card-label">Stack</span>
              <div className="tags detail-tags">
                {project.technologies.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {detail?.highlights.length ? (
              <div>
                <span className="card-label">At a glance</span>
                <ul className="highlight-list">
                  {detail.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {detail?.links.length ? (
              <div className="detail-links">
                {detail.links.map((link) => (
                  <a
                    className="text-link"
                    href={link.href}
                    key={link.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            ) : null}

            <Link className="text-link text-link--small" to="/projects">
              <span aria-hidden="true">←</span> All projects
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container case-study-grid">
          <div className="case-study-sections">
            {(detail?.sections ?? []).map((section) => (
              <article className="case-study-section" data-reveal key={section.title}>
                <p className="section-index">{section.overline}</p>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </article>
            ))}
          </div>

          <aside className="case-study-sidebar" data-reveal style={{ animationDelay: '80ms' }}>
            <span className="card-label">Project notes</span>
            <p>
              This case study is a static preview. The full project detail will be served from the
              API when the backend is connected.
            </p>
            <Link className="text-link text-link--small" to="/contact">
              Ask about this project <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Link className="next-project" to={`/projects/${nextProject.slug}`} data-reveal>
            <span className="card-label">Next project</span>
            <div>
              <h2>{nextProject.title}</h2>
              <span aria-hidden="true">→</span>
            </div>
          </Link>
        </div>
      </section>

      <PublicCta
        eyebrow="Next"
        title={
          <>
            Want to go deeper into the <span className="accent">build?</span>
          </>
        }
        body="I am happy to walk through the architecture, the trade-offs, and the parts that did not work the first time."
      />
    </>
  )
}
