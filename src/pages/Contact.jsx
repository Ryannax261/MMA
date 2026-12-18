import { contact } from '../content.js'
import Page from '../components/Page.jsx'

const Contact = () => (
  <Page titre="Contact">
    <dl>
      <dt>Téléphone</dt><dd>{contact.telephone || 'À venir'}</dd>
      <dt>E-mail</dt><dd>{contact.email || 'À venir'}</dd>
      <dt>Adresse</dt><dd>{contact.adresse || 'À venir'}</dd>
    </dl>
    {contact.facebook && <a className="bouton" href={contact.facebook}>Facebook</a>}
  </Page>
)

export default Contact
