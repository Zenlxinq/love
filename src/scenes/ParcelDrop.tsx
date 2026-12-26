import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Jammam, ParcelArt, Sno } from './art'
import { gift, text } from '../gift'
import { chime } from '../sound'

const TAPS = 3
const balloonColors = ['#ff8fa3', '#ffd27a', '#8fd6c2']

export default function ParcelDrop({ next }: { next: () => void }) {
  const [taps, setTaps] = useState(0)
  const open = taps >= TAPS
  useEffect(() => {
    if (!open) return
    const t = setTimeout(next, 1100)
    return () => clearTimeout(t)
  }, [open])

  const tap = () => { setTaps((n) => n + 1); chime([300 + taps * 160, 460 + taps * 160], 0.08) }

  return (
    <div className="full night center">
      <div className="stars" />
      <h1>{text.dropTitle}</h1>
      <p>{text.dropFrom}</p>
      <motion.div initial={{ y: -600 }} animate={{ y: 0 }} transition={{ type: 'spring', duration: 1.8, bounce: 0.3 }}>
        <motion.button className="floating" disabled={open} onClick={tap} aria-label={text.dropHint}
          animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }} transition={{ duration: 3.2, repeat: Infinity }}>
          <motion.span className="bunch" animate={open ? { y: -500, opacity: 0 } : {}} transition={{ duration: 1 }}>
            <svg viewBox="0 0 200 130" aria-hidden="true">
              {[[55, 48], [100, 32], [145, 48]].map(([x, y], i) => (
                <g key={i}>
                  <path d={`M${x} ${y + 30}L100 130`} stroke="#fff" opacity=".7" />
                  <ellipse cx={x} cy={y} rx="27" ry="31" fill={balloonColors[i]} />
                  <ellipse cx={x - 9} cy={y - 11} rx="6" ry="9" fill="#fff" opacity=".55" />
                </g>
              ))}
            </svg>
          </motion.span>
          <motion.span key={taps} className="box" initial={{ scale: 1 }}
            animate={{ scale: [1, 0.88, 1.08 + taps * 0.03, 1], rotate: taps ? [0, -8, 8, 0] : 0 }} transition={{ duration: 0.45 }}>
            <ParcelArt label={text.parcelLabel} open={open} />
          </motion.span>
          <span className="rider"><Sno c={gift.pets.sno.colors} /></span>
          <span className="rider left"><Jammam c={gift.pets.jammam.colors} /></span>
        </motion.button>
      </motion.div>
      <div className="dots" aria-live="polite" aria-label={`${Math.min(taps, TAPS)}/${TAPS}`}>
        {Array.from({ length: TAPS }, (_, i) => <i key={i} className={i < taps ? 'on' : ''}>♥</i>)}
      </div>
      <p>{text.dropHint}</p>
    </div>
  )
}
