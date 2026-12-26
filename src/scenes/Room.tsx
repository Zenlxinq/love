import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Jammam, Sno } from './art'
import { gift, text } from '../gift'
import PhotoViewer from './PhotoViewer'
import Letter from './Letter'
import GiftBox from './GiftBox'
import { Activity, type ActivityId } from './Play'
import { chime } from '../sound'

type Item = 'photoViewer' | 'letter' | 'openWhen' | 'gacha' | 'balloons' | 'catchGame' | 'scratch'
const items: Item[] = ['photoViewer', 'letter', 'openWhen', 'gacha', 'balloons', 'catchGame', 'scratch']
type Spot = Item | 'calendar' | 'window' | 'gift' | 'sno' | 'jammam'

// ตำแหน่งของแต่ละชิ้น: จอตั้ง (400×720) และจอนอน (900×520)
const layouts = {
  tall: { w: 400, top: 70, h: 660, floor: 500, at: {
    photoViewer: [18, 96], window: [272, 92], calendar: [26, 248], openWhen: [148, 258], balloons: [284, 252],
    scratch: [158, 370], letter: [20, 420], gacha: [276, 430], catchGame: [36, 586], gift: [150, 578], sno: [294, 622], jammam: [154, 464] } },
  wide: { w: 900, top: 60, h: 445, floor: 362, at: {
    photoViewer: [36, 84], window: [392, 74], calendar: [44, 232], openWhen: [290, 214], balloons: [580, 80],
    scratch: [556, 250], letter: [150, 262], gacha: [696, 262], catchGame: [812, 378], gift: [406, 374], sno: [312, 402], jammam: [568, 374] } },
} as const

function useLayout() {
  const query = '(min-aspect-ratio: 1/1)'
  const [wide, setWide] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const m = matchMedia(query)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide ? layouts.wide : layouts.tall
}

const thaiDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })

const tagWidth = (s: string) => s.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '').length * 10 + 24

function Hotspot({ x, y, w, h, label, onClick, done, hint, children }: {
  x: number; y: number; w: number; h: number; label: string; onClick: () => void
  done?: boolean; hint?: boolean; children: ReactNode
}) {
  const key = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() }
  }
  const tw = tagWidth(label)
  return (
    <g transform={`translate(${x} ${y})`} className="spot" role="button" tabIndex={0} aria-label={label} onClick={onClick} onKeyDown={key}>
      <rect width={w} height={h} fill="transparent" />
      <g className="art">{children}</g>
      <g transform={`translate(${w / 2} ${h + 13})`} aria-hidden="true">
        <rect x={-tw / 2} y="-12" width={tw} height="24" rx="12" fill="#fff" />
        <text textAnchor="middle" y="5" fontSize="15" fontWeight="700" fill="#4a1f24">{label}</text>
      </g>
      {done && <g transform={`translate(${w - 4} 4)`}><circle r="12" fill="#ff5c7a" stroke="#fff" strokeWidth="2.5" /><text textAnchor="middle" y="5" fontSize="14" fill="#fff">♥</text></g>}
      {hint && <g transform={`translate(${w - 4} 4)`}><path className="spark" d="M0-13L3-3 13 0 3 3 0 13-3 3-13 0-3-3Z" fill="#ffe27a" /></g>}
    </g>
  )
}

export default function Room({ restart }: { restart: () => void }) {
  const L = useLayout()
  const [found, setFound] = useState<Item[]>([])
  const [open, setOpen] = useState<Item | 'gift' | null>(null)
  const [night, setNight] = useState(true)
  const [line, setLine] = useState({ sno: 0, jammam: 0 })
  const [note, setNote] = useState(text.roomHint)
  const list = items
  const left = list.length - found.length
  const ready = left <= 0

  useEffect(() => {
    if (!note) return
    const t = setTimeout(() => setNote(''), 2600)
    return () => clearTimeout(t)
  }, [note])

  const show = (id: Item) => {
    chime([520, 780])
    setOpen(id)
  }
  // นับหัวใจตอนปิดหน้าต่าง ผู้รับจะได้เห็นว่าตัวเลขเพิ่ม
  const close = () => {
    if (open && open !== 'gift' && !found.includes(open)) {
      const next = [...found, open]
      setFound(next)
      chime([784, 988, 1319])
      if (next.length === list.length) setNote(text.giftReady)
    }
    setOpen(null)
  }
  const openGift = () => {
    if (ready) { chime([523, 784]); setOpen('gift') }
    else { chime([220, 180]); setNote(text.giftLocked.replace('{n}', String(left))) }
  }

  const pet = (id: 'sno' | 'jammam') => {
    const lines = gift.pets[id].lines
    setNote(lines[line[id] % lines.length] ?? '')
    setLine({ ...line, [id]: line[id] + 1 })
    chime(id === 'sno' ? [1200, 1500] : [500, 650], 0.07)
  }

  const today = new Date(); today.setHours(0, 0, 0, 0)
  const days = Math.abs(Math.round((today.getTime() - new Date(`${gift.date}T00:00:00`).getTime()) / 86_400_000))
  const spot = (id: Spot) => ({ x: L.at[id][0], y: L.at[id][1] })
  const item = (id: Item, label: string) => ({ ...spot(id), label, done: found.includes(id), hint: !found.includes(id), onClick: () => show(id) })

  return (
    <div className={night ? 'full room night-on' : 'full room'}>
      <div className="hud">
        <b>{text.roomTitle}</b>
        <div className="meter" role="status">
          <span>{text.hearts} {found.length}/{list.length}</span>
          <i><em style={{ width: `${list.length ? (found.length / list.length) * 100 : 100}%` }} /></i>
        </div>
        <button className="again" onClick={restart} aria-label={text.replay} title={text.replay}>↻</button>
      </div>

      <svg className="house" viewBox={`0 ${L.top} ${L.w} ${L.h}`} preserveAspectRatio="xMidYMid meet">
        <rect x="-2000" y="-2000" width="5000" height={2000 + L.floor} className="wall" />
        <rect x="-2000" y={L.floor} width="5000" height="2000" className="floor" />
        <rect x="-2000" y={L.floor - 8} width="5000" height="12" fill="#fff4e0" opacity=".85" />
        <ellipse cx={L.w / 2} cy={L.floor + (L.top + L.h - L.floor) * 0.6} rx={L.w * 0.34} ry={(L.top + L.h - L.floor) * 0.3} className="rug" />

        <Hotspot {...spot('window')} w={108} h={118} label={text.lamp} onClick={() => { setNight(!night); chime([440, 660]) }}>
          <rect width="108" height="118" rx="54" fill="#fff4e0" />
          <rect x="8" y="8" width="92" height="102" rx="46" fill={night ? '#171a45' : '#aee1f9'} />
          {night ? <><path d="M62 28a22 22 0 1 0 18 34 26 26 0 0 1-18-34z" fill="#ffe27a" />
            {[[28, 40], [36, 82], [76, 90], [50, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" className="twinkle" />)}</>
            : <><circle cx="68" cy="42" r="17" fill="#ffd27a" /><path d="M24 82q4-18 22-10 14-14 26 2 18 0 14 14H28z" fill="#fff" /></>}
          <path d="M54 8v102M8 60h92" stroke="#fff4e0" strokeWidth="5" />
        </Hotspot>

                  <Hotspot {...item('photoViewer', text.photosLabel)} w={232} h={112}>
            <path d="M0 8q116 30 232 0" stroke="#fff4e0" strokeWidth="2.5" fill="none" />
            {gift.photos.slice(0, 3).map((p, i) => (
              <g key={i} transform={`translate(${8 + i * 76} ${i === 1 ? 22 : 17}) rotate(${[-7, 2, 7][i]})`}>
                <rect width="66" height="80" fill="#fff" />
                <image href={p.url} x="5" y="5" width="56" height="56" preserveAspectRatio="xMidYMid slice" />
                <rect x="28" y="-8" width="10" height="17" rx="3" fill="#ffd27a" />
              </g>
            ))}
          </Hotspot>

        <g transform={`translate(${L.at.calendar[0]} ${L.at.calendar[1]})`}>
          <>
            <rect width="92" height="94" rx="10" fill="#fff4e0" />
            <path d="M0 24V10Q0 0 10 0h72q10 0 10 10v14z" fill="#ff5c7a" />
            <text x="46" y="68" textAnchor="middle" fontSize={days > 999 ? 26 : 34} fontWeight="700" fill="#4a1f24">{days}</text>
            <text x="46" y="86" textAnchor="middle" fontSize="13" fill="#4a1f24">{text.counterDays}</text>
            <text x="46" y="17" textAnchor="middle" fontSize="12" fill="#fff">♥ ♥ ♥</text>
            <title>{thaiDate(gift.date)}</title>
          </>
        </g>

                  <Hotspot {...item('openWhen', text.openWhenLabel)} w={106} h={76}>
            {['#8fd6c2', '#ffd27a', '#c9b6ff', '#ff8fa3'].map((c, i) => (
              <rect key={c} x={6 + i * 22} y={i % 2 ? 4 : 14} width="30" height="54" rx="3" fill={c} transform={`rotate(${i * 4 - 6} ${20 + i * 22} 40)`} />
            ))}
            <rect y="42" width="106" height="34" rx="6" fill="#c9805c" /><rect x="34" y="52" width="38" height="12" rx="6" fill="#fff4e0" />
          </Hotspot>

                  <Hotspot {...item('balloons', text.balloonLabel)} w={94} h={124}>
            <g className="bob">
              {[[28, 36, '#ff8fa3'], [66, 30, '#8fd6c2'], [48, 62, '#ffd27a']].map(([x, y, c]) => (
                <g key={String(c)}><path d={`M${x} ${Number(y) + 24}Q48 100 48 122`} stroke="#fff" fill="none" />
                  <ellipse cx={x} cy={y} rx="23" ry="27" fill={String(c)} /><ellipse cx={Number(x) - 8} cy={Number(y) - 9} rx="5" ry="8" fill="#fff" opacity=".55" /></g>
              ))}
            </g>
          </Hotspot>

                  <Hotspot {...item('scratch', text.scratchLabel)} w={88} h={58}>
            <g transform="rotate(-5 44 29)">
              <rect width="88" height="58" rx="8" fill="#fff4e0" /><rect x="10" y="20" width="68" height="28" rx="5" fill="#b9bcc6" />
              <path d="M20 42l12-16M38 42l12-16M56 42l12-16" stroke="#fff" strokeWidth="3" />
              <circle cx="44" cy="8" r="5" fill="#ff5c7a" />
            </g>
          </Hotspot>

                  <Hotspot {...item('letter', text.letterLabel)} w={132} h={114}>
            <rect y="48" width="132" height="16" rx="5" fill="#e6a67c" />
            <path d="M12 64h12l-4 50h-8zM108 64h12v50h-8z" fill="#c9805c" />
            <g transform="translate(30 14) rotate(-6)"><rect width="56" height="36" rx="4" fill="#fff" /><path d="M2 3l26 19L54 3" fill="none" stroke="#ff8fa3" strokeWidth="3" /><text x="28" y="31" textAnchor="middle" fontSize="15" fill="#ff5c7a">♥</text></g>
            <rect x="98" y="26" width="18" height="22" rx="4" fill="#8fd6c2" /><path d="M107 26q-12-16 0-24 12 8 0 24" fill="#5fb89f" />
          </Hotspot>

                  <Hotspot {...item('gacha', text.gachaLabel)} w={96} h={140}>
            <circle cx="48" cy="46" r="46" fill="#e6f7fb" opacity=".95" />
            {[[28, 64, '#ff8fa3'], [50, 70, '#8fd6c2'], [70, 62, '#ffd27a'], [40, 46, '#c9b6ff'], [62, 44, '#ff9e7a']].map(([x, y, c]) => (
              <circle key={String(c)} cx={x} cy={y} r="12" fill={String(c)} stroke="#fff" strokeWidth="2" />
            ))}
            <rect x="8" y="84" width="80" height="56" rx="10" fill="#ff5c7a" /><circle cx="48" cy="108" r="13" fill="#fff" /><path d="M39 108h18" stroke="#ff5c7a" strokeWidth="5" strokeLinecap="round" />
          </Hotspot>

                  <Hotspot {...item('catchGame', text.catchLabel)} w={74} h={86}>
            <rect x="16" width="42" height="14" rx="4" fill="#ffd27a" />
            <rect x="6" y="12" width="62" height="74" rx="18" fill="#e6f7fb" opacity=".85" />
            {[[24, 66], [46, 70], [36, 50], [52, 48], [22, 40]].map(([x, y]) => <text key={`${x}${y}`} x={x} y={y} textAnchor="middle" fontSize="23" fill="#ff5c7a">♥</text>)}
          </Hotspot>

                  <Hotspot {...spot('gift')} w={100} h={98} label={text.giftLabel} onClick={openGift} hint={ready}>
            <g className={ready ? 'jump' : ''}>
              {ready && <circle cx="50" cy="56" r="66" fill="#ffe27a" opacity=".35" />}
              <rect x="8" y="38" width="84" height="60" rx="7" fill="#ff5c7a" /><rect x="2" y="24" width="96" height="22" rx="6" fill="#ff8fa3" />
              <rect x="43" y="24" width="14" height="74" fill="#fff4e0" /><path d="M50 24C24-10 2 22 50 24c48-2 26-34 0 0z" fill="none" stroke="#fff4e0" strokeWidth="7" />
              {!ready && <g transform="translate(50 68)"><path d="M-9-4v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#4a1f24" strokeWidth="4" /><rect x="-14" y="-5" width="28" height="23" rx="5" fill="#ffd27a" /><circle cy="6" r="3.5" fill="#4a1f24" /></g>}
            </g>
          </Hotspot>

        <Hotspot {...spot('sno')} w={72} h={66} label={gift.pets.sno.name} onClick={() => pet('sno')}>
          <svg width="72" height="66" viewBox="0 0 120 110"><Sno c={gift.pets.sno.colors} /></svg>
        </Hotspot>
        <Hotspot {...spot('jammam')} w={96} h={82} label={gift.pets.jammam.name} onClick={() => pet('jammam')}>
          <svg width="96" height="82" viewBox="0 0 120 110" preserveAspectRatio="xMidYMax meet"><Jammam c={gift.pets.jammam.colors} /></svg>
        </Hotspot>

        <rect x="-2000" y="-2000" width="5000" height="5000" className="dusk" />
      </svg>

      <AnimatePresence>
        {note && !open && <motion.p key={note} className="say" role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>{note}</motion.p>}
      </AnimatePresence>

      <AnimatePresence>
        {open === 'photoViewer' && <PhotoViewer key="p" photos={gift.photos} start={0} text={text} close={close} />}
        {open === 'letter' && <Letter key="l" letter={gift.letter} text={text} close={close} />}
        {open === 'gift' && <GiftBox key="g" coupons={gift.coupons} showCoupon text={text} close={close} />}
        {open && !['photoViewer', 'letter', 'gift'].includes(open) && <Activity key="a" id={open as ActivityId} gift={gift} text={text} close={close} />}
      </AnimatePresence>
    </div>
  )
}
