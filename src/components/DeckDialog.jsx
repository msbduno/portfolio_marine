import { useState } from 'react'
import { decks } from '../data/decks.js'
import useModal from '../hooks/useModal.js'
import Slide from './Slide.jsx'

export default function DeckDialog({ deckId, onClose, onAsk }) {
  const deck = decks[deckId]
  const [index, setIndex] = useState(0)
  const { ref, close, onBackdropClick } = useModal(onClose)
  const slides = deck.s
  const color = deck.c.replace('--', 'c-')

  const go = (i) => setIndex(Math.min(slides.length - 1, Math.max(0, i)))
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }

  return (
    <dialog ref={ref} className={`deck ${color}`} aria-labelledby="deck-title" onClick={onBackdropClick} onKeyDown={onKeyDown}>
      <div className="dh">
        <h2 id="deck-title">
          {deck.t} <span className="count">· {index + 1} / {slides.length}</span>
        </h2>
        <div className="dh-actions">
          <button className="btn alt" type="button" onClick={() => onAsk(`Bonjour Marine, je souhaite consulter le dossier complet du projet « ${deck.t} ».`)}>
            Demander le dossier complet
          </button>
          <button className="btn alt" type="button" onClick={close}>Fermer</button>
        </div>
      </div>
      <div className="stage" aria-live="polite">
        <Slide slide={slides[index]} />
      </div>
      <div className="dn">
        <button className="btn alt" type="button" disabled={index === 0} onClick={() => go(index - 1)}>← Précédent</button>
        <div className="dots">
          {slides.map((_, i) => (
            <button key={i} type="button" aria-label={`Diapositive ${i + 1}`} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <button className="btn" type="button" disabled={index === slides.length - 1} onClick={() => go(index + 1)}>Suivant →</button>
      </div>
    </dialog>
  )
}
