import { useEffect, useState } from 'react'
import { type Album, watchAlbums } from '../data'
export function useAlbums() {
  const [albums, setAlbums] = useState<Album[] | null>(null)
  useEffect(() => watchAlbums(setAlbums), [])
  return albums
}
