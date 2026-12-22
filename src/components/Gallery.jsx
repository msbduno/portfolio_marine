import { gallery } from '../data/content.js'

export default function Gallery() {
  return (
    <section id="terrain" className="band" aria-labelledby="titre-terrain">
      <div className="w">
        <h2 id="titre-terrain">Sur le terrain</h2>
        <p className="lead">Quelques moments d’animation, de stands et d’interventions.</p>
        <div className="gal">
          {gallery.map((g) => (
            <figure key={g.src}>
              <img className={`pos-${g.pos}`} src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" decoding="async" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
