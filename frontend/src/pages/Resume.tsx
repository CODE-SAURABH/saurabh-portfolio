import { Link } from 'react-router-dom'
import { PageIntro } from '../components/public/PageIntro'
import { PublicCta } from '../components/public/PublicCta'
import { projects } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  education,
  experience,
  profile,
  skillGroups,
} from '../data/publicContent'

export default function Resume() {
  usePageTitle('Resume')

  return (
    <>
      <PageIntro
        eyebrow="Resume / The short version"
        title={
          <>
            Experience, skills, and <span className="accent">signal.</span>
          </>
        }
        lede="A concise overview of my background, formatted for reading or printing."
      >
        <div className="resume-actions">
          <button className="button button--primary" type="button" onClick={() => window.print()}>
            Print / Save as PDF <span className="arrow" aria-hidden="true">↓</span>
          </button>
          <a className="text-link" href={`mailto:${profile.email}`}>
            Email me <span aria-hidden="true">→</span>
          </a>
        </div>
      </PageIntro>

      <section className="section section--tight resume-page">
        <div className="container">
          <div className="resume-summary" data-reveal>
            <div>
              <span className="card-label">Profile</span>
              <h2>{profile.name}</h2>
              <p className="resume-role">{profile.role}</p>
            </div>
            <p>{profile.summary}</p>
          </div>

          <div className="split-grid resume-grid">
            <div className="split-block" data-reveal>
              <p className="section-index">01 / Experience</p>
              <div className="resume-list">
                {experience.map((entry) => (
                  <article className="resume-item" key={`${entry.company}-${entry.role}`}>
                    <div className="resume-item-head">
                      <h3>{entry.role}</h3>
                      <span>{entry.period}</span>
                    </div>
                    <p className="resume-company">
                      {entry.company} <span>/</span> {entry.type}
                    </p>
                    <p>{entry.summary}</p>
                    <ul className="timeline-highlights">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div className="split-block" data-reveal style={{ animationDelay: '80ms' }}>
              <p className="section-index">02 / Education</p>
              <div className="resume-list">
                {education.map((entry) => (
                  <article className="resume-item" key={entry.institution}>
                    <div className="resume-item-head">
                      <h3>{entry.institution}</h3>
                      <span>{entry.period}</span>
                    </div>
                    <p className="resume-company">
                      {entry.degree} <span>/</span> {entry.field}
                    </p>
                    <p>{entry.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="resume-skills" data-reveal>
            <p className="section-index">03 / Skills</p>
            <div className="resume-skill-groups">
              {skillGroups.map((group) => (
                <div className="resume-skill-group" key={group.name}>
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

          <div className="resume-projects" data-reveal>
            <p className="section-index">04 / Selected work</p>
            <div className="resume-project-list">
              {projects.slice(0, 4).map((project) => (
                <Link className="resume-project" key={project.slug} to={`/projects/${project.slug}`}>
                  <span>{project.index}</span>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PublicCta
        eyebrow="05 / Next"
        title={
          <>
            The resume is the summary<span className="accent">.</span>
          </>
        }
        body="The work is the detail. If you want to talk about a role, a project, or a problem, the contact page is the place to start."
      />
    </>
  )
}
