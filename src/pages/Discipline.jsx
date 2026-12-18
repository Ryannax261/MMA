import { Link, useParams } from 'react-router-dom'
import { disciplines } from '../content.js'
import Page from '../components/Page.jsx'

export default function Discipline() {
  const d = disciplines.find(x => x.id === useParams().id)
  if (!d) return <Page titre="Page introuvable"><Link className="bouton" to="/disciplines">Voir les disciplines</Link></Page>
  return (
    <Page titre={d.titre}>
      <p className="intro">{d.texte}</p>
      <p className="intro">À compléter : niveaux, coach, équipement, tarif.</p>
      <Link className="bouton" to="/inscription">S’inscrire</Link>
    </Page>
  )
}
