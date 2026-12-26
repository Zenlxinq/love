import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Overlay from './Overlay'
import { Heart } from './art'
import { chime } from '../sound'
import type { GiftConfig, GiftText } from '../config'

export type ActivityId = 'gacha' | 'balloons' | 'catchGame' | 'scratch' | 'openWhen'
type Label = 'gachaLabel' | 'balloonLabel' | 'catchLabel' | 'scratchLabel' | 'openWhenLabel'
type Props = { gift: GiftConfig; text: GiftText }

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="#4a1f24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

export const activities: { id: ActivityId; label: Label; tint: string; icon: ReactNode }[] = [
  { id: 'gacha', label: 'gachaLabel', tint: '#ffd9e0', icon: <Icon><circle cx="20" cy="15" r="12" /><path d="M9 26h22v10H9zM17 31h6" /></Icon> },
  { id: 'balloons', label: 'balloonLabel', tint: '#d5ecf7', icon: <Icon><ellipse cx="20" cy="16" rx="10" ry="12" /><path d="M20 28q-5 4 0 9" /></Icon> },
  { id: 'catchGame', label: 'catchLabel', tint: '#ffe9b8', icon: <Icon><path d="M20 33C0 20 11 3 20 14c9-11 20 6 0 19z" /></Icon> },
  { id: 'scratch', label: 'scratchLabel', tint: '#dcefd5', icon: <Icon><rect x="5" y="10" width="30" height="20" rx="3" /><path d="M12 24l6-8M18 25l6-9M25 24l4-6" /></Icon> },
  { id: 'openWhen', label: 'openWhenLabel', tint: '#e5dcf5', icon: <Icon><rect x="5" y="9" width="30" height="22" rx="3" /><path d="M6 11l14 12 14-12" /></Icon> },
]

export function Activity({ id, gift, text, close }: Props & { id: ActivityId; close: () => void }) {
  const Body = { gacha: Gacha, balloons: Balloons, catchGame: CatchGame, scratch: Scratch, openWhen: OpenWhen }[id]
  const label = text[activities.find((a) => a.id === id)!.label]
  return (
    <Overlay label={label} closeText={text.close} close={close}>
      <h2 className="play-title">{label}</h2>
      <Body gift={gift} text={text} />
    </Overlay>
  )
}

const candy = ['#f4a6b4', '#8ecae6', '#ffd166', '#b5d99c', '#c5b3e6', '#ff9e7a']

function Gacha({ gift, text }: Props) {
  const [n, setN] = useState(0)
  const [busy, setBusy] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const turn = () => {
    setBusy(true); chime([300, 360, 420, 480], 0.1)
    timer.current = window.setTimeout(() => { setBusy(false); setN((v) => v + 1); chime([880, 1175]) }, 800)
  }
  const total = gift.reasons.length
  return (
    <>
      <motion.svg viewBox="0 0 160 190" width="170" aria-hidden="true" animate={busy ? { rotate: [0, -5, 5, -5, 5, 0] } : {}} transition={{ duration: 0.8 }}>
        <circle cx="80" cy="70" r="66" fill="#eaf6fb" />
        {[[45, 98], [75, 106], [106, 100], [56, 72], [92, 76], [118, 72], [78, 45]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="17" fill={candy[i % 6]} stroke="#fff" strokeWidth="3" />
        ))}
        <rect x="24" y="126" width="112" height="60" rx="12" fill="var(--primary)" />
        <circle cx="80" cy="155" r="17" fill="#fff" /><path d="M68 155h24" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
      </motion.svg>
      {n > 0 && !busy && (
        <motion.p key={n} className="card" initial={{ y: -60, scale: 0.2 }} animate={{ y: 0, scale: 1 }} transition={{ type: 'spring' }} aria-live="polite">
          {total ? gift.reasons[(n - 1) % total] : ''}<small>{((n - 1) % total) + 1}/{total}</small>
        </motion.p>
      )}
      <button className="pill" disabled={busy || !total} onClick={turn}>{n ? text.gachaAgain : text.gachaTurn}</button>
    </>
  )
}

function Balloons({ gift, text }: Props) {
  const [popped, setPopped] = useState<number[]>([])
  const still = useReducedMotion()
  return (
    <>
      <p className="hint light">{text.balloonHint}</p>
      <div className="balloons">
        {gift.balloons.map((word, i) => popped.includes(i) ? (
          <motion.span key={i} className="word" initial={{ scale: 2 }} animate={{ scale: 1 }}>{word}</motion.span>
        ) : (
          <motion.button key={i} aria-label={`${text.balloonLabel} ${i + 1}`} onClick={() => { setPopped([...popped, i]); chime([200 + i * 90], 0) }}
            animate={still ? {} : { y: [0, -10, 0] }} transition={{ duration: 2 + (i % 3) * 0.4, repeat: Infinity }}>
            <svg viewBox="0 0 60 90" width="76" aria-hidden="true">
              <ellipse cx="30" cy="32" rx="27" ry="31" fill={candy[i % 6]} />
              <path d="M26 62h8l-4 6zM30 68q-8 9 0 20" fill={candy[i % 6]} stroke="#fff" />
              <ellipse cx="20" cy="20" rx="6" ry="9" fill="#fff" opacity=".6" />
            </svg>
          </motion.button>
        ))}
      </div>
    </>
  )
}

const GOAL = 10
function CatchGame({ gift, text }: Props) {
  const [score, setScore] = useState(0)
  const still = useReducedMotion()
  const done = score >= GOAL
  const catchOne = () => { setScore((s) => s + 1); chime([600 + score * 60], 0) }
  if (done) return (
    <motion.div className="card" initial={{ scale: 0.3 }} animate={{ scale: 1 }}>
      <span>{text.catchDone}</span><b>{gift.catchPrize}</b>
    </motion.div>
  )
  return (
    <>
      <p className="hint light" aria-live="polite">{text.catchHint} ({score}/{GOAL})</p>
      <div className="sky">
        {still ? (
          <button className="falling" style={{ left: `${(score * 37) % 80}%`, top: `${(score * 53) % 75}%` }} onClick={catchOne} aria-label={text.catchLabel}><Heart /></button>
        ) : [0, 1, 2, 3].map((i) => (
          <motion.button key={`${i}-${score}`} className="falling" style={{ left: `${(i * 23 + score * 17) % 82}%` }} aria-label={text.catchLabel}
            initial={{ top: '-15%' }} animate={{ top: '105%' }} transition={{ duration: 3 + i * 0.5, delay: i * 0.6, repeat: Infinity, ease: 'linear' }}
            onPointerDown={catchOne} onClick={(e) => e.detail === 0 && catchOne()}><Heart /></motion.button>
        ))}
      </div>
    </>
  )
}

function Scratch({ gift, text }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [done, setDone] = useState(false)
  useEffect(() => {
    const g = canvas.current?.getContext('2d')
    if (!g) return
    g.fillStyle = '#b9bcc6'; g.fillRect(0, 0, 300, 160)
    g.fillStyle = '#fff'
    for (let i = 0; i < 90; i++) g.fillRect((i * 97) % 300, (i * 53) % 160, 3, 3)
  }, [])
  const rub = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return
    const c = canvas.current!, g = c.getContext('2d')!, box = c.getBoundingClientRect()
    g.globalCompositeOperation = 'destination-out'
    g.beginPath()
    g.arc((e.clientX - box.left) * (300 / box.width), (e.clientY - box.top) * (160 / box.height), 22, 0, Math.PI * 2)
    g.fill()
  }
  const check = () => {
    const data = canvas.current!.getContext('2d')!.getImageData(0, 0, 300, 160).data
    let clear = 0
    for (let i = 3; i < data.length; i += 4) if (data[i] === 0) clear++
    if (clear / (data.length / 4) > 0.45) { setDone(true); chime([523, 784, 1047]) }
  }
  return (
    <>
      <p className="hint light">{text.scratchHint}</p>
      <div className="scratch">
        <p>{gift.secret}</p>
        {!done && <canvas ref={canvas} width="300" height="160" aria-hidden="true" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); rub(e) }} onPointerMove={rub} onPointerUp={check} onPointerCancel={check} />}
      </div>
      {!done && <button className="pill" onClick={() => setDone(true)}>{text.scratchReveal}</button>}
    </>
  )
}

function OpenWhen({ gift, text }: Props) {
  const [i, setI] = useState<number | null>(null)
  if (i !== null) return (
    <>
      <motion.div className="card" initial={{ rotateX: 90 }} animate={{ rotateX: 0 }}>
        <span>{gift.openWhen[i].when}</span><b>{gift.openWhen[i].message}</b>
      </motion.div>
      <button className="pill" onClick={() => setI(null)}>{text.back}</button>
    </>
  )
  return (
    <>
      <p className="hint light">{text.openWhenHint}</p>
      <div className="envelopes">
        {gift.openWhen.map((o, n) => (
          <button key={n} style={{ background: candy[n % 6] }} onClick={() => { setI(n); chime([660, 990]) }}><Heart />{o.when}</button>
        ))}
      </div>
    </>
  )
}
