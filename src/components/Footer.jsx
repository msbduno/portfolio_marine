import { LINKEDIN_URL } from '../data/content.js'

export default function Footer({ onContact }) {
  return (
    <footer id="contact">
      <div className="w">
        <h2>Un projet éducatif à construire ? Échangeons.</h2>
        <button className="btn" type="button" aria-haspopup="dialog" onClick={onContact}>Me contacter</button>
        <a className="btn alt" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </footer>
  )
}
