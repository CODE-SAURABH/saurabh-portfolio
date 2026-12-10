import { Link, useParams } from 'react-router-dom'
import { PublicCta } from '../components/public/PublicCta'
import { labNotes } from '../data/publicContent'
import { usePageTitle } from '../hooks/usePageTitle'
import { NotFoundPage } from './StubPage'

export default function LabNote() {
  const { slug } = useParams()
  const note = labNotes.find((item) => item.slug === slug)
  usePageTitle(note?.title ?? 'Note not found')

  if (!note) {
    return <NotFoundPage />
  }

  const index = labNotes.indexOf(note)
  const nextNote = labNotes[(index + 1) % labNotes.length]

  return (
    <>
      <section className="page-head note-detail-head">
        <div className="container">
          <Link className="text-link text-link--small back-link" to="/lab">
            <span aria-hidden="true">←</span> Lab notes
          </Link>
          <div className="note-detail-meta">
            <span>{note.index}</span>
            <span>{note.topic}</span>
            <span>{note.date}</span>
            <span>{note.readTime}</span>
          </div>
          <h1>{note.title}</h1>
          <p className="page-lede">{note.excerpt}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container note-detail-layout">
          <article className="note-body" data-reveal>
            {note.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>

          <aside className="note-aside" data-reveal style={{ animationDelay: '80ms' }}>
            <span className="card-label">Filed under</span>
            <p>{note.category}</p>
            <span className="card-label">Written</span>
            <p>{note.date}</p>
            <Link className="text-link text-link--small" to="/contact">
              Continue the conversation <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Link className="next-project" to={`/lab/${nextNote.slug}`} data-reveal>
            <span className="card-label">Next note</span>
            <div>
              <h2>{nextNote.title}</h2>
              <span aria-hidden="true">→</span>
            </div>
          </Link>
        </div>
      </section>

      <PublicCta
        eyebrow="Next"
        title={
          <>
            Prefer a <span className="accent">conversation?</span>
          </>
        }
        body="The notes are where I think in public. The contact page is where the conversation can become something concrete."
      />
    </>
  )
}
