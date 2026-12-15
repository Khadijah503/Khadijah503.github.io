import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Badge, Chips, CodeButton, DemoButton } from '../components/ui'
import { projectHref } from '../lib/router'

export default function Project({ p, projects }) {
  const idx = projects.findIndex((x) => x.id === p.id)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const hero = p.images?.[0]
  const gallery = p.images?.slice(1) || []
  return (
    <article className="project-page">
      <a className="btn btn-sm back" href="#/projets"><ArrowLeft size={15} aria-hidden="true" /> Tous les projets</a>

      <header className="project-head">
        <p className="eyebrow">{p.cats.join(' · ')}</p>
        <h1>{p.title}</h1>
        <p className="lead">{p.short}</p>
        <p className="project-org">{p.org} · {p.year}</p>
        {p.award && <Badge>{p.award}</Badge>}
        <div className="actions">
          <CodeButton p={p} />
          <DemoButton p={p} />
        </div>
        {!p.repo && p.confidential && <p className="note">{p.confidential}</p>}
      </header>

      {hero && (
        <figure className="card hero-shot">
          <div className="inset-frame"><img src={hero.src} alt={hero.caption || p.title} /></div>
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      )}

      <div className="project-grid">
        <div className="card project-main">
          <h2>Contexte</h2>
          <p>{p.context}</p>
          <h2>Ce qui a été réalisé</h2>
          <ol className="steps">{p.built.map((b, i) => <li key={b}><span className="step-num">{i + 1}</span><span>{b}</span></li>)}</ol>
          <h2>Résultat</h2>
          <p>{p.result}</p>
        </div>
        <aside className="card project-side">
          <h3>Technologies</h3>
          <Chips items={p.stack} />
          <h3>Période</h3>
          <p>{p.year}</p>
          <h3>Cadre</h3>
          <p>{p.org}</p>
          {p.team && (
            <>
              <h3>Équipe</h3>
              <p>{p.team}</p>
            </>
          )}
        </aside>
      </div>

      {gallery.length > 0 && (
        <section className="section">
          <h2 className="section-title">{p.galleryTitle || 'Captures'}</h2>
          <div className="gallery">
            {gallery.map((im) => (
              <figure key={im.src} className={`card ${im.wide ? 'wide' : ''}`}>
                <div className="inset-frame"><img src={im.src} alt={im.caption || ''} loading="lazy" /></div>
                {im.caption && <figcaption>{im.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {p.code && (
        <section className="section">
          <h2 className="section-title">Extrait de code</h2>
          {p.code.note && <p className="lead small">{p.code.note}</p>}
          <div className="code-card">
            <div className="code-bar"><span /><span /><span /><em>{p.code.file}</em></div>
            <pre className="code"><code>{p.code.snippet}</code></pre>
          </div>
        </section>
      )}

      <nav className="pager" aria-label="Autres projets">
        <a className="card card-link" href={projectHref(prev.id)}>
          <span className="muted small"><ArrowLeft size={14} aria-hidden="true" /> Projet précédent</span>
          <strong>{prev.title}</strong>
        </a>
        <a className="card card-link right" href={projectHref(next.id)}>
          <span className="muted small">Projet suivant <ArrowRight size={14} aria-hidden="true" /></span>
          <strong>{next.title}</strong>
        </a>
      </nav>
    </article>
  )
}
