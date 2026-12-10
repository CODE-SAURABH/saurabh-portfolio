import { useState } from 'react'
import { ProjectCard } from '../components/home/ProjectCard'
import { PageIntro } from '../components/public/PageIntro'
import { PublicCta } from '../components/public/PublicCta'
import { usePageTitle } from '../hooks/usePageTitle'
import { projects } from '../data/content'
import { categoryLabels } from '../data/publicContent'
import type { ProjectCategory } from '../types/project'

type Filter = 'all' | ProjectCategory

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'ai', label: categoryLabels.ai },
  { value: 'vision', label: categoryLabels.vision },
  { value: 'tools', label: categoryLabels.tools },
  { value: 'product', label: categoryLabels.product },
]

export default function Projects() {
  usePageTitle('Work')
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <>
      <PageIntro
        eyebrow="Work / Selected projects"
        title={
          <>
            Built to be <span className="accent">understood.</span>
          </>
        }
        lede="Case studies across AI systems, computer vision, developer tooling, and product concepts. The common thread is understanding the system end to end."
      />

      <section className="section section--tight">
        <div className="container">
          <div
            className="filter-row"
            data-reveal
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((filter) => (
              <button
                className="filter-chip"
                key={filter.value}
                type="button"
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
                <span>
                  {filter.value === 'all'
                    ? projects.length
                    : projects.filter((project) => project.category === filter.value).length}
                </span>
              </button>
            ))}
          </div>

          <div className="project-grid projects-page-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                variant={
                  visibleProjects.length === 1 || (index === 0 && activeFilter === 'all')
                    ? 'feature'
                    : 'third'
                }
              />
            ))}
          </div>
        </div>
      </section>

      <PublicCta
        eyebrow="02 / Next"
        title={
          <>
            Have a problem worth making <span className="accent">clearer?</span>
          </>
        }
        body="I am open to conversations about AI engineering, software roles, and projects where thoughtful systems matter."
      />
    </>
  )
}
