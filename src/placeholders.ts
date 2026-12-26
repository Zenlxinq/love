// รูปตัวอย่างวาดด้วย SVG เอง ไม่มีปัญหาลิขสิทธิ์
const skies = ['#f9c9b6', '#a9d8e6', '#f6dc9c', '#c3c7e8', '#3b3f6b']
const grounds = ['#e2867a', '#e9c88f', '#9bbf8f', '#8d93c4', '#232646']

export function placeholder(i: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
<rect width="300" height="300" fill="${skies[i % 5]}"/>
<circle cx="${70 + i * 40}" cy="75" r="30" fill="#fff6dd"/>
<path d="M0 215Q80 160 160 205T300 195V300H0Z" fill="${grounds[i % 5]}"/>
<g fill="#4a1f24"><circle cx="128" cy="190" r="17"/><path d="M103 262q4-52 25-52t25 52z"/><circle cx="172" cy="196" r="15"/><path d="M150 262q4-47 22-47t24 47z"/></g>
<path d="M150 160c-22-13-20-31-8-31 5 0 8 4 8 7 0-3 3-7 8-7 12 0 14 18-8 31z" fill="#c8102e"/>
</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
