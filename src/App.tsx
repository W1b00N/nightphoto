import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import AlbumPage from './pages/AlbumPage'

const link = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-sm transition-colors ${isActive ? 'text-amber' : 'text-mist hover:text-white'}`

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line/60 bg-night/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link to="/" className="font-display text-xl font-bold tracking-tight">Night<span className="text-amber">Photo</span></Link>
          <nav><NavLink to="/" end className={link}>หน้าแรก</NavLink><NavLink to="/gallery" className={link}>แกลเลอรี</NavLink></nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:slug" element={<AlbumPage />} />
          <Route path="*" element={<p className="p-20 text-center text-mist">ไม่พบหน้านี้ <Link className="text-amber underline" to="/">กลับหน้าแรก</Link></p>} />
        </Routes>
      </main>
      <footer className="mt-24 border-t border-line/60 px-5 py-8 text-center text-sm text-mist">
        © {new Date().getFullYear()} NightPhoto · หากพบภาพของคุณและต้องการให้ลบ กรุณาแจ้งทางอีเมลของเรา
      </footer>
    </>
  )
}
