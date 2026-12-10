import type { ReactNode } from 'react'

interface PageIntroProps {
  eyebrow: string
  title: ReactNode
  lede: string
  children?: ReactNode
}

export function PageIntro({ eyebrow, title, lede, children }: PageIntroProps) {
  return (
    <section className="page-head">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-lede">{lede}</p>
        {children}
      </div>
    </section>
  )
}
