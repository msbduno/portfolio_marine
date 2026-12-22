import { experiences } from '../data/content.js'

export default function Experiences() {
  return (
    <section id="experiences" aria-labelledby="titre-experiences">
      <div className="w">
        <h2 id="titre-experiences">Mes expériences, et ce qu’elles ont produit</h2>
        <p className="lead">Chaque expérience de terrain a nourri un ou plusieurs projets. Cliquez sur une pastille pour le voir.</p>
        <div className="exp-list">
          {experiences.map((e) => (
            <article className="exp" key={e.title}>
              <p className="when">
                {e.when[0]}
                <br />
                {e.when[1]}
              </p>
              <div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                {e.links.length > 0 && (
                  <ul className="chips">
                    {e.links.map((l) => (
                      <li key={l.href + l.label}>
                        <a className={`c-${l.color}`} href={l.href}>{l.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
