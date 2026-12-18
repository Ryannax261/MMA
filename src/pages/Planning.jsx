import { jours, cours } from '../content.js'
import Page from '../components/Page.jsx'

const Planning = () => (
  <Page titre="Planning">
    <div className="grille">
      {jours.map(j => {
        const liste = cours.filter(c => c.jour === j)
        return (
          <article className="carte" key={j}>
            <h3>{j}</h3>
            {liste.length ? liste.map(c => <p key={c.heure + c.nom}>{c.heure} : {c.nom}</p>) : <p>Horaires à venir</p>}
          </article>
        )
      })}
    </div>
  </Page>
)

export default Planning
