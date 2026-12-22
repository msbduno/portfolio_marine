import { useState } from 'react'
import { navLinks } from '../data/content.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="nav" aria-label="Navigation principale">
      <a className="brand" href="#top">Marine Abin</a>
      <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
        {open ? 'Fermer' : 'Menu'}
      </button>
      <ul id="nav-links" className={open ? 'open' : ''}>
        {navLinks.map(([href, label]) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
