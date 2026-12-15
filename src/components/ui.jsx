import { ArrowRight, ExternalLink, Lock, Trophy } from 'lucide-react'
import { GithubIcon, ProjectIcon } from './Icons'
import { projectHref } from '../lib/router'

export function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="page-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </header>
  )
}

export function Badge({ children }) {
  return (
    <span className="badge">
      <Trophy size={14} aria-hidden="true" />
      {children}
    </span>
  )
}

export function Chips({ items, max }) {
  const list = max ? items.slice(0, max) : items
  return (
    <ul className="chips">
      {list.map((s) => <li key={s}>{s}</li>)}
      {max && items.length > max && <li className="more">+{items.length - max}</li>}
    </ul>
  )
}

export function CodeButton({ p, size }) {
  if (p.repo) {
    return (
      <a className={`btn ${size || 'btn-primary'}`} href={p.repo} target="_blank" rel="noreferrer">
        <GithubIcon size={size === 'btn-sm' ? 15 : 17} />
        {size === 'btn-sm' ? 'Code' : p.repoLabel || 'Voir le code sur GitHub'}
      </a>
    )
  }
  if (p.confidential) {
    return (
      <span className={`btn btn-ghost ${size || ''}`} title={p.confidential}>
        <Lock size={15} aria-hidden="true" />
        Code privé
      </span>
    )
  }
  return null
}

export function DemoButton({ p, size }) {
  if (!p.demo) return null
  return (
    <a className={`btn ${size || ''}`} href={p.demo} target="_blank" rel="noreferrer">
      <ExternalLink size={15} aria-hidden="true" />
      Démo
    </a>
  )
}

export function Cover({ p }) {
  const img = p.images?.[0]
  if (img) {
    return (
      <div className={`cover ${img.fit === 'contain' ? 'contain' : ''}`}>
        <img src={img.src} alt="" loading="lazy" />
      </div>
    )
  }
  return (
    <div className="cover cover-icon">
      <span className="icon-orb"><ProjectIcon id={p.id} size={34} strokeWidth={1.6} aria-hidden="true" /></span>
    </div>
  )
}

export function ProjectCard({ p }) {
  return (
    <article className="card project-card">
      <a href={projectHref(p.id)} className="cover-link" aria-label={`Voir le projet ${p.title}`}>
        <Cover p={p} />
      </a>
      <div className="project-card-body">
        <p className="meta">{p.cats[0]} · {p.year}</p>
        <h3><a href={projectHref(p.id)}>{p.title}</a></h3>
        <p className="muted">{p.short}</p>
        {p.award && <Badge>{p.award}</Badge>}
        <Chips items={p.stack} max={4} />
        <div className="card-actions">
          <a className="btn btn-primary btn-sm" href={projectHref(p.id)}>
            Voir le projet <ArrowRight size={15} aria-hidden="true" />
          </a>
          <CodeButton p={p} size="btn-sm" />
          <DemoButton p={p} size="btn-sm" />
        </div>
      </div>
    </article>
  )
}
