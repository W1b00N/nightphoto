import { Link } from 'react-router-dom'
import AlbumCard from '../components/AlbumCard'
import { useAlbums } from '../components/useAlbums'

export default function Home() {
  const albums = useAlbums()
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-amber/25 blur-[130px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-28 pt-28 sm:pt-40">
          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl">
            เมื่อไฟถนนติด<br />เรื่องราวของคืนนั้นก็เริ่ม
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-mist">NightPhoto ถ่ายภาพงานและอีเวนต์ยามค่ำคืน สแกน QR หน้างานเพื่อดูภาพของคุณได้ทันที</p>
          <Link to="/gallery" className="mt-9 inline-block rounded-sm bg-amber px-6 py-3 font-medium text-night transition hover:bg-white">ดูแกลเลอรี</Link>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl font-medium">อัลบั้มล่าสุด</h2>
          <Link to="/gallery" className="text-sm text-amber hover:underline">ดูทั้งหมด</Link>
        </div>
        {!albums ? <p className="text-mist">กำลังโหลด…</p> : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{albums.slice(0, 4).map(a => <AlbumCard key={a.slug} a={a} />)}</div>
        )}
      </section>
    </>
  )
}
