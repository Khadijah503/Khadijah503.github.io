import { ArrowRight, BadgeCheck, Briefcase, GraduationCap, Languages, Users } from 'lucide-react'
import { about, education, engagements, experiences } from '../data'
import { PageHeader } from '../components/ui'
import { projectHref } from '../lib/router'

export default function Parcours() {
  return (
    <>
      <PageHeader eyebrow="À propos" title="Parcours">{about.paragraphs[0]} {about.paragraphs[1]}</PageHeader>

      <section className="section">
        <h2 className="section-title"><Briefcase size={20} aria-hidden="true" /> Expérience</h2>
        <ol className="timeline">
          {experiences.map((e) => (
            <li key={e.title + e.period} className="card timeline-item">
              <span className="period">{e.period}</span>
              <div>
                <h3>{e.title}</h3>
                <p className="org">{e.org}, {e.place}{e.note && <span className="muted"> · {e.note}</span>}</p>
                <ul className="points">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                {e.project && (
                  <a className="btn btn-sm" href={projectHref(e.project)}>Voir le projet <ArrowRight size={15} aria-hidden="true" /></a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="section-title"><GraduationCap size={20} aria-hidden="true" /> Formation</h2>
        <div className="grid-3">
          {education.map((e) => (
            <div key={e.title} className="card edu">
              <span className="period">{e.period}</span>
              <h3>{e.title}</h3>
              <p className="org">{e.org}</p>
              {e.note && <p className="muted">{e.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title"><Users size={20} aria-hidden="true" /> Engagements</h2>
        <div className="grid-2">
          {engagements.map((e) => (
            <div key={e.title} className="card edu">
              <span className="period">{e.period}</span>
              <h3>{e.title}</h3>
              <p className="org">{e.org}</p>
              <p className="muted">{e.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section grid-2">
        <div className="card">
          <h2 className="card-title"><BadgeCheck size={20} aria-hidden="true" /> Certifications</h2>
          <ul className="plain">{about.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div className="card">
          <h2 className="card-title"><Languages size={20} aria-hidden="true" /> Langues</h2>
          <ul className="plain langs">{about.languages.map((l) => <li key={l.name}><strong>{l.name}</strong><span className="muted">{l.level}</span></li>)}</ul>
        </div>
      </section>
    </>
  )
}
