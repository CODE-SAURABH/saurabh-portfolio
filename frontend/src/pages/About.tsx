import { Link } from 'react-router-dom'
import { PageIntro } from '../components/public/PageIntro'
import { usePageTitle } from '../hooks/usePageTitle'
import { PublicCta } from '../components/public/PublicCta'
import { principles } from '../data/content'
import {
  aboutParagraphs,
  education,
  profile,
  skillGroups,
} from '../data/publicContent'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <PageIntro
        eyebrow="About / The human layer"
        title={
          <>
            Curious about the <span className="accent">how.</span>
            <br />
            Intentional about the <span className="accent">why.</span>
          </>
        }
        lede="The longer story: education, the move into software, and the questions that keep pulling me toward AI."
      />

      <section className="section section--tight">
        <div className="container about-page-grid">
          <article className="about-story" data-reveal>
            <span className="card-label">A short version</span>
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="about-links">
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href={`mailto:${profile.email}`}>
                Email <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          <aside className="profile-panel" data-reveal style={{ animationDelay: '80ms' }}>
            <div className="profile-mark">
              <span>
                SP<span className="accent">.</span>
              </span>
            </div>
            <dl className="profile-facts">
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Applied AI / backend</dd>
              </div>
              <div>
                <dt>Currently</dt>
                <dd>{profile.availability}</dd>
              </div>
            </dl>
            <p className="profile-note">
              <i className="status-dot" /> Building in public, one system at a time.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <p className="section-index">01 / Operating principles</p>
              <h2>
                How I try to work<span className="accent">.</span>
              </h2>
            </div>
            <p className="section-intro">
              These are the habits I keep returning to when a project gets complicated or a demo
              starts looking too clean.
            </p>
          </div>

          <div className="principle-grid">
            {principles.map((principle, index) => (
              <article
                className="principle-card"
                data-reveal
                key={principle.index}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="principle-index">{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split-grid">
          <div className="split-block" data-reveal>
            <p className="section-index">02 / Education</p>
            <h2 className="compact-heading">
              Foundations first<span className="accent">.</span>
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
            <p className="section-index">03 / Toolkit</p>
            <h2 className="compact-heading">
              What I build with<span className="accent">.</span>
            </h2>
            <div className="skill-summary">
              {skillGroups.map((group) => (
                <div className="skill-summary-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <p>{group.description}</p>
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
            <Link className="text-link" to="/resume">
              See the full resume <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <PublicCta
        eyebrow="04 / Next"
        title={
          <>
            Want the longer version<span className="accent">?</span>
          </>
        }
        body="The resume has the concise timeline. The contact page is the fastest way to start a conversation."
        to="/resume"
        label="Open the resume"
      />
    </>
  )
}
