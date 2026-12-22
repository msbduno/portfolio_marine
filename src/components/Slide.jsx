// Affiche une diapositive selon son type : cover, list, cards, facts ou board.
// Les textes sont rendus comme du texte React (jamais comme du HTML) : pas de risque d'injection.
export default function Slide({ slide }) {
  if (slide.k === 'cover') {
    return (
      <div className="sl cov">
        <span className="k">Projet</span>
        <h3>{slide.h}</h3>
        <p>{slide.p}</p>
        <ul className="pills">
          {slide.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    )
  }
  const head = (
    <>
      <span className="k">{slide.e}</span>
      <h3>{slide.h}</h3>
    </>
  )
  if (slide.k === 'list') {
    return (
      <div className="sl">
        {head}
        <ul>
          {slide.i.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    )
  }
  if (slide.k === 'board') {
    return (
      <div className="sl">
        {head}
        <div className="board">
          <div className="go">START</div>
          {slide.i.map((x) => (
            <div key={x}>{x}</div>
          ))}
          <div className="go">EXIT</div>
        </div>
      </div>
    )
  }
  if (slide.k === 'facts') {
    return (
      <div className="sl">
        {head}
        <div className="facts">
          {slide.i.map(([big, small]) => (
            <div key={big + small}>
              <b>{big}</b>
              {small}
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="sl">
      {head}
      <div className="cards">
        {slide.i.map(([title, text], j) => (
          <div key={title}>
            {slide.n ? <span className="n">{j + 1}</span> : null}
            <b>{title}</b>
            {text}
          </div>
        ))}
      </div>
    </div>
  )
}
