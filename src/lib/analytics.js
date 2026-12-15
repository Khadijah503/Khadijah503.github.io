import { site } from '../data'

// Statistiques de visite avec GoatCounter (sans cookie), actives seulement si site.goatcounter est rempli.
let ready = false
let pending = []

export function initAnalytics() {
  if (!site.goatcounter || typeof document === 'undefined') return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${site.goatcounter}.goatcounter.com/count`
  s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true })
  s.onload = () => {
    ready = true
    pending.forEach((v) => window.goatcounter?.count?.(v))
    pending = []
  }
  document.head.appendChild(s)
}

function send(v) {
  if (!site.goatcounter) return
  if (ready && window.goatcounter?.count) window.goatcounter.count(v)
  else pending.push(v)
}

export const trackPage = (path, title) => send({ path, title })
export const trackEvent = (path, title) => send({ path, title, event: true })

// E-mail d'alerte (Formspree ou équivalent) à chaque téléchargement du CV, si site.notifyEndpoint est rempli.
export function notifyCvDownload() {
  trackEvent('cv-telechargement', 'Téléchargement du CV')
  if (!site.notifyEndpoint) return
  const body = JSON.stringify({
    _subject: 'Portfolio : votre CV a été téléchargé',
    message: `Le CV a été téléchargé depuis le portfolio le ${new Date().toLocaleString('fr-FR')}.`,
    page: window.location.href,
  })
  fetch(site.notifyEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body, keepalive: true }).catch(() => {})
}
