import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { liens } from '../content.js'
import { LOGO } from '../constants.js'

export default function Navigation() {
  const [ouvert, setOuvert] = useState(false)
  const [defile, setDefile] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOuvert(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 40)
    surDefilement()
    window.addEventListener('scroll', surDefilement, { passive: true })
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  return (
    <header className={`nav ${defile ? 'defile' : ''}`}>
      <Link to="/" className="marque"><img src={LOGO} alt="MMA Fighting Madagascar" /></Link>
      <button className={`burger ${ouvert ? 'ouvert' : ''}`} aria-label="Menu" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        <span /><span /><span />
      </button>
      <nav className={ouvert ? 'ouvert' : ''}>
        {liens.map(([to, nom]) => <NavLink key={to} to={to} end={to === '/'}>{nom}</NavLink>)}
      </nav>
    </header>
  )
}