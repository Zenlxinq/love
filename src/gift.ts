// ประกอบข้อมูลจาก EDIT-ME.ts ให้หน้าเว็บ (ปกติไม่ต้องแก้ไฟล์นี้)
import * as me from './EDIT-ME'
import { placeholder } from './placeholders'

const files = import.meta.glob<string>('./photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, import: 'default' })
const songs = import.meta.glob<string>('./music/*.mp3', { eager: true, import: 'default' })

const found = Object.keys(files).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
const photos = found.length
  ? found.map((path, i) => ({ url: files[path], caption: me.captions[i] ?? '' }))
  : me.captions.map((caption, i) => ({ url: placeholder(i), caption }))

/** แทน {to} {from} ในทุกข้อความ */
function fill<T>(value: T): T {
  if (typeof value === 'string') return value.replaceAll('{to}', me.names.to).replaceAll('{from}', me.names.from) as T
  if (Array.isArray(value)) return value.map(fill) as T
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)])) as T
  return value
}

export const text = fill(me.text)
export const gift = {
  ...me.names, photos,
  music: Object.values(songs)[0] ?? null,
  ...fill({ letter: me.letter, coupons: me.coupons, reasons: me.reasons, balloons: me.balloons,
    catchPrize: me.catchPrize, secret: me.secret, openWhen: me.openWhen, pets: me.pets }),
}
export const colors = me.colors
export type Gift = typeof gift
export type Text = typeof text
