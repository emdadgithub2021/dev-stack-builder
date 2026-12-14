import { useState } from 'react'
import { Menu, X, Github } from 'lucide-react'
import Brand from './Brand'

const links = [
  ['Home', '#home'],
  ['Technologies', '#technologies'],
  ['Projects', '#projects'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className="nav-brand"><Brand /></div>
        <div className="desktop-links">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="sign-in" href="https://github.com/emdadgithub2021" target="_blank" rel="noopener noreferrer">
            <Github size={16} /> GitHub
          </a>
          <a className="button button-gradient button-small" href="#technologies">Build My Stack</a>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu container">
          {links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        </div>
      )}
    </header>
  )
}