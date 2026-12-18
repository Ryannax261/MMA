// Visite 3D de l'arène, en plein écran sous la barre de navigation.
// Pour l'instant elle vient du site Vercel ; avec le code source du projet 3D,
// il suffira de remplacer l'iframe par le composant de la scène.
const URL_VISITE = 'https://mma-madagascar-3d.vercel.app/'

const Arene = () => (
  <div className="arene">
    <iframe
      src={URL_VISITE}
      title="Visite 3D de l’arène MMA Fighting Madagascar"
      allow="fullscreen; autoplay"
      allowFullScreen
    />
  </div>
)

export default Arene