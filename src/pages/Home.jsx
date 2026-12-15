import { useState } from 'react'
import { ArrowRight, Award, Brain, Briefcase, Download, FileText, FolderGit2, Mail, MapPin, Radio, Smartphone } from 'lucide-react'
import { profile, projects } from '../data'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { asset } from '../lib/asset'
import { notifyCvDownload } from '../lib/analytics'
import { slug } from '../lib/router'

function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="portrait" aria-hidden={failed ? 'true' : undefined}>
      <div className="portrait-ring">
        {failed ? (
          <span className="portrait-initials">{profile.firstName[0]}{profile.lastName[0]}</span>
        ) : (
          <img src={asset(profile.photo)} alt={`${profile.firstName} ${profile.lastName}`} onError={() => setFailed(true)} />
        )}
      </div>
    </div>
  )
}

const domains = [
  { icon: Brain, title: 'Machine Learning & IA', text: 'Deep learning, détection d’anomalies, NLP, LLM et agents IA, vision par ordinateur.', cat: 'IA & ML' },
  { icon: Radio, title: 'Data temps réel', text: 'Streaming avec Kafka, supervision ELK, AIOps et séries temporelles en production.', cat: 'Data temps réel' },
  { icon: Smartphone, title: 'Applications web & mobile', text: 'Du modèle de données à l’interface : React, React Native, Flutter, Django, FastAPI.', cat: 'Web & Mobile' },
]

const explore = [
  { icon: FolderGit2, title: 'Projets', text: `${projects.length} réalisations, avec captures, étapes et code.`, href: '#/projets' },
  { icon: Briefcase, title: 'Parcours', text: 'Expériences chez Sonatel et Senelec, formation et engagements.', href: '#/parcours' },
  { icon: Award, title: 'Distinctions', text: 'Prix obtenus en hackathon, en France et au Sénégal.', href: '#/distinctions' },
  { icon: FileText, title: 'CV', text: 'Consulter le CV en ligne ou le télécharger en PDF.', href: '#/cv' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{profile.role}</p>
          <h1 className="hero-title">{profile.firstName} {profile.lastName}</h1>
          <p className="lead">{profile.intro}</p>
          <div className="hero-meta">
            <p><MapPin size={16} aria-hidden="true" /> Paris, France</p>
            <p>{profile.availability}</p>
          </div>
          <div className="actions">
            <a className="btn btn-primary btn-lg" href="#/projets">Voir mes projets <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="btn btn-lg" href={asset(profile.cv)} download onClick={notifyCvDownload}><Download size={17} aria-hidden="true" /> Télécharger le CV</a>
          </div>
          <div className="socials">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon size={19} /></a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={18} /></a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="E-mail"><Mail size={19} /></a>
          </div>
        </div>
        <Portrait />
      </section>

      <section className="section">
        <h2 className="section-title">Domaines d’expertise</h2>
        <div className="grid-3">
          {domains.map((d) => (
            <a key={d.title} className="card card-link domain" href={`#/projets?filtre=${slug(d.cat)}`}>
              <span className="icon-orb small"><d.icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{d.title}</h3>
              <p className="muted">{d.text}</p>
              <span className="link-more">Voir les projets <ArrowRight size={15} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Explorer</h2>
        <div className="grid-4">
          {explore.map((e) => (
            <a key={e.title} className="card card-link explore" href={e.href}>
              <e.icon size={22} strokeWidth={1.7} aria-hidden="true" />
              <h3>{e.title}</h3>
              <p className="muted">{e.text}</p>
              <ArrowRight className="explore-arrow" size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
