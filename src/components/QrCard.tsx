import { useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'

const save = (href: string, name: string) => { const a = document.createElement('a'); a.href = href; a.download = name; a.click() }

export default function QrCard({ slug, title }: { slug: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const url = `${location.origin}${import.meta.env.BASE_URL}#/gallery/${slug}`
  const svg = () => ref.current!.querySelector('svg')!
  const xml = () => new XMLSerializer().serializeToString(svg())
  const dlSvg = () => save(URL.createObjectURL(new Blob([xml()], { type: 'image/svg+xml' })), `${slug}-qr.svg`)
  const dlPng = () => {
    const img = new Image(), size = 1024
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = size
      const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); g.drawImage(img, 0, 0, size, size)
      save(c.toDataURL('image/png'), `${slug}-qr.png`)
    }
    img.src = 'data:image/svg+xml;base64,' + btoa(xml())
  }
  return (
    <div className="flex items-center gap-5 rounded-sm border border-line bg-dusk p-4">
      <div ref={ref} className="shrink-0 rounded-sm bg-white p-2"><QRCodeSVG value={url} size={112} level="M" marginSize={0} title={`QR ${title}`} /></div>
      <div className="min-w-0">
        <p className="font-medium">QR Code ของอัลบั้มนี้</p>
        <p className="mt-1 truncate text-xs text-mist">{url}</p>
        <div className="mt-3 flex gap-2 text-sm">
          <button onClick={dlPng} className="rounded-sm bg-amber px-3 py-1.5 font-medium text-night hover:bg-white">ดาวน์โหลด PNG</button>
          <button onClick={dlSvg} className="rounded-sm border border-line px-3 py-1.5 hover:border-amber">SVG</button>
        </div>
      </div>
    </div>
  )
}
