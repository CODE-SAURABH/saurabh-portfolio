import { PageIntro } from '../components/public/PageIntro'
import { PublicCta } from '../components/public/PublicCta'
import { usePageTitle } from '../hooks/usePageTitle'
import { education, experience, skillGroups } from '../data/publicContent'

export default function Experience() {
  usePageTitle('Experience')

  return (
    <>
      <PageIntro
        eyebrow="Experience / The path so far"
        title={
          <>
            Foundations, then <span className="accent">practice.</span>
          </>
        }
        lede="A clear timeline of the roles, responsibilities, and lessons that shaped how I work."
      />

      <section className="section section--tight">
        <div className="container">
          <div className="timeline">
            {experience.map((entry, index) => (
              <article
                className="timeline-item"
                data-reveal
                key={`${entry.company}-${entry.role}`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="timeline-body">
                  <div className="timeline-meta">
                    <span>{entry.period}</span>
                    <span>{entry.type}</span>
                  </div>
                  <h2>{entry.role}</h2>
                  <p className="timeline-company">{entry.company}</p>
                  <p>{entry.summary}</p>
                  <ul className="timeline-highlights">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split-grid">
          <div className="split-block" data-reveal>
            <p className="section-index">01 / Education</p>
            <h2 className="compact-heading">
              The formal layer<span className="accent">.</span>
            </h2>
            <div className="education-list">
              {education.map((entry) => (
                <article className="education-item" key={entry.institution}>
                  <div className="education-meta">
                    <span>{entry.period}</span>
                    <span>{entry.degree}</span>
                  </div>
                  <h3>{entry.institution}</h3>
                  <p className="education-field">{entry.field}</p>
                  <p>{entry.note}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="split-block" data-reveal style={{ animationDelay: '80ms' }}>
            <p className="section-index">02 / Toolkit</p>
            <h2 className="compact-heading">
              The working stack<span className="accent">.</span>
            </h2>
            <div className="skill-summary">
              {skillGroups.map((group) => (
                <div className="skill-summary-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <div className="tags">
                    {group.skills.map((skill) => (
                      <span className="tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PublicCta
        eyebrow="03 / Next"
        title={
          <>
            See the work behind the <span className="accent">timeline.</span>
          </>
        }
        body="The project pages go deeper into the systems, decisions, and trade-offs behind the portfolio."
        to="/projects"
        label="Explore the work"
      />
    </>
  )
}
