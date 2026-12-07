// Data layer: ตอนนี้เป็นข้อมูลตัวอย่าง เฟส 2 จะสลับเป็น Google Apps Script API โดยไม่ต้องแก้หน้าเว็บ
export type Photo = { id: string; src: string; thumb: string; w: number; h: number }
export type Album = {
  slug: string; title: string; description: string; date: string
  status: 'draft' | 'published'; cover: string; photos: Photo[]
}

const make = (seed: string, n: number): Photo[] =>
  Array.from({ length: n }, (_, i) => {
    const w = 800, h = [600, 1000, 800, 1100][(i * 7 + seed.length) % 4]
    const id = `${seed}-${i}`
    return { id, w, h, thumb: `https://picsum.photos/seed/${id}/400/${Math.round(h / 2)}`, src: `https://picsum.photos/seed/${id}/${w}/${h}` }
  })

const raw = [
  ['rooftop-session', 'Rooftop Session', 'แสงนีออนและเส้นขอบฟ้ายามค่ำบนดาดฟ้า', '2026-11-22', 18],
  ['walking-street', 'Walking Street', 'ความคึกคักของถนนคนเดินหลังพระอาทิตย์ตก', '2026-10-30', 24],
  ['wedding-after-dark', 'Wedding After Dark', 'งานแต่งที่เริ่มตอนค่ำ แสงเทียนและไฟสาย', '2026-10-08', 20],
  ['harbor-lights', 'Harbor Lights', 'ท่าเรือ เรือประมง และแสงสะท้อนบนผิวน้ำ', '2026-09-14', 16],
] as const

const albums: Album[] = raw.map(([slug, title, description, date, n]) => {
  const photos = make(slug, n)
  return { slug, title, description, date, status: 'published', cover: photos[0].thumb, photos }
})

export const getAlbums = async () => albums.filter(a => a.status === 'published')
export const getAlbum = async (slug: string) => (await getAlbums()).find(a => a.slug === slug) ?? null

// Realtime: เฟส 2 จะเปลี่ยนเป็น polling ?action=version ทุก 20 วินาที (หยุดเมื่อแท็บถูกซ่อน)
export function watchAlbums(cb: (a: Album[]) => void) {
  getAlbums().then(cb)
  return () => {}
}
