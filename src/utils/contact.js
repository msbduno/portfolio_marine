// Envoi du message de contact.
// Deux modes, choisis par les variables d'environnement (voir .env.example) :
//  1. VITE_FORM_ENDPOINT : envoi automatique via un service de formulaire (ex. Formspree).
//  2. VITE_CONTACT_EMAIL : ouverture de la messagerie du visiteur avec le message prêt à partir.
// Si aucune n'est définie, le formulaire renvoie vers LinkedIn.
const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT || '').trim()
const EMAIL = (import.meta.env.VITE_CONTACT_EMAIL || '').trim()
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

export const contactMode = ENDPOINT.startsWith('https://') ? 'endpoint' : EMAIL_RE.test(EMAIL) ? 'mailto' : 'none'

export async function sendContact({ name, email, message }) {
  if (contactMode === 'endpoint') {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, message }),
    })
    if (!res.ok) throw new Error('Envoi impossible')
    return 'sent'
  }
  if (contactMode === 'mailto') {
    const subject = encodeURIComponent(`Portfolio : message de ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`)
    window.location.assign(`mailto:${EMAIL}?subject=${subject}&body=${body}`)
    return 'mailto'
  }
  throw new Error('Formulaire non configuré')
}
