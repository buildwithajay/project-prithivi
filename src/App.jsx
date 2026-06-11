import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Sectors from './pages/Sectors'
import Leadership from './pages/Leadership'
import Project from './pages/Project'
import Governance from './pages/Governance'
import Contact from './pages/Contact'
import ScrollToTop from './components/layout/ScrollToTop'

export default function App() {
  return (
    <BrowserRouter>
    <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="sectors" element={<Sectors />} />
          <Route path="leadership" element={<Leadership />} />
          <Route path="project" element={<Project />} />
          <Route path="governance" element={<Governance />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
