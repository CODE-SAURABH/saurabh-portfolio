import { Link } from 'react-router-dom'
import { PageIntro } from '../components/public/PageIntro'
import { PublicCta } from '../components/public/PublicCta'
import { labNotes } from '../data/publicContent'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Lab() {
  usePageTitle('Lab')

  return (
    <>
      <PageIntro
        eyebrow="Lab / Notes and experiments"
        title={
          <>
            Thinking out loud<span className="accent">.</span>
          </>
        }
        lede="Short engineering notes, experiments, and the questions currently on my desk."
      />

      <section className="section section--tight">
        <div className="container">
          <div className="note-grid">
            {labNotes.map((note, index) => (
              <Link
                className="note-card"
                data-reveal
                key={note.slug}
                style={{ animationDelay: `${index * 70}ms` }}
                to={`/lab/${note.slug}`}
              >
                <div className="note-meta">
                  <span>{note.index}</span>
                  <span>{note.topic}</span>
                </div>
                <h2>{note.title}</h2>
                <p>{note.excerpt}</p>
                <div className="note-foot">
                  <span>{note.date}</span>
                  <span>{note.readTime}</span>
                  <span className="note-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PublicCta
        eyebrow="02 / Next"
        title={
          <>
            Have a question worth <span className="accent">writing down?</span>
          </>
        }
        body="I use the lab to work through ideas in public. If one of these notes connects to something you are building, I would like to hear about it."
      />
    </>
  )
}
