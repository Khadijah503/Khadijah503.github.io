import { Download, ExternalLink } from 'lucide-react'
import { profile } from '../data'
import { PageHeader } from '../components/ui'
import { asset } from '../lib/asset'
import { notifyCvDownload, trackEvent } from '../lib/analytics'

export default function CV() {
  return (
    <>
      <PageHeader eyebrow="Curriculum vitae" title="CV">Mon parcours en une page.</PageHeader>
      <div className="actions cv-actions">
        <a className="btn btn-primary btn-lg" href={asset(profile.cv)} download onClick={notifyCvDownload}>
          <Download size={17} aria-hidden="true" /> Télécharger le CV
        </a>
        <a className="btn btn-lg" href={asset(profile.cv)} target="_blank" rel="noreferrer" onClick={() => trackEvent('cv-ouverture', 'Ouverture du CV')}>
          <ExternalLink size={17} aria-hidden="true" /> Ouvrir en PDF
        </a>
      </div>
      <div className="cv-stage">
        <a className="cv-paper" href={asset(profile.cv)} target="_blank" rel="noreferrer" aria-label="Ouvrir le CV en PDF">
          <img src={asset(profile.cvPreview)} alt={`CV de ${profile.firstName} ${profile.lastName}`} width="1488" height="2104" />
        </a>
      </div>
    </>
  )
}
