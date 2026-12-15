import { useEffect, useState } from 'react'
import { profile, projectCats, projects as rawProjects, experiences, education, awards, skillGroups, about } from './data'

const byDate = (a, b) => (b.date || '').localeCompare(a.date || '')
const projects = [...rawProjects].sort(byDate)
const byId = Object.fromEntries(projects.map((p) => [p.id, p]))

const NAV = [
  { id: 'projets', label: 'Projets' },
  { id: 'experience', label: 'Expérience' },
  { id: 'distinctions', label: 'Distinctions' },
  { id: 'formation', label: 'Formation' },
  { id: 'competences', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
]

/* ---------- routing : #/projet/<id> ouvre une page projet ---------- */
function useRoute() {
  const read = () => {
    const m = window.location.hash.match(/^#\/projet\/([\w-]+)/)
    return m && byId[m[1]] ? m[1] : null
  }
  const [pid, setPid] = useState(read)
  useEffect(() => {
    const on = () => {
      const next = read()
      setPid(next)
      if (next) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return pid
}

const projectHref = (id) => `#/projet/${id}`

function goHome(e, target) {
  e.preventDefault()
  sessionStorage.setItem('scrollTo', target)
  window.location.hash = ''
}

function Header({ onProject }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap header-in">
        <a href="#top" className="logo" onClick={onProject ? (e) => goHome(e, 'top') : undefined}>Khadidiatou Diome</a>
        <nav className="nav">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={onProject ? (e) => goHome(e, n.id) : undefined}>{n.label}</a>
          ))}
        </nav>
        <a className="btn btn-primary btn-sm header-cv" href={profile.cv} download>CV</a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <p className="eyebrow">Data Scientist · Ingénieure IA &amp; Data · Paris</p>
      <h1>Khadidiatou Diome</h1>
      <p className="lead">
        Ingénieure en informatique et télécommunications, en Master 2 Machine Learning à l’Université Paris Cité.
        Je conçois des solutions data et IA, du besoin métier jusqu’à la mise en production : détection d’anomalies,
        NLP et agents IA, streaming temps réel, MLOps.
      </p>
      <div className="actions">
        <a className="btn btn-primary" href={profile.cv} download>Télécharger le CV</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={`mailto:${profile.email}`}>E-mail</a>
      </div>
      <dl className="facts">
        <div><dt>3</dt><dd>premiers prix en hackathon</dd></div>
        <div><dt>18/20</dt><dd>au projet de fin d’études</dd></div>
        <div><dt>2 ans</dt><dd>d’alternance et d’incubation chez Sonatel et Senelec</dd></div>
      </dl>
    </section>
  )
}

function Cover({ p, large }) {
  const img = p.images?.[0]
  if (img) {
    return (
      <div className={`cover ${large ? 'large' : ''} ${img.fit === 'contain' ? 'contain' : ''}`}>
        <img src={img.src} alt={img.caption || p.title} loading="lazy" />
      </div>
    )
  }
  return (
    <div className={`cover empty ${large ? 'large' : ''}`}>
      <span>{p.stack.slice(0, 3).join(' · ')}</span>
    </div>
  )
}

function Featured() {
  const list = projects.filter((p) => p.featured)
  return (
    <div className="cards">
      {list.map((p) => (
        <a key={p.id} className="card" href={projectHref(p.id)}>
          <Cover p={p} />
          <div className="card-body">
            <p className="meta">{p.year}{p.award ? ` · ${p.award}` : ''}</p>
            <h3>{p.title}</h3>
            <p>{p.short}</p>
            <span className="more">Voir le projet</span>
          </div>
        </a>
      ))}
    </div>
  )
}

function OtherProjects() {
  const [cat, setCat] = useState('Tous')
  const others = projects.filter((p) => !p.featured)
  const list = others.filter((p) => cat === 'Tous' || p.cats.includes(cat))
  return (
    <>
      <div className="filters" role="tablist">
        {projectCats.map((c) => {
          const n = c === 'Tous' ? others.length : others.filter((p) => p.cats.includes(c)).length
          if (!n) return null
          return (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
              {c} <span>{n}</span>
            </button>
          )
        })}
      </div>
      <div className="grid3">
        {list.map((p) => (
          <a key={p.id} className="tile" href={projectHref(p.id)}>
            <Cover p={p} />
            <div className="tile-body">
              <p className="meta">{p.year}{p.award ? ` · ${p.award}` : ''}</p>
              <h4>{p.title}</h4>
              <p>{p.short}</p>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}

function Section({ id, title, sub, children }) {
  return (
    <section id={id} className="section wrap">
      <div className="section-head">
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </section>
  )
}

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((x) => (
        <li key={x.title + x.period}>
          <span className="tl-period">{x.period}</span>
          <div>
            <h4>{x.title}</h4>
            <p className="tl-org">{x.org}{x.place && `, ${x.place}`}{x.note && <span className="muted"> · {x.note}</span>}</p>
            {x.points && <ul>{x.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
            {x.project && <a className="inline-link" href={projectHref(x.project)}>Voir le projet</a>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Home() {
  useEffect(() => {
    const id = sessionStorage.getItem('scrollTo')
    if (id) {
      sessionStorage.removeItem('scrollTo')
      document.getElementById(id)?.scrollIntoView()
    }
  }, [])
  return (
    <main>
      <Hero />

      <Section id="projets" title="Projets" sub="Du plus récent au plus ancien. Chaque projet a sa page, avec captures, étapes et code.">
        <Featured />
        <h3 className="subhead">Autres projets</h3>
        <OtherProjects />
      </Section>

      <Section id="experience" title="Expérience">
        <Timeline items={experiences} />
      </Section>

      <Section id="distinctions" title="Distinctions">
        <ol className="timeline">
          {awards.map((a) => (
            <li key={a.event}>
              <span className="tl-period">{a.year}</span>
              <div>
                <h4>{a.title}</h4>
                <p className="tl-org">{a.event}</p>
                <p className="tl-text">{a.text}</p>
                {a.project && byId[a.project] && <a className="inline-link" href={projectHref(a.project)}>Voir le projet</a>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="formation" title="Formation">
        <Timeline items={education} />
        <div className="extras">
          <div>
            <h4>Certifications</h4>
            <ul className="plain">{about.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h4>Langues</h4>
            <ul className="plain">{about.languages.map((l) => <li key={l.name}>{l.name} <span className="muted">· {l.level}</span></li>)}</ul>
          </div>
          <div>
            <h4>Engagement</h4>
            <ul className="plain">
              <li>Déléguée de promotion de 25 étudiants, EPT (2024 à 2026)</li>
              <li>Présidente de la sous-commission Campus Pédagogique (2023)</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="competences" title="Compétences">
        <dl className="skills">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="Contact">
        <div className="contact">
          <p>
            Je recherche un stage de fin d’études de 6 mois en 2027, et je reste ouverte aux opportunités en
            Data Science, Machine Learning, Data Analyse et Data Engineering. Le plus simple est de m’écrire.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </Section>
    </main>
  )
}

function ProjectPage({ id }) {
  const p = byId[id]
  const idx = projects.findIndex((x) => x.id === id)
  const next = projects[(idx + 1) % projects.length]
  const back = (e) => goHome(e, 'projets')
  const gallery = p.images?.slice(1) || []
  return (
    <main className="wrap project">
      <a href="#projets" className="back" onClick={back}>Tous les projets</a>
      <p className="eyebrow">{p.year} · {p.org}</p>
      <h1>{p.title}</h1>
      <p className="lead">{p.short}</p>
      {p.award && <p className="award-line">{p.award}</p>}
      <div className="actions">
        {p.repo && <a className="btn btn-primary" href={p.repo} target="_blank" rel="noreferrer">{p.repoLabel || 'Voir le code sur GitHub'}</a>}
        {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Essayer la démo</a>}
        {!p.repo && p.confidential && <p className="muted small">{p.confidential}</p>}
      </div>

      {p.images?.[0] && (
        <figure className="hero-shot">
          <img src={p.images[0].src} alt={p.images[0].caption || p.title} />
          {p.images[0].caption && <figcaption>{p.images[0].caption}</figcaption>}
        </figure>
      )}

      <div className="project-grid">
        <div className="project-main">
          <h2>Contexte</h2>
          <p>{p.context}</p>
          <h2>Ce que j’ai fait</h2>
          <ol className="steps">{p.built.map((b) => <li key={b}>{b}</li>)}</ol>
          <h2>Résultat</h2>
          <p>{p.result}</p>
        </div>
        <aside className="project-side">
          <h4>Technologies</h4>
          <p>{p.stack.join(', ')}</p>
          <h4>Période</h4>
          <p>{p.year}</p>
          <h4>Cadre</h4>
          <p>{p.org}</p>
        </aside>
      </div>

      {gallery.length > 0 && (
        <>
          <h2 className="gallery-title">{p.galleryTitle || 'Captures'}</h2>
          <div className="gallery">
            {gallery.map((im) => (
              <figure key={im.src} className={im.wide ? 'wide' : ''}>
                <img src={im.src} alt={im.caption || ''} loading="lazy" />
                {im.caption && <figcaption>{im.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </>
      )}

      {p.code && (
        <>
          <h2 className="gallery-title">Extrait de code</h2>
          {p.code.note && <p className="code-note">{p.code.note}</p>}
          <p className="muted small">{p.code.file}</p>
          <pre className="code"><code>{p.code.snippet}</code></pre>
        </>
      )}

      <a className="next" href={projectHref(next.id)}>
        <span className="muted small">Projet suivant</span>
        <span>{next.title}</span>
      </a>
    </main>
  )
}

export default function App() {
  const pid = useRoute()
  return (
    <>
      <Header onProject={!!pid} />
      {pid ? <ProjectPage id={pid} /> : <Home />}
      <footer className="footer wrap">
        <span>Khadidiatou Diome</span>
        <span>Paris</span>
      </footer>
    </>
  )
}
