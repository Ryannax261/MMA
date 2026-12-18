import { useEffect, useState } from 'react'
import { useVisible } from './Apparition.jsx'

// Nombre qui défile de 0 à `valeur` quand il devient visible.
export default function Compteur({ valeur, decimales = 0, suffixe = '', duree = 1600 }) {
  const [ref, visible] = useVisible(0.5)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!visible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(valeur); return }
    let debut
    let id
    const pas = t => {
      debut ??= t
      const p = Math.min((t - debut) / duree, 1)
      setN(valeur * (1 - Math.pow(1 - p, 3)))
      if (p < 1) id = requestAnimationFrame(pas)
    }
    id = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(id)
  }, [visible, valeur, duree])
  const texte = n.toLocaleString('fr-FR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })
  return <span ref={ref} className="compteur">{texte}{suffixe}</span>
}