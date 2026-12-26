import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/** หัวใจเด้งตรงที่นิ้วแตะ */
export default function TapHearts() {
  const layer = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  useEffect(() => {
    const el = layer.current
    const stage = el?.parentElement
    if (!el || !stage || still) return
    const pop = (e: PointerEvent) => {
      const box = stage.getBoundingClientRect()
      const h = document.createElement('i')
      h.textContent = '♥'
      h.style.left = `${e.clientX - box.left}px`
      h.style.top = `${e.clientY - box.top}px`
      el.appendChild(h)
      setTimeout(() => h.remove(), 800)
    }
    stage.addEventListener('pointerdown', pop)
    return () => stage.removeEventListener('pointerdown', pop)
  }, [still])
  return <div ref={layer} className="tap-hearts" aria-hidden="true" />
}
