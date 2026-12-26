import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'

export default function Overlay({ children, label, closeText, close }: {
  children: ReactNode; label: string; closeText: string; close: () => void
}) {
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    btn.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); before?.focus({ preventScroll: true }) }
  }, [])
  return (
    <motion.div className="overlay" role="dialog" aria-modal="true" aria-label={label}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {children}
      <button ref={btn} className="close" onClick={close}>{closeText}</button>
    </motion.div>
  )
}
