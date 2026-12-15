import { skillGroups } from '../data'
import { Chips, PageHeader } from '../components/ui'
import { SkillIcon } from '../components/Icons'

export default function Skills() {
  return (
    <>
      <PageHeader eyebrow="Savoir-faire" title="Compétences">
        Les outils et méthodes utilisés dans mes projets et mes expériences.
      </PageHeader>
      <div className="grid-skills">
        {skillGroups.map((g, i) => (
          <section key={g.title} className="card skill">
            <span className="icon-orb small"><SkillIcon index={i} size={22} strokeWidth={1.7} aria-hidden="true" /></span>
            <h2 className="card-title">{g.title}</h2>
            <Chips items={g.items} />
          </section>
        ))}
      </div>
    </>
  )
}
