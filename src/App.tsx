import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { colors, gift, text } from './gift'
import { setMuted } from './sound'
import ParcelDrop from './scenes/ParcelDrop'
import Room from './scenes/Room'
import TapHearts from './scenes/TapHearts'

export default function App() {
  const [inRoom, setInRoom] = useState(false)
  const [muted, setMute] = useState(false)
  const music = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    setMuted(muted)
    if (music.current) music.current.muted = muted
  }, [muted])

  const style = {
    '--primary': colors.primary, '--paper': colors.paper, '--accent': '#f4a6b4', '--ink': '#4a1f24', '--font': "'Mali'",
    '--wall': colors.wall, '--floor': colors.floor, '--rug': colors.rug,
  } as CSSProperties

  return (
    <MotionConfig reducedMotion="user">
      <main className="stage wide" style={style} onPointerDown={() => void music.current?.play().catch(() => {})}>
        <TapHearts />
        {gift.music && <audio ref={music} src={gift.music} loop preload="none" />}
        <button className="mute" onClick={() => setMute(!muted)} aria-label={muted ? text.soundOn : text.soundOff}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 9h4l5-4v14l-5-4H4z" />
            {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 8q3 4 0 8M20 5q5 7 0 14" />}
          </svg>
        </button>
        <AnimatePresence mode="wait">
          <motion.section key={String(inRoom)} className="scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {inRoom ? <Room restart={() => setInRoom(false)} /> : <ParcelDrop next={() => setInRoom(true)} />}
          </motion.section>
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}
