import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Overlay from './Overlay'
import type { GiftText, Photo } from '../config'

export default function PhotoViewer({ photos, start, text, close }: {
  photos: Photo[]; start: number; text: GiftText; close: () => void
}) {
  const [i, setI] = useState(start)
  const go = (d: number) => setI((v) => (v + d + photos.length) % photos.length)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <Overlay label={photos[i].caption} closeText={text.close} close={close}>
      <motion.figure key={i} className="polaroid large" drag="x" dragConstraints={{ left: 0, right: 0 }}
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1) }}>
        <img src={photos[i].url} alt={photos[i].caption} draggable={false} />
        <figcaption>{photos[i].caption}</figcaption>
      </motion.figure>
      <div className="pager">
        <button onClick={() => go(-1)} aria-label={text.previous}>‹</button>
        <span aria-live="polite">{i + 1}/{photos.length}</span>
        <button onClick={() => go(1)} aria-label={text.next}>›</button>
      </div>
    </Overlay>
  )
}
