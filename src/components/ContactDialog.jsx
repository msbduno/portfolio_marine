import { useState } from 'react'
import useModal from '../hooks/useModal.js'
import { contactMode, sendContact } from '../utils/contact.js'
import { validateContact } from '../utils/validate.js'
import { LINKEDIN_URL } from '../data/content.js'

export default function ContactDialog({ initialMessage, onClose }) {
  const { ref, close, onBackdropClick } = useModal(onClose)
  const [values, setValues] = useState({ name: '', email: '', message: initialMessage })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  const [trap, setTrap] = useState('') // champ piège anti-spam, invisible pour les humains
  const [copied, setCopied] = useState(false)

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }))

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(initialMessage)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    if (trap) {
      setStatus('sent') // un robot a rempli le champ piège : on fait semblant sans rien envoyer
      return
    }
    setStatus('sending')
    try {
      setStatus(await sendContact(values))
    } catch {
      setStatus('error')
    }
  }

  const header = (
    <div className="dh">
      <h2 id="contact-title">Me contacter</h2>
      <div className="dh-actions">
        <button className="btn alt" type="button" onClick={close}>Fermer</button>
      </div>
    </div>
  )

  // Tant que la messagerie n'est pas configurée (voir README), on renvoie vers LinkedIn.
  if (contactMode === 'none') {
    return (
      <dialog ref={ref} className="deck contact c-lime" aria-labelledby="contact-title" onClick={onBackdropClick}>
        {header}
        <div className="fm">
          <p>Le plus simple pour échanger avec moi : m’écrire un message sur LinkedIn.</p>
          {initialMessage && (
            <>
              <p className="when">Vous pouvez reprendre ce message :</p>
              <blockquote className="quote">{initialMessage}</blockquote>
              <button className="btn alt" type="button" onClick={copyMessage}>Copier le message</button>
              <p className="when status" role="status">{copied ? 'Message copié.' : ''}</p>
            </>
          )}
          <a className="btn" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Écrire sur LinkedIn</a>
        </div>
      </dialog>
    )
  }

  return (
    <dialog ref={ref} className="deck contact c-lime" aria-labelledby="contact-title" onClick={onBackdropClick}>
      {header}
      <form className="fm" onSubmit={onSubmit} noValidate>
        <label htmlFor="cn">Votre nom</label>
        <input id="cn" name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cn-err' : undefined} />
        {errors.name && <p className="err" id="cn-err">{errors.name}</p>}

        <label htmlFor="ce">Votre e-mail</label>
        <input id="ce" name="email" type="email" autoComplete="email" required maxLength={200} value={values.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'ce-err' : undefined} />
        {errors.email && <p className="err" id="ce-err">{errors.email}</p>}

        <label htmlFor="cm">Votre message</label>
        <textarea id="cm" name="message" rows={6} required maxLength={3000} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'cm-err' : undefined} />
        {errors.message && <p className="err" id="cm-err">{errors.message}</p>}

        <div className="trap" aria-hidden="true">
          <label htmlFor="cw">Ne pas remplir ce champ</label>
          <input id="cw" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>

        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Envoi…' : 'Envoyer le message'}
        </button>
        <p className="when status" role="status">
          {status === 'idle' && contactMode === 'mailto' && 'Votre messagerie s’ouvrira avec le message prêt à partir : il suffira de l’envoyer.'}
          {status === 'sent' && 'Merci ! Votre message a bien été envoyé.'}
          {status === 'mailto' && 'Merci ! Votre messagerie s’ouvre avec le message prêt à partir. Si rien ne s’ouvre, écrivez-moi via LinkedIn.'}
          {status === 'error' && 'L’envoi a échoué. Réessayez, ou écrivez-moi via LinkedIn.'}
        </p>
      </form>
    </dialog>
  )
}
