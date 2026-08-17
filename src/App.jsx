import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import ScrollToTop from './components/ScrollToTop'
import SEO from './components/SEO'
import useScrollReveal from './hooks/useScrollReveal'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProductsServicesPage from './pages/ProductsServicesPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const { pathname } = useLocation()
  // Re-observe [data-reveal] elements whenever the route (page) changes.
  const scopeRef = useScrollReveal([pathname])

  return (
    <div ref={scopeRef} className="min-h-screen bg-base text-white">
      <ScrollToTop />
      <SEO />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsServicesPage />} />
          <Route path="/products/:slug" element={<ProductsServicesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
