export const Heart = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 22" className={className} aria-hidden="true" width="1em" height="1em">
    <path d="M12 21C-6 10 3-4 12 5c9-9 18 5 0 16z" fill="currentColor" />
  </svg>
)

/** กล่องพัสดุ ใช้ทั้งฉากรถส่งของและฉากแกะกล่อง */
export const ParcelArt = ({ label, open = false }: { label: string; open?: boolean }) => (
  <svg viewBox="0 0 240 220" className="parcel-art" aria-hidden="true">
    <ellipse cx="120" cy="208" rx="96" ry="9" fill="#000" opacity=".12" />
    <rect x="32" y="78" width="176" height="126" rx="8" fill="#c99a66" />
    <rect x="103" y="78" width="34" height="126" fill="var(--primary)" />
    <g className={open ? 'lid open' : 'lid'}>
      <rect x="22" y="52" width="196" height="38" rx="7" fill="#ddb27d" />
      <rect x="103" y="52" width="34" height="38" fill="var(--primary)" />
    </g>
    <path className={open ? 'tape torn' : 'tape'} d="M46 64h148v13H46z" fill="#f3e3b8" opacity=".85" />
    <g transform="rotate(-5 120 148)">
      <rect x="60" y="122" width="120" height="52" rx="4" fill="#fff" />
      <rect x="66" y="128" width="108" height="40" fill="none" stroke="var(--primary)" strokeDasharray="4 3" />
      <text x="120" y="155" textAnchor="middle" fontSize="19" fontWeight="700" fill="var(--ink)">{label}</text>
    </g>
  </svg>
)

type Colors = { fur: string; shade: string; belly: string }

const Face = ({ y }: { y: number }) => (
  <>
    <g className="eyes" fill="#2b1a1c"><circle cx="42" cy={y} r="6" /><circle cx="78" cy={y} r="6" /></g>
    <g fill="#fff"><circle cx="44" cy={y - 2} r="2" /><circle cx="80" cy={y - 2} r="2" /></g>
    <circle cx="31" cy={y + 14} r="7" fill="#f4a6b4" opacity=".7" /><circle cx="89" cy={y + 14} r="7" fill="#f4a6b4" opacity=".7" />
    <ellipse cx="60" cy={y + 10} rx="4" ry="3" fill="#ef8496" />
    <path d={`M60 ${y + 13}q-4 7-10 2M60 ${y + 13}q4 7 10 2`} fill="none" stroke="#6b3a3f" strokeWidth="2" strokeLinecap="round" />
    <path d={`M28 ${y + 8}l-18-4M28 ${y + 13}l-18 3M92 ${y + 8}l18-4M92 ${y + 13}l18 3`} stroke="#b59c98" strokeWidth="1.2" />
  </>
)

/** สโน: วินเทอร์ไวท์ สี pearl ตัวกลมเล็ก หูเล็ก มีแถบเทาจางกลางหัว */
export const Sno = ({ c }: { c: Colors }) => (
  <svg viewBox="0 0 120 110" aria-hidden="true" className="pet">
    <g fill={c.fur} stroke={c.shade} strokeWidth="2"><circle cx="30" cy="30" r="12" /><circle cx="90" cy="30" r="12" /></g>
    <circle cx="30" cy="30" r="6" fill="#f4b9c4" /><circle cx="90" cy="30" r="6" fill="#f4b9c4" />
    <ellipse cx="60" cy="66" rx="48" ry="41" fill={c.fur} stroke={c.shade} strokeWidth="2" />
    <path d="M52 26q8-3 16 0-2 18-8 29-6-11-8-29z" fill={c.shade} opacity=".55" />
    <ellipse cx="60" cy="87" rx="28" ry="17" fill={c.belly} />
    <Face y={62} />
    <g fill="#f7c4bc"><ellipse cx="45" cy="92" rx="8" ry="6" /><ellipse cx="75" cy="92" rx="8" ry="6" /><ellipse cx="42" cy="106" rx="10" ry="4" /><ellipse cx="78" cy="106" rx="10" ry="4" /></g>
  </svg>
)

/** จ้ำม้ำ: ไจแอนท์ สีครีมทอง ตัวใหญ่ หูตั้ง แก้มป่อง กอดเมล็ดทานตะวัน */
export const Jammam = ({ c }: { c: Colors }) => (
  <svg viewBox="0 0 120 110" aria-hidden="true" className="pet">
    <g fill={c.shade}><ellipse cx="27" cy="22" rx="14" ry="18" transform="rotate(-25 27 22)" /><ellipse cx="93" cy="22" rx="14" ry="18" transform="rotate(25 93 22)" /></g>
    <g fill="#e9a3a0"><ellipse cx="28" cy="23" rx="7" ry="11" transform="rotate(-25 28 23)" /><ellipse cx="92" cy="23" rx="7" ry="11" transform="rotate(25 92 23)" /></g>
    <path d="M60 16C92 16 100 40 102 56c20 8 18 48-10 50-18 4-46 4-64 0C0 104-2 64 18 56 20 40 28 16 60 16z" fill={c.fur} />
    <path d="M60 22q10 16 4 32h-8q-6-16 4-32z" fill={c.belly} />
    <g fill={c.belly}><ellipse cx="34" cy="76" rx="22" ry="17" /><ellipse cx="86" cy="76" rx="22" ry="17" /><ellipse cx="60" cy="90" rx="32" ry="18" /></g>
    <Face y={55} />
    <path d="M60 78q12 12 0 25-12-13 0-25z" fill="#5a4a42" /><path d="M60 81v18" stroke="#fff" strokeWidth="2" />
    <g fill="#f7c4bc"><ellipse cx="49" cy="91" rx="8" ry="6" /><ellipse cx="71" cy="91" rx="8" ry="6" /><ellipse cx="34" cy="106" rx="11" ry="4" /><ellipse cx="86" cy="106" rx="11" ry="4" /></g>
  </svg>
)
