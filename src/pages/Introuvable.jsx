import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'

const Introuvable = () => (
  <Page titre="Page introuvable"><Link className="bouton" to="/">Retour à l’accueil</Link></Page>
)

export default Introuvable
