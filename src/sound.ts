// เสียงเอฟเฟกต์สังเคราะห์ในเบราว์เซอร์ ไม่ต้องใช้ไฟล์เพลง
let ctx: AudioContext | null = null
let muted = false

export const setMuted = (m: boolean) => { muted = m }

/** เรียกจากการแตะของผู้ใช้เท่านั้น */
export function chime(notes: number[], gap = 0.09) {
  if (muted) return
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    notes.forEach((freq, i) => {
      const t = ctx!.currentTime + i * gap
      const osc = ctx!.createOscillator()
      const vol = ctx!.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      vol.gain.setValueAtTime(0.0001, t)
      vol.gain.exponentialRampToValueAtTime(0.12, t + 0.02)
      vol.gain.exponentialRampToValueAtTime(0.0001, t + 0.35)
      osc.connect(vol).connect(ctx!.destination)
      osc.start(t)
      osc.stop(t + 0.4)
    })
  } catch { /* เครื่องไม่รองรับเสียง ข้ามไป */ }
}
