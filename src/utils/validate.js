// Validation côté navigateur du formulaire de contact (à compléter côté serveur par le service d'envoi).
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

export function validateContact({ name, email, message }) {
  const errors = {}
  const n = name.trim()
  const m = message.trim()
  if (n.length < 2 || n.length > 100) errors.name = 'Merci d’indiquer votre nom (2 à 100 caractères).'
  if (!EMAIL_RE.test(email.trim()) || email.length > 200) errors.email = 'Merci d’indiquer une adresse e-mail valide.'
  if (m.length < 10 || m.length > 3000) errors.message = 'Votre message doit faire entre 10 et 3000 caractères.'
  return errors
}
