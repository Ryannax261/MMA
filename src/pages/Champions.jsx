import { champions } from '../content.js'
import Page from '../components/Page.jsx'

const Champions = () => (
  <Page titre="Champions">
    <div className="grille">
      {champions.length
        ? champions.map(c => (
            <article className="carte" key={c.nom}>
              <img src={c.photo} alt={c.nom} /><h3>{c.nom}</h3><p>{c.categorie}</p><p>{c.palmares}</p>
            </article>
          ))
        : <p>Les fiches de nos combattants arrivent bientôt.</p>}
    </div>
  </Page>
)

export default Champions
