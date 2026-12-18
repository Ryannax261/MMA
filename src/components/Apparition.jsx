import { useEffect, useRef, useState } from 'react'

// Fait apparaître son contenu (fondu + montée) quand il entre à l'écran.
// `delai` en millisecondes permet de décaler plusieurs éléments.
export function useVisible(seuil = 0.2) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: seuil })
    obs.observe(el)
    return () => obs.disconnect()
  }, [seuil])
  return [ref, visible]
}

export default function Apparition({ as: Balise = 'div', delai = 0, className = '', style, children, ...reste }) {
  const [ref, visible] = useVisible(0.15)
  return (
    <Balise
      ref={ref}
      className={`apparition ${visible ? 'visible' : ''} ${className}`}
      style={{ ...style, transitionDelay: `${delai}ms` }}
      {...reste}
    >
      {children}
    </Balise>
  )
}