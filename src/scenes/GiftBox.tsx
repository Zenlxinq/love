import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Overlay from './Overlay'
import Coupons from './Coupons'
import type { Coupon, GiftText } from '../config'
import { chime } from '../sound'

export default function GiftBox({ coupons, showCoupon, text, close }: {
  coupons: Coupon[]; showCoupon: boolean; text: GiftText; close: () => void
}) {
  const [phase, setPhase] = useState<'idle' | 'shake' | 'open'>('idle')
  const still = useReducedMotion()
  useEffect(() => {
    if (phase !== 'shake') return
    const t = setTimeout(() => { setPhase('open'); chime([523, 659, 784, 1047], 0.1) }, still ? 0 : 1100)
    return () => clearTimeout(t)
  }, [phase])

  return (
    <Overlay label={text.giftLabel} closeText={text.close} close={close}>
      {phase !== 'open' ? (
        <button className="center gift-btn" onClick={() => phase === 'idle' && setPhase('shake')}>
          <motion.svg viewBox="0 0 200 200" width="220" aria-hidden="true"
            animate={phase === 'shake' ? { rotate: [0, -9, 9, -12, 12, -6, 0], scale: [1, 1.03, 1.06, 1.1] } : { rotate: 0 }}
            transition={{ duration: 1.1 }}>
            <rect x="35" y="80" width="130" height="105" rx="8" fill="var(--primary)" />
            <rect x="25" y="58" width="150" height="34" rx="7" fill="var(--accent)" />
            <rect x="88" y="58" width="24" height="127" fill="#fff3d6" />
            <path d="M100 58C60 8 20 50 100 58c80-8 40-50 0 0z" fill="none" stroke="#fff3d6" strokeWidth="11" />
          </motion.svg>
          <span className="hint light">{phase === 'idle' ? text.giftLabel : text.giftOpening}</span>
        </button>
      ) : (
        <>
          {!still && <Confetti />}
          {showCoupon && <Coupons coupons={coupons} text={text} />}
        </>
      )}
    </Overlay>
  )
}

const colors = ['#ffd166', '#f4a6b4', '#fff', '#8ecae6', '#c8102e']
function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2
        const r = 110 + ((i * 53) % 130)
        return (
          <motion.i key={i} style={{ background: colors[i % colors.length] }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(a) * r, y: [0, Math.sin(a) * r - 80, Math.sin(a) * r + 220], rotate: 540, opacity: [1, 1, 0] }}
            transition={{ duration: 1.8, ease: 'easeOut' }} />
        )
      })}
    </div>
  )
}
