import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { PageHeader } from '../components/ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const submit = (e) => {
    e.preventDefault()
    const subject = form.subject || `Contact depuis le portfolio : ${form.name}`
    const body = `${form.message}\n\n${form.name}${form.email ? ` (${form.email})` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <PageHeader eyebrow="Contact" title="Échangeons">
        Pour une opportunité, une collaboration ou une question sur un projet, écrivez-moi.
      </PageHeader>
      <div className="contact-grid">
        <div className="contact-list">
          <div className="card contact-item">
            <span className="icon-orb small"><Mail size={20} aria-hidden="true" /></span>
            <div>
              <p className="label">E-mail</p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <button type="button" className="icon-btn" onClick={copy} aria-label="Copier l’adresse e-mail">
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <a className="card card-link contact-item" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="icon-orb small"><LinkedinIcon size={18} /></span>
            <div><p className="label">LinkedIn</p><span>Khadidiatou Diome</span></div>
          </a>
          <a className="card card-link contact-item" href={profile.github} target="_blank" rel="noreferrer">
            <span className="icon-orb small"><GithubIcon size={19} /></span>
            <div><p className="label">GitHub</p><span>Khadijah503</span></div>
          </a>
          <div className="card contact-item">
            <span className="icon-orb small"><MapPin size={20} aria-hidden="true" /></span>
            <div><p className="label">Localisation</p><span>Paris, France</span></div>
          </div>
        </div>

        <form className="card contact-form" onSubmit={submit}>
          <h2 className="card-title">Envoyer un message</h2>
          <label>Nom<input required value={form.name} onChange={set('name')} autoComplete="name" /></label>
          <label>E-mail<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
          <label>Objet<input value={form.subject} onChange={set('subject')} /></label>
          <label>Message<textarea required rows={6} value={form.message} onChange={set('message')} /></label>
          <button className="btn btn-primary btn-lg" type="submit"><Send size={17} aria-hidden="true" /> Envoyer</button>
          <p className="muted small">Votre messagerie s’ouvre avec le message déjà rempli.</p>
        </form>
      </div>
    </>
  )
}
