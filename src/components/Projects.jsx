import { projects, otherWorks } from '../data/content.js'

export default function Projects({ onOpenDeck, onAsk }) {
  return (
    <section id="projets" className="band" aria-labelledby="titre-projets">
      <div className="w">
        <h2 id="titre-projets">Six projets, six façons de transmettre</h2>
        <p className="lead">Public, support, sujet et méthode changent à chaque fois. Chaque projet se découvre en quelques diapositives.</p>
        <div className="note">
          <b>Des extraits.</b> Ces présentations résument des projets bien plus complets. Pour plus d’explications ou pour consulter un dossier en entier, demandez-moi.
          <br />
          <button className="btn" type="button" onClick={() => onAsk('Bonjour Marine, je souhaite en savoir plus sur vos projets.')}>
            Demander le dossier complet
          </button>
        </div>
        <div className="grid">
          {projects.map((p) => (
            <article className={`box card c-${p.color}`} id={`p-${p.id}`} key={p.id}>
              <span className="when">{p.when}</span>
              <h3>{p.title}</h3>
              <dl>
                {p.details.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="from">{p.from}</p>
              <button className="btn" type="button" aria-haspopup="dialog" onClick={() => onOpenDeck(p.id)}>
                Découvrir le projet<span className="sr-only"> : {p.title}</span>
              </button>
            </article>
          ))}
        </div>
        <div className="box others" id="p-autres">
          <h3>Autres réalisations</h3>
          <ul>
            {otherWorks.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
