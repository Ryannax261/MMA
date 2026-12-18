import { disciplines, contact } from '../content.js'
import Page from '../components/Page.jsx'

export default function Inscription() {
  const envoyer = e => {
    e.preventDefault()
    const corps = [...new FormData(e.target)].map(([k, v]) => `${k} : ${v}`).join('\n')
    window.location.href = `mailto:${contact.email}?subject=Inscription&body=${encodeURIComponent(corps)}`
  }
  return (
    <Page titre="Inscription">
      <form onSubmit={envoyer}>
        <label>Nom complet<input name="Nom" required /></label>
        <label>Téléphone<input name="Téléphone" type="tel" required /></label>
        <label>Discipline
          <select name="Discipline">{disciplines.map(d => <option key={d.id}>{d.titre}</option>)}</select>
        </label>
        <label>Message<textarea name="Message" rows="4" /></label>
        <button className="bouton" disabled={!contact.email}>Envoyer</button>
        {!contact.email && <p>L’inscription en ligne ouvrira bientôt.</p>}
      </form>
    </Page>
  )
}
