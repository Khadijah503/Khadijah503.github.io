import { projectCats } from '../data'
import { PageHeader, ProjectCard } from '../components/ui'
import { slug } from '../lib/router'

export default function Projects({ projects, params }) {
  const active = projectCats.find((c) => slug(c) === params.filtre) || 'Tous'
  const list = active === 'Tous' ? projects : projects.filter((p) => p.cats.includes(active))
  const count = (c) => (c === 'Tous' ? projects.length : projects.filter((p) => p.cats.includes(c)).length)
  return (
    <>
      <PageHeader eyebrow="Réalisations" title="Projets">
        Du plus récent au plus ancien. Chaque projet a sa page, avec les captures, les étapes et le code.
      </PageHeader>
      <div className="segmented" role="tablist" aria-label="Filtrer les projets">
        {projectCats.map((c) => (
          <a
            key={c}
            role="tab"
            aria-selected={active === c}
            className={active === c ? 'active' : ''}
            href={c === 'Tous' ? '#/projets' : `#/projets?filtre=${slug(c)}`}
          >
            {c} <span className="count">{count(c)}</span>
          </a>
        ))}
      </div>
      <div className="grid-projects">
        {list.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>
    </>
  )
}
