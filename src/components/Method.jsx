import { method } from '../data/content.js'

export default function Method() {
  return (
    <section id="methode" aria-labelledby="titre-methode">
      <div className="w">
        <h2 id="titre-methode">Ma méthode</h2>
        <p className="lead">{method.lead}</p>
        <ol className="steps">
          {method.steps.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              {text}
            </li>
          ))}
        </ol>
        <p>{method.closing}</p>
      </div>
    </section>
  )
}
