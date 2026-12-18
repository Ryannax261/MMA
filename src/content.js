// Tout le texte du site est ici. Les disciplines sont des exemples : à confirmer avec le client.
export const liens = [
  ['/', 'Accueil'], ['/disciplines', 'Disciplines'], ['/arene', 'L’arène'], ['/planning', 'Planning'],
  ['/champions', 'Champions'], ['/inscription', 'Inscription'], ['/contact', 'Contact'],
]
export const apropos =
  'MMA Fighting Madagascar met à l’honneur les arts martiaux mixtes dans la Grande Île. À compléter : histoire, mission, fondateurs.'
export const disciplines = [
  { id: 'mma-adultes', mot: 'MMA', titre: 'MMA adultes', texte: 'La discipline complète : combat debout, lutte et travail au sol.' },
  { id: 'mma-enfants', mot: 'KIDS', titre: 'MMA enfants et ados', texte: 'Une pratique adaptée à l’âge : coordination, discipline et respect.' },
  { id: 'grappling', mot: 'GRAPPLING', titre: 'Grappling et lutte', texte: 'Projections, contrôles et soumissions, sans frappes.' },
  { id: 'boxe', mot: 'BOXE', titre: 'Boxe anglaise', texte: 'Le travail des poings, des appuis et des esquives.' },
  { id: 'muay-thai', mot: 'MUAY THAÏ', titre: 'Muay-thaï', texte: 'Poings, pieds, genoux et coudes.' },
]
// Chiffres affichés sur l'accueil (tirés de la visite 3D de l'arène)
export const chiffres = [
  { valeur: 480, label: 'places autour de la cage' },
  { valeur: 9.7, decimales: 1, suffixe: ' m', label: 'd’octogone' },
  { valeur: 12, label: 'lyres de lumière' },
  { valeur: disciplines.length, label: 'disciplines' },
]
export const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
// Exemple de cours : { jour: 'Lundi', heure: '18h00', nom: 'MMA adultes' }
export const cours = []
// Exemple : { nom: '...', categorie: '...', palmares: '...', photo: '/img/nom.webp' }
export const champions = []
// Exemple : { nom: '...', logo: '/img/logo.webp' }
export const partenaires = []
export const contact = { telephone: '', email: '', adresse: '', facebook: '' }