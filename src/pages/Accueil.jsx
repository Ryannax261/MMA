import { Link } from 'react-router-dom'
import { apropos, partenaires, chiffres } from '../content.js'
import Cartes from '../components/Cartes.jsx'
import Apparition from '../components/Apparition.jsx'
import Compteur from '../components/Compteur.jsx'

const Accueil = () => (
  <>
    {/* 1. Bannière + accroche */}
    <section className="hero">
      <div className="hero-image">
        <picture>
          <source media="(max-width: 800px)" srcSet="/img/logo.webp" />
          <img src="/img/banniere.webp" alt="MMA Fighting Madagascar" />
        </picture>
      </div>
      <div className="hero-texte">
        <p className="surtitre">Arts martiaux mixtes · Madagascar</p>
        <h1>Bienvenue dans l’arène</h1>
        <div className="boutons">
          <Link className="bouton" to="/arene">Visiter l’arène</Link>
          <Link className="bouton contour" to="/inscription">S’inscrire</Link>
        </div>
      </div>
    </section>
    <div className="drapeau" />

    {/* 2. Présentation du club */}
    <section className="deux-colonnes">
      <Apparition>
        <p className="surtitre">Le club</p>
        <h2 className="souligne">Vivez la passion</h2>
        <p>{apropos}</p>
        <Link className="bouton" to="/inscription">S’inscrire</Link>
      </Apparition>
      <Apparition delai={150} className="photo-cadre">
        <img src="/img/banniere.webp" alt="" />
      </Apparition>
    </section>

    {/* 3. Disciplines */}
    <section className="section-disciplines">
      <Apparition><p className="surtitre">Entraînements</p><h2>Nos disciplines</h2></Apparition>
      <Cartes />
    </section>

    {/* 4. L’arène en chiffres + accès à la visite 3D */}
    <section className="bandeau-arene">
      <Apparition>
        <p className="surtitre">Visite 3D</p>
        <h2>Entrez dans l’arène</h2>
        <p className="intro">De la régie jusqu’à la cage : découvrez la salle avant le premier round.</p>
      </Apparition>
      <div className="chiffres">
        {chiffres.map((c, i) => (
          <Apparition key={c.label} delai={i * 120} className="chiffre">
            <Compteur valeur={c.valeur} decimales={c.decimales} suffixe={c.suffixe} />
            <span>{c.label}</span>
          </Apparition>
        ))}
      </div>
      <Apparition delai={300}><Link className="bouton" to="/arene">Lancer la visite 3D</Link></Apparition>
    </section>

    {/* 5. Partenaires (masqué tant qu’il n’y en a pas) */}
    {partenaires.length > 0 && (
      <section className="partenaires">
        <h2>Partenaires</h2>
        <div className="logos">
          {partenaires.map((p, i) => (
            <Apparition key={p.nom} delai={i * 100}><img src={p.logo} alt={p.nom} /></Apparition>
          ))}
        </div>
      </section>
    )}

    {/* 6. Devenir coach */}
    <section className="noir coach">
      <Apparition className="coach-texte">
        <h2 className="souligne">Vous rêvez de devenir <span>coach</span> ?</h2>
        <p>Vous souhaitez encadrer les pratiquants de MMA Fighting Madagascar ? Écrivez-nous.</p>
        <Link className="bouton" to="/contact">Nous contacter</Link>
      </Apparition>
      <span className="coach-mot" aria-hidden="true">COACH</span>
    </section>
  </>
)

export default Accueil