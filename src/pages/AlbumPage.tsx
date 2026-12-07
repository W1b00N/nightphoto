import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { type Album, getAlbum } from '../data'
import QrCard from '../components/QrCard'

export default function AlbumPage() {
  const { slug = '' } = useParams()
  const [album, setAlbum] = useState<Album | null | undefined>(undefined)
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => { getAlbum(slug).then(setAlbum) }, [slug])

  useEffect(() => {
    if (open === null || !album) return
    const n = album.photos.length
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen(i => (i! + 1) % n)
      if (e.key === 'ArrowLeft') setOpen(i => (i! - 1 + n) % n)
    }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [open, album])

  if (album === undefined) return <p className="p-20 text-center text-mist">กำลังโหลด…</p>
  if (!album) return <p className="p-20 text-center text-mist">ไม่พบอัลบั้ม หรืออัลบั้มนี้ถูกปิดเผยแพร่ <Link className="text-amber underline" to="/gallery">กลับแกลเลอรี</Link></p>

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12">
      <Link to="/gallery" className="text-sm text-mist hover:text-amber">‹ แกลเลอรี</Link>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 className="font-display text-4xl font-bold sm:text-5xl">{album.title}</h1>
          <p className="mt-3 max-w-lg text-mist">{album.description}</p>
        </div>
        <QrCard slug={album.slug} title={album.title} />
      </div>
      <div className="mt-10 columns-2 gap-3 md:columns-3 lg:columns-4">
        {album.photos.map((p, i) => (
          <button key={p.id} onClick={() => setOpen(i)} className="mb-3 block w-full overflow-hidden rounded-sm bg-dusk" style={{ aspectRatio: `${p.w}/${p.h}` }} aria-label={`เปิดภาพที่ ${i + 1}`}>
            <img src={p.thumb} alt="" loading="lazy" className="h-full w-full object-cover transition hover:opacity-80" />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-night/95 p-4" role="dialog" aria-modal onClick={() => setOpen(null)}>
          <img src={album.photos[open].src} alt="" className="max-h-full max-w-full object-contain" onClick={e => e.stopPropagation()} />
          <button className="absolute right-4 top-4 px-3 py-1 text-2xl text-mist hover:text-white" aria-label="ปิด">×</button>
          <p className="absolute bottom-4 text-sm text-mist">{open + 1} / {album.photos.length}</p>
        </div>
      )}
    </div>
  )
}
