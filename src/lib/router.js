import { useEffect, useState } from 'react'

// Routage par hash (compatible GitHub Pages) :
// #/            accueil
// #/projets     liste des projets (option ?filtre=<slug>)
// #/projets/<id> page d'un projet (l'ancien format #/projet/<id> marche aussi)
// #/parcours, #/competences, #/distinctions, #/cv, #/contact
export const PAGES = [
  { id: 'accueil', label: 'Accueil', href: '#/' },
  { id: 'projets', label: 'Projets', href: '#/projets' },
  { id: 'parcours', label: 'Parcours', href: '#/parcours' },
  { id: 'competences', label: 'Compétences', href: '#/competences' },
  { id: 'distinctions', label: 'Distinctions', href: '#/distinctions' },
  { id: 'cv', label: 'CV', href: '#/cv' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
]

const known = new Set(PAGES.map((p) => p.id))

export function parseHash(hash) {
  const raw = (hash || '').replace(/^#\/?/, '')
  const [path, query = ''] = raw.split('?')
  const parts = path.split('/').filter(Boolean)
  const params = Object.fromEntries(new URLSearchParams(query))
  if (!parts.length) return { page: 'accueil', params }
  if ((parts[0] === 'projets' || parts[0] === 'projet') && parts[1]) return { page: 'projet', id: parts[1], params }
  if (known.has(parts[0])) return { page: parts[0], params }
  // anciens liens d'ancre (#projets, #contact…)
  const legacy = { experience: 'parcours', formation: 'parcours', top: 'accueil' }
  if (legacy[parts[0]]) return { page: legacy[parts[0]], params }
  return { page: 'introuvable', params }
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  useEffect(() => {
    const on = () => {
      setRoute(parseHash(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export const projectHref = (id) => `#/projets/${id}`

export const slug = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
