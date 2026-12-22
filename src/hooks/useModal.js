import { useEffect, useRef } from 'react'

/**
 * Ouvre un <dialog> natif en modal dès son montage et appelle onClose quand il se ferme
 * (bouton, touche Échap ou clic sur le fond). Le focus et la navigation clavier sont gérés par le navigateur.
 *
 * Remarque : en développement, React StrictMode monte, démonte puis remonte chaque composant.
 * Le nettoyage ne doit donc PAS fermer le <dialog> : l'événement "close" est envoyé de façon
 * asynchrone et refermerait la fenêtre juste après sa réouverture.
 * À la vraie fermeture, le composant est retiré de la page et le navigateur retire le <dialog> tout seul.
 */
export default function useModal(onClose) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined
    const handleClose = () => onClose()
    dialog.addEventListener('close', handleClose)
    if (!dialog.open) dialog.showModal()
    document.documentElement.classList.add('lock')
    return () => {
      dialog.removeEventListener('close', handleClose)
      document.documentElement.classList.remove('lock')
    }
  }, [onClose])
  const close = () => ref.current?.close()
  const onBackdropClick = (e) => {
    if (e.target === ref.current) close()
  }
  return { ref, close, onBackdropClick }
}
