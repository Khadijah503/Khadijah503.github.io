import { ArrowRight, Medal, Trophy } from 'lucide-react'
import { awards, projects } from '../data'
import { CodeButton, PageHeader } from '../components/ui'
import { projectHref } from '../lib/router'

export default function Awards() {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]))
  return (
    <>
      <PageHeader eyebrow="Reconnaissances" title="Distinctions">
        Prix et sélections obtenus en hackathon et en concours.
      </PageHeader>
      <div className="grid-2">
        {awards.map((a) => {
          const p = byId[a.project]
          const Icon = a.gold ? Trophy : Medal
          return (
            <article key={a.title + a.event} className={`card award ${a.gold ? 'gold' : ''}`}>
              <div className="award-top">
                <span className="icon-orb small"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="period">{a.year}</span>
              </div>
              <h2 className="card-title">{a.title}</h2>
              <p className="org">{a.event}</p>
              <p className="muted">{a.text}</p>
              {p && (
                <div className="card-actions">
                  <a className="btn btn-primary btn-sm" href={projectHref(p.id)}>Voir le projet <ArrowRight size={15} aria-hidden="true" /></a>
                  <CodeButton p={p} size="btn-sm" />
                </div>
              )}
            </article>
          )
        })}
      </div>
    </>
  )
}
