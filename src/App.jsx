import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile, projects as rawProjects } from './data'
import { PAGES, useRoute } from './lib/router'
import { initAnalytics, trackPage } from './lib/analytics'
import { GithubIcon, LinkedinIcon } from './components/Icons'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Project from './pages/Project'
import Parcours from './pages/Parcours'
import Skills from './pages/Skills'
import Awards from './pages/Awards'
import CV from './pages/CV'
import Contact from './pages/Contact'

const projects = [...rawProjects].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
const byId = Object.fromEntries(projects.map((p) => [p.id, p]))
const fullName = `${profile.firstName} ${profile.lastName}`
const YEAR = new Date().getFullYear()

function Header({ current }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap header-in">
        <a href="#/" className="brand" aria-label="Accueil">
          <span className="brand-mark">KD</span>
          <span className="brand-name">{fullName}</span>
        </a>
        <nav className="tabs" aria-label="Navigation principale">
          {PAGES.map((p) => (
            <a key={p.id} href={p.href} className={current === p.id ? 'active' : ''} aria-current={current === p.id ? 'page' : undefined}>
              {p.label}
            </a>
          ))}
        </nav>
        <button type="button" className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="mobile-menu wrap" aria-label="Navigation principale (mobile)">
          {PAGES.map((p) => (
            <a key={p.id} href={p.href} className={current === p.id ? 'active' : ''} aria-current={current === p.id ? 'page' : undefined}>
              {p.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p>© {YEAR} {fullName}</p>
        <div className="socials">
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={17} /></a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={16} /></a>
        </div>
      </div>
    </footer>
  )
}

function NotFound() {
  return (
    <div className="page-head">
      <p className="eyebrow">Page introuvable</p>
      <h1>Cette page n’existe pas</h1>
      <p className="lead">Le lien est peut-être ancien.</p>
      <div className="actions"><a className="btn btn-primary" href="#/">Retour à l’accueil</a></div>
    </div>
  )
}

const titles = { accueil: '', projets: 'Projets', parcours: 'Parcours', competences: 'Compétences', distinctions: 'Distinctions', cv: 'CV', contact: 'Contact' }

export default function App() {
  const route = useRoute()
  const project = route.page === 'projet' ? byId[route.id] : null
  const page = route.page === 'projet' && !project ? 'introuvable' : route.page
  const tab = page === 'projet' ? 'projets' : page

  useEffect(() => { initAnalytics() }, [])
  useEffect(() => {
    const t = project ? project.title : titles[page]
    document.title = t ? `${t} · ${fullName}` : `${fullName} · Data Scientist`
    trackPage(window.location.hash.replace(/^#/, '') || '/', document.title)
  }, [page, project])

  let content
  if (page === 'accueil') content = <Home />
  else if (page === 'projets') content = <Projects projects={projects} params={route.params} />
  else if (page === 'projet') content = <Project key={project.id} p={project} projects={projects} />
  else if (page === 'parcours') content = <Parcours />
  else if (page === 'competences') content = <Skills />
  else if (page === 'distinctions') content = <Awards />
  else if (page === 'cv') content = <CV />
  else if (page === 'contact') content = <Contact />
  else content = <NotFound />

  return (
    <>
      <Header current={tab} />
      <main id="contenu" className="wrap page" key={page + (project?.id || '')}>
        {content}
      </main>
      <Footer />
    </>
  )
}
