import { useCallback, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Formations from './components/Formations.jsx'
import Experiences from './components/Experiences.jsx'
import Projects from './components/Projects.jsx'
import Gallery from './components/Gallery.jsx'
import Method from './components/Method.jsx'
import Footer from './components/Footer.jsx'
import DeckDialog from './components/DeckDialog.jsx'
import ContactDialog from './components/ContactDialog.jsx'

export default function App() {
  const [deckId, setDeckId] = useState(null) // projet dont la présentation est ouverte
  const [contact, setContact] = useState(null) // { message } quand la fenêtre de contact est ouverte

  const closeDeck = useCallback(() => setDeckId(null), [])
  const closeContact = useCallback(() => setContact(null), [])
  const openContact = useCallback((message = '') => {
    setDeckId(null)
    setContact({ message })
  }, [])

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <Nav />
      </header>
      <main id="contenu">
        <Hero />
        <Formations />
        <Experiences />
        <Projects onOpenDeck={setDeckId} onAsk={openContact} />
        <Gallery />
        <Method />
      </main>
      <Footer onContact={() => openContact('')} />
      {deckId && <DeckDialog deckId={deckId} onClose={closeDeck} onAsk={openContact} />}
      {contact && <ContactDialog initialMessage={contact.message} onClose={closeContact} />}
    </>
  )
}
