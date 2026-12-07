import { Link } from 'react-router-dom'
import type { Album } from '../data'

export default function AlbumCard({ a }: { a: Album }) {
  return (
    <Link to={`/gallery/${a.slug}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden rounded-sm bg-dusk">
        <img src={a.cover} alt={a.title} loading="lazy" className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100" />
      </div>
      <h3 className="mt-3 font-display text-lg font-medium">{a.title}</h3>
      <p className="text-sm text-mist">{a.photos.length} ภาพ · {new Date(a.date).toLocaleDateString('th-TH', { dateStyle: 'medium' })}</p>
    </Link>
  )
}
