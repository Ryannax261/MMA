import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { liens, disciplines, contact } from '../content.js'
import { LOGO } from '../constants.js'

export default function PiedDePage() {
  // Le bouton « remonter » n'apparaît qu'après avoir un peu défilé
  const [bas, setBas] = useState(false)
  useEffect(() => {
    const surDefilement = () => setBas(window.scrollY > 600)
    window.addEventListener('scroll', surDefilement, { passive: true })
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])
  return (
  <footer>
    <div className="pied">
      <div>
        <img className="pied-logo" src={LOGO} alt="MMA Fighting Madagascar" />
        <p>Les arts martiaux mixtes à Madagascar.</p>
        {contact.telephone && <p>☎ {contact.telephone}</p>}
        {contact.adresse && <p>⌖ {contact.adresse}</p>}
        {contact.email && <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>}
      </div>
      <div>
        <h4>Disciplines</h4>
        <ul>{disciplines.map(d => <li key={d.id}><Link to={`/disciplines/${d.id}`}>{d.titre}</Link></li>)}</ul>
      </div>
      <div>
        <h4>Navigation</h4>
        <ul>{liens.map(([to, nom]) => <li key={to}><Link to={to}>{nom}</Link></li>)}</ul>
      </div>
    </div>
    <div className="copyright">
      <span>© {new Date().getFullYear()} MMA Fighting Madagascar. Tous droits réservés.</span>
      {contact.facebook && <a href={contact.facebook}>Suivez-nous sur Facebook</a>}
    </div>
    <button className={`haut ${bas ? 'montre' : ''}`} aria-label="Remonter en haut" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
  </footer>
  )
}