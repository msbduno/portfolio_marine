import { formations } from '../data/content.js'

export default function Formations() {
  return (
    <section id="formations" className="band" aria-labelledby="titre-formations">
      <div className="w">
        <h2 id="titre-formations">Mes formations</h2>
        <p className="lead">{formations.lead}</p>
        <div className="grid">
          {formations.items.map((f) => (
            <div className="box" key={f.title}>
              <h3>{f.title}</h3>
              <span className="when">{f.when}</span>
              <ul>
                {f.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="tags" aria-label="Thèmes de santé">
          {formations.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
