import { Link } from 'react-router-dom'
import { disciplines } from '../content.js'
import Apparition from './Apparition.jsx'

const Cartes = () => (
  <div className="tuiles">
    {disciplines.map((d, i) => (
      <Apparition key={d.id} delai={(i % 2) * 120} className={`tuile-cadre ${i === disciplines.length - 1 && i % 2 === 0 ? 'pleine' : ''}`}>
        <Link className={`tuile t${i % 6}`} to={`/disciplines/${d.id}`}>
          <h3>{d.titre}</h3>
          <span className="lien">En savoir plus →</span>
          <span className="mot" aria-hidden="true">{d.mot}</span>
        </Link>
      </Apparition>
    ))}
  </div>
)

export default Cartes