import { hero, LINKEDIN_URL } from '../data/content.js'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="titre-hero">
      <div className="w">
        <ul className="stick" aria-label="Domaines d’intervention">
          {hero.domains.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <h1 id="titre-hero">{hero.title}</h1>
        <p>{hero.text}</p>
        <a className="btn" href="#projets">Voir mes projets</a>
        <a className="btn alt" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Mon LinkedIn</a>
      </div>
    </section>
  )
}
