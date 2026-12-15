import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  profile, projectCats, projects, pipelineSteps, journeySteps, timeline, experiences, awards,
  skillGroups, about,
} from './data'

const VIEWS = [
  { id: 'accueil', label: 'Accueil', icon: '⌂' },
  { id: 'projets', label: 'Projets', icon: '◧' },
  { id: 'parcours', label: 'Parcours', icon: '↗' },
  { id: 'competences', label: 'Compétences', icon: '✦' },
  { id: 'apropos', label: 'À propos', icon: '☺' },
  { id: 'contact', label: 'Contact', icon: '✉' },
]
const byId = Object.fromEntries(projects.map((p) => [p.id, p]))

/* ---------------- hooks ---------------- */

function useRoute() {
  const read = () => {
    const v = window.location.hash.replace('#/', '').split('?')[0]
    return VIEWS.some((x) => x.id === v) ? v : 'accueil'
  }
  const [view, setView] = useState(read)
  useEffect(() => {
    const on = () => setView(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((v) => {
    if (window.location.hash !== `#/${v}`) window.location.hash = `/${v}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])
  return [view, go]
}

function useFileExists(url) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    fetch(url, { method: 'HEAD' })
      .then((r) => setOk(r.ok && !(r.headers.get('content-type') || '').includes('text/html')))
      .catch(() => setOk(false))
  }, [url])
  return ok
}

function useCopy() {
  const [copied, setCopied] = useState('')
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(text)
      setTimeout(() => setCopied(''), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }
  return [copied, copy]
}

/* ---------------- project visuals ---------------- */

function Visual({ p, big }) {
  if (p.visual === 'tree')
    return (
      <div className={`viz tree ${big ? 'big' : ''}`}>
        <div className="node dark">Obligation peu liquide</div>
        <div className="row3"><div className="node">Émetteur</div><div className="node">Séniorité</div><div className="node">Secteur</div></div>
        <div className="node dashed">Interpolation des courbes</div>
        <div className="node accent">Z-spread (bps)</div>
      </div>
    )
  if (p.visual === 'pipeline')
    return (
      <div className={`viz pipe ${big ? 'big' : ''}`}>
        {(p.steps || pipelineSteps).map((s, i, all) => (
          <div key={s} className={`node step ${i === all.length - 1 ? 'dark' : ''}`} style={{ '--i': i }}>
            <span>{i + 1}</span>{s}
          </div>
        ))}
      </div>
    )
  if (p.visual === 'journey')
    return (
      <div className={`viz journey ${big ? 'big' : ''}`}>
        {(p.steps || journeySteps).map((s, i) => (
          <div key={s} className="jstep" style={{ '--i': i }}>
            <span>{i + 1}</span>
            <small>{s}</small>
          </div>
        ))}
      </div>
    )
  if (p.visual === 'vitals')
    return (
      <div className={`viz vitals ${big ? 'big' : ''}`}>
        <div className="band">
          <svg viewBox="0 0 200 46" className="ecg" aria-hidden="true">
            <polyline points="0,23 40,23 50,23 58,6 66,40 74,23 110,23 120,23 128,6 136,40 144,23 200,23" />
          </svg>
          <div className="reads"><div><small>Temp.</small>37,2°</div><div><small>SpO2</small>98%</div><div><small>BPM</small>72</div></div>
        </div>
      </div>
    )
  return <div className={`viz glyph ${big ? 'big' : ''}`}>{p.glyph}</div>
}

/* ---------------- navigation ---------------- */

function Nav({ view, go, openSearch }) {
  const tabsRef = useRef(null)
  const [pill, setPill] = useState({ left: 0, width: 0 })
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabsRef.current?.querySelector(`[data-id="${view}"]`)
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [view])

  return (
    <>
      <header className="topbar">
        <button className="brand" onClick={() => go('accueil')}>
          <span className="brand-mark">KD</span>
          <span className="brand-name">Khadidiatou Diome</span>
        </button>
        <nav className="tabs" ref={tabsRef}>
          <span className="pill" style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />
          {VIEWS.map((v) => (
            <button key={v.id} data-id={v.id} className={view === v.id ? 'on' : ''} onClick={() => go(v.id)}>
              {v.label}
            </button>
          ))}
        </nav>
        <button className="search-btn" onClick={openSearch} aria-label="Rechercher">
          <span>⌕</span> <kbd>⌘K</kbd>
        </button>
      </header>
      <nav className="dock">
        {VIEWS.map((v) => (
          <button key={v.id} className={view === v.id ? 'on' : ''} onClick={() => go(v.id)}>
            <span>{v.icon}</span>
            <small>{v.label}</small>
          </button>
        ))}
      </nav>
    </>
  )
}

/* ---------------- views ---------------- */

function Home({ go, open }) {
  const [photoOk, setPhotoOk] = useState(true)
  const hasCv = useFileExists(profile.cv)
  const feat = projects.filter((p) => p.featured)
  const [fi, setFi] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setFi((i) => (i + 1) % feat.length), 4200)
    return () => clearInterval(t)
  }, [feat.length])
  const cur = feat[fi]

  return (
    <div className="bento">
      <section className="tile t-hero">
        <span className="eyebrow">{profile.role}</span>
        <h1>
          Khadidiatou
          <br />
          <span className="stroke">Diome</span>
        </h1>
        <p>{profile.intro}</p>
        <div className="hero-actions">
          <button className="btn dark" onClick={() => go('projets')}>Explorer mes projets →</button>
          {profile.github && <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          {hasCv && <a className="btn ghost" href={profile.cv} download>CV ↓</a>}
        </div>
      </section>

      <section className="tile t-photo" onClick={() => go('apropos')} role="button" tabIndex={0}>
        {photoOk
          ? <img src={profile.photo} alt="Khadidiatou Diome" onError={() => setPhotoOk(false)} />
          : <div className="mono"><span>K</span><span>D</span></div>}
        <span className="photo-tag"><i className="flag" /> {profile.location}</span>
      </section>

      <button className="tile t-stat gold a-s1" onClick={() => go('parcours')}>
        <strong>3×</strong>
        <span>premiers prix en hackathon</span>
        <em>Voir les distinctions →</em>
      </button>
      <button className="tile t-stat a-s2" onClick={() => open('aiops')}>
        <strong>18/20</strong>
        <span>à la soutenance de mon projet de fin d’études</span>
        <em>Voir le projet →</em>
      </button>

      <section className="tile t-feature" onClick={() => open(cur.id)} role="button" tabIndex={0}>
        <div className="feature-visual" key={cur.id}>
          <Visual p={cur} />
        </div>
        <div className="feature-body">
          <span className="eyebrow">Projet phare · {fi + 1}/{feat.length}</span>
          <h3 key={cur.title}>{cur.title}</h3>
          <p>{cur.short}</p>
          {cur.award && <span className="award">★ {cur.award}</span>}
        </div>
        <div className="dots" onClick={(e) => e.stopPropagation()}>
          {feat.map((p, i) => (
            <button key={p.id} className={i === fi ? 'on' : ''} onClick={() => setFi(i)} aria-label={p.title} />
          ))}
        </div>
      </section>

      <section className="tile t-quote">
        <span className="qmark">“</span>
        <p>{profile.quote}</p>
      </section>

      <button className="tile t-skills" onClick={() => go('competences')}>
        <span className="eyebrow">Compétences</span>
        <div className="marquee">
          <div className="track">
            {[...skillGroups.flatMap((g) => g.items.slice(0, 4)), ...skillGroups.flatMap((g) => g.items.slice(0, 4))].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
        <div className="marquee">
          <div className="track rev">
            {[...skillGroups.flatMap((g) => g.items.slice(4, 8)), ...skillGroups.flatMap((g) => g.items.slice(4, 8))].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </div>
        <em>Voir ma boîte à outils →</em>
      </button>

      <button className="tile t-stat a-s3" onClick={() => go('parcours')}>
        <strong>~2 ans</strong>
        <span>d’alternances et d’incubation chez Sonatel et Senelec</span>
        <em>Voir le parcours →</em>
      </button>

      <button className="tile t-contact" onClick={() => go('contact')}>
        <span className="eyebrow">Contact</span>
        <h3>Travaillons ensemble.</h3>
        <span className="arrow">→</span>
      </button>
    </div>
  )
}

function Projects({ open }) {
  const [cat, setCat] = useState('Tous')
  const list = projects.filter((p) => cat === 'Tous' || p.cats.includes(cat))
  return (
    <div className="view">
      <ViewHead eyebrow="Projets" title="Ce que j’ai construit" sub="Cliquez sur un projet pour ouvrir sa fiche complète." />
      <div className="filters">
        {projectCats.map((c) => {
          const n = c === 'Tous' ? projects.length : projects.filter((p) => p.cats.includes(c)).length
          return (
            <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
              {c} <span>{n}</span>
            </button>
          )
        })}
      </div>
      <div className="pgrid" key={cat}>
        {list.map((p, i) => (
          <button key={p.id} className={`pcard ${p.featured ? 'feat' : ''}`} style={{ '--d': `${i * 45}ms` }} onClick={() => open(p.id)}>
            <div className="pcard-visual"><Visual p={p} /></div>
            <div className="pcard-body">
              <div className="pcard-top">
                <span>{p.year}</span>
                {p.award && <span className="award sm">★ {p.award}</span>}
                {!p.award && p.repo && <span className="code-tag">{'</>'} Code</span>}
              </div>
              <h3>{p.title}</h3>
              <p>{p.short}</p>
              <div className="tags">{p.stack.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

const TYPE_CLASS = { Prix: 't-prix', Formation: 't-form', 'Expérience': 't-exp', Projet: 't-proj', Engagement: 't-eng' }

function Parcours({ open }) {
  const [year, setYear] = useState(timeline[0].year)
  const [type, setType] = useState('Tout')
  const entry = timeline.find((t) => t.year === year)
  const types = ['Tout', 'Expérience', 'Formation', 'Prix', 'Projet', 'Engagement']
  const events = entry.events.filter((e) => type === 'Tout' || e.type === type)
  return (
    <div className="view">
      <ViewHead eyebrow="Parcours" title="Année après année" sub="Choisissez une année sur la frise pour voir ce qui s’y est passé." />
      <div className="years">
        <div className="years-line" />
        {timeline.map((t) => (
          <button key={t.year} className={t.year === year ? 'on' : ''} onClick={() => setYear(t.year)}>
            <i />
            <span>{t.year}</span>
            <small>{t.events.length}</small>
          </button>
        ))}
      </div>
      <div className="types">
        {types.map((t) => (
          <button key={t} className={`${type === t ? 'on' : ''} ${TYPE_CLASS[t] || ''}`} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <div className="parcours-grid">
        <div className="events" key={year + type}>
          {events.length === 0 && <p className="empty">Rien de ce type cette année-là.</p>}
          {events.map((e, i) => (
            <div key={e.title} className="event" style={{ '--d': `${i * 60}ms` }}>
              <span className={`etype ${TYPE_CLASS[e.type]}`}>{e.type}</span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              {e.project && <button className="link" onClick={() => open(e.project)}>Voir le projet →</button>}
            </div>
          ))}
        </div>
        <aside className="side">
          <div className="panel">
            <h4>Expérience</h4>
            {experiences.map((x) => (
              <button key={x.title} className="side-item" onClick={() => x.project && open(x.project)} disabled={!x.project}>
                <small>{x.period}</small>
                <b>{x.title}</b>
                <span>{x.org}{x.note && <em> · {x.note}</em>}</span>
              </button>
            ))}
          </div>
          <div className="panel">
            <h4>Distinctions</h4>
            {awards.map((a) => (
              <button key={a.event} className={`side-item ${a.gold ? 'gold' : ''}`} onClick={() => open(a.project)}>
                <small>{a.year}</small>
                <b>{a.gold ? '🏆 ' : ''}{a.title}</b>
                <span>{a.event}</span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}

function Skills({ open }) {
  const [g, setG] = useState(0)
  const [skill, setSkill] = useState('Python')
  const related = useMemo(
    () => projects.filter((p) => p.stack.some((s) => s.toLowerCase() === skill.toLowerCase())),
    [skill],
  )
  const group = skillGroups[g]
  return (
    <div className="view">
      <ViewHead eyebrow="Compétences" title="Ma boîte à outils" sub="Choisissez un domaine, puis cliquez sur une compétence pour voir où je l’ai utilisée." />
      <div className="skills-layout">
        <div className="groups">
          {skillGroups.map((x, i) => (
            <button key={x.title} className={i === g ? 'on' : ''} onClick={() => setG(i)}>
              <span className="gicon">{x.icon}</span>
              <b>{x.title}</b>
              <small>{x.items.length}</small>
            </button>
          ))}
        </div>
        <div className="skills-main">
          <div className="panel chips-panel" key={g}>
            <h4>{group.title}</h4>
            <div className="chips">
              {group.items.map((s, i) => {
                const n = projects.filter((p) => p.stack.some((t) => t.toLowerCase() === s.toLowerCase())).length
                return (
                  <button key={s} className={`chip ${skill === s ? 'on' : ''}`} style={{ '--d': `${i * 30}ms` }} onClick={() => setSkill(s)}>
                    {s}{n > 0 && <span>{n}</span>}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="panel related" key={skill}>
            <h4>Projets avec <em>{skill}</em></h4>
            {related.length === 0 ? (
              <p className="empty">Compétence acquise en formation et en cours : pas encore de projet public à montrer ici.</p>
            ) : (
              <div className="related-list">
                {related.map((p) => (
                  <button key={p.id} onClick={() => open(p.id)}>
                    <span className="rglyph"><Visual p={{ ...p, visual: 'glyph', glyph: p.glyph || '★' }} /></span>
                    <span><b>{p.title}</b><small>{p.org}</small></span>
                    <i>→</i>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function About({ go }) {
  const [trait, setTrait] = useState(0)
  const [step, setStep] = useState(0)
  return (
    <div className="view">
      <ViewHead eyebrow="À propos" title="Qui je suis" />
      <div className="about-grid">
        <div className="panel bio">
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <button className="btn dark" onClick={() => go('contact')}>Me contacter →</button>
        </div>
        <div className="panel traits">
          <h4>En quelques mots</h4>
          <div className="trait-list">
            {about.traits.map((t, i) => (
              <button key={t.name} className={i === trait ? 'on' : ''} onClick={() => setTrait(i)}>{t.name}</button>
            ))}
          </div>
          <p className="trait-text" key={trait}>{about.traits[trait].text}</p>
        </div>
        <div className="panel vision">
          <h4>Où je vais</h4>
          <div className="steps">
            {about.vision.map((v, i) => (
              <button key={v.label} className={i === step ? 'on' : ''} onClick={() => setStep(i)}>
                <span>{i + 1}</span>{v.label}
              </button>
            ))}
          </div>
          <p className="trait-text" key={step}>{about.vision[step].text}</p>
        </div>
        <div className="panel langs">
          <h4>Langues</h4>
          {about.languages.map((l) => (
            <div key={l.name} className="lang">
              <div><b>{l.name}</b><span>{l.level}</span></div>
              <div className="bar"><i style={{ '--w': `${l.pct}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="panel certs">
          <h4>Certifications</h4>
          {about.certifications.map((c) => <div key={c} className="cert">✓ {c}</div>)}
          <h4 className="mt">Centres d’intérêt</h4>
          <div className="chips static">{about.interests.map((x) => <span key={x} className="chip">{x}</span>)}</div>
        </div>
      </div>
    </div>
  )
}

function Contact() {
  const [copied, copy] = useCopy()
  const rows = [
    { label: 'E-mail universitaire', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'E-mail personnel', value: profile.emailPerso, href: `mailto:${profile.emailPerso}` },
  ]
  return (
    <div className="view">
      <div className="contact-card">
        <span className="eyebrow light">Contact</span>
        <h2>Construisons quelque chose d’utile.</h2>
        <p>Ouverte aux opportunités en Data Science, Machine Learning, Data Analyse et Data Engineering, dont un stage de fin d’études de 6 mois en 2027. Écrivez-moi, je réponds rapidement.</p>
        <div className="contact-rows">
          {rows.map((r) => (
            <div key={r.label} className="crow">
              <a href={r.href}><small>{r.label}</small>{r.value}</a>
              <button onClick={() => copy(r.value)}>{copied === r.value ? 'Copié ✓' : 'Copier'}</button>
            </div>
          ))}
        </div>
        <div className="contact-actions">
          <a className="btn light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          {profile.github && <a className="btn outline" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          <a className="btn outline" href={`mailto:${profile.email}`}>Écrire un e-mail</a>
        </div>
      </div>
    </div>
  )
}

function ViewHead({ eyebrow, title, sub }) {
  return (
    <div className="view-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}

/* ---------------- drawer & search ---------------- */

function Drawer({ id, setId }) {
  const order = projects.map((p) => p.id)
  const idx = order.indexOf(id)
  const p = byId[id]
  const prev = () => setId(order[(idx - 1 + order.length) % order.length])
  const next = () => setId(order[(idx + 1) % order.length])
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setId(null)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })
  return (
    <div className="drawer-back" onClick={() => setId(null)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="drawer-top">
          <button onClick={() => setId(null)} aria-label="Fermer">✕</button>
          <span>{idx + 1} / {order.length}</span>
          <div>
            <button onClick={prev} aria-label="Précédent">←</button>
            <button onClick={next} aria-label="Suivant">→</button>
          </div>
        </div>
        <div className="drawer-content" key={id}>
          <div className="drawer-visual"><Visual p={p} big /></div>
          <span className="eyebrow">{p.year} · {p.cats.join(' · ')}</span>
          <h2>{p.title}</h2>
          <p className="org">{p.org}</p>
          {p.award && <span className="award">★ {p.award}</span>}
          {(p.repo || p.demo) && (
            <div className="plinks">
              {p.repo && <a className="btn dark sm" href={p.repo} target="_blank" rel="noreferrer">{p.repoLabel || 'Voir le code'} ↗</a>}
              {p.demo && <a className="btn ghost sm" href={p.demo} target="_blank" rel="noreferrer">Essayer la démo ↗</a>}
            </div>
          )}
          {p.confidential && <p className="conf">🔒 {p.confidential}</p>}
          <h4>Le contexte</h4>
          <p>{p.context}</p>
          <h4>Ce que j’ai construit</h4>
          <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
          <h4>Le résultat</h4>
          <p>{p.result}</p>
          <h4>Technologies</h4>
          <div className="tags">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </aside>
    </div>
  )
}

function Search({ close, go, open }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const items = useMemo(() => {
    const all = [
      ...VIEWS.map((v) => ({ kind: 'Page', label: v.label, run: () => go(v.id) })),
      ...projects.map((p) => ({ kind: 'Projet', label: p.title, sub: p.short, run: () => open(p.id) })),
      ...skillGroups.flatMap((g) => g.items.map((s) => ({ kind: 'Compétence', label: s, sub: g.title, run: () => go('competences') }))),
      ...timeline.flatMap((t) => t.events.map((e) => ({ kind: t.year, label: e.title, sub: e.text, run: () => (e.project ? open(e.project) : go('parcours')) }))),
    ]
    const n = q.trim().toLowerCase()
    return (n ? all.filter((x) => `${x.label} ${x.sub || ''} ${x.kind}`.toLowerCase().includes(n)) : all.slice(0, 10)).slice(0, 12)
  }, [q, go, open])
  const run = (x) => {
    close()
    x.run()
  }
  return (
    <div className="search-back" onClick={close}>
      <div className="search" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          placeholder="Rechercher un projet, une compétence, une année…"
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0) }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
            if (e.key === 'Enter' && items[sel]) run(items[sel])
            if (e.key === 'Escape') close()
          }}
        />
        <div className="results">
          {items.length === 0 && <p className="empty">Aucun résultat.</p>}
          {items.map((x, i) => (
            <button key={x.kind + x.label + i} className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => run(x)}>
              <span className="rk">{x.kind}</span>
              <span className="rl"><b>{x.label}</b>{x.sub && <small>{x.sub}</small>}</span>
            </button>
          ))}
        </div>
        <div className="search-foot">↑↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer</div>
      </div>
    </div>
  )
}

/* ---------------- app ---------------- */

export default function App() {
  const [view, go] = useRoute()
  const [pid, setPid] = useState(null)
  const [search, setSearch] = useState(false)
  const open = useCallback((id) => setPid(id), [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch((s) => !s)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const View = { accueil: Home, projets: Projects, parcours: Parcours, competences: Skills, apropos: About, contact: Contact }[view]

  return (
    <div className="app">
      <Nav view={view} go={go} openSearch={() => setSearch(true)} />
      <main className="main" key={view}>
        <View go={go} open={open} />
      </main>
      <footer className="foot">
        <span><i className="flag" /> © {new Date().getFullYear()} Khadidiatou Diome</span>
        <span>Data Science · Machine Learning · IA</span>
      </footer>
      {pid && <Drawer id={pid} setId={setPid} />}
      {search && <Search close={() => setSearch(false)} go={go} open={open} />}
    </div>
  )
}
