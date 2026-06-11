import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import NoticeModal from '../ui/NoticeModal'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <NoticeModal />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
