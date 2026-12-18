import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation.jsx'
import PiedDePage from './components/PiedDePage.jsx'
import Accueil from './pages/Accueil.jsx'
import Disciplines from './pages/Disciplines.jsx'
import Discipline from './pages/Discipline.jsx'
import Planning from './pages/Planning.jsx'
import Champions from './pages/Champions.jsx'
import Inscription from './pages/Inscription.jsx'
import Contact from './pages/Contact.jsx'
import Introuvable from './pages/Introuvable.jsx'

// Chargée à la demande : la visite 3D ne se télécharge que si on ouvre /arene
const Arene = lazy(() => import('./pages/Arene.jsx'))

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <Navigation />
      {/* `key` relance l'animation d'entrée à chaque changement de page */}
      <main key={pathname} className="transition-page">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/disciplines" element={<Disciplines />} />
          <Route path="/disciplines/:id" element={<Discipline />} />
          <Route path="/arene" element={<Suspense fallback={<div className="arene-chargement">Ouverture des portes…</div>}><Arene /></Suspense>} />
          <Route path="/planning" element={<Planning />} />
          <Route path="/champions" element={<Champions />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <PiedDePage />
    </>
  )
}