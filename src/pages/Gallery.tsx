import AlbumCard from '../components/AlbumCard'
import { useAlbums } from '../components/useAlbums'

export default function Gallery() {
  const albums = useAlbums()
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <h1 className="font-display text-4xl font-bold">แกลเลอรี</h1>
      <p className="mt-2 text-mist">เลือกอัลบั้มที่ต้องการดู</p>
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
        {!albums ? <p className="text-mist">กำลังโหลด…</p>
          : albums.length === 0 ? <p className="text-mist">ยังไม่มีอัลบั้มที่เผยแพร่</p>
          : albums.map(a => <AlbumCard key={a.slug} a={a} />)}
      </div>
    </div>
  )
}
