import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { ContactProvider } from './components/ContactModal'
import { FavoritesProvider } from './lib/FavoritesProvider'
import Home from './pages/Home'
import Browse from './pages/Browse'
import PropertyDetail from './pages/PropertyDetail'
import Agents from './pages/Agents'
import Lawyers from './pages/Lawyers'
import Companies from './pages/Companies'
import LegalHub from './pages/LegalHub'
import Saved from './pages/Saved'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <FavoritesProvider>
      <ContactProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-sand-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/property/:id" element={<PropertyDetail />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/lawyers" element={<Lawyers />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/legal" element={<LegalHub />} />
              <Route path="/saved" element={<Saved />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ContactProvider>
    </FavoritesProvider>
  )
}
