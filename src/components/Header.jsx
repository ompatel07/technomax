import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import { navLinks, company } from '../data/siteData'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false) }
    if (mobileOpen) document.addEventListener('keydown', onKey)
    document.body.classList.toggle('menu-open', mobileOpen)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)
  const isActive = (link) => {
    if (link.href === '/') return location.pathname === '/'
    if (link.type === 'route') return location.pathname.startsWith(link.href)
    return false
  }

  return (
    <header className={`site-header fixed top-0 inset-x-0 z-[10001] transition-all duration-300 ${scrolled ? 'bg-base/95 backdrop-blur-sm border-b border-base-border shadow-lg shadow-black/40' : 'bg-base border-b border-base-border'}`}>
      <div className="container-px flex items-center justify-between h-[76px] sm:h-[84px]">
        <Link to="/" onClick={closeMenu} aria-label="Techno Max Enterprise home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
          {navLinks.map((link) => {
            const active = isActive(link)
            const className = `nav-link-premium font-heading text-sm font-medium uppercase tracking-wide ${active ? 'is-active' : ''}`
            // Hash links point at Home-page sections; routing them through Link
            // keeps it a client-side navigation instead of a full page reload.
            return (
              <Link key={link.href} to={link.href} onClick={closeMenu} className={className}>{link.label}</Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a href={`tel:${company.phonePrimary.replace(/\s/g, '')}`} className="hidden sm:inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeLight text-white font-heading font-semibold text-sm px-5 py-3 transition-colors duration-200">
            <Phone size={16} strokeWidth={2.25} />{company.phonePrimary}
          </a>
          <button type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)} className="menu-toggle lg:hidden relative z-[10002] text-white p-2 -mr-2">
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu lg:hidden fixed top-0 left-0 w-full h-[100dvh] max-h-[100dvh] z-[10000] bg-base overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] transition-[opacity,transform] duration-300 ease-out ${mobileOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'}`} onClick={(e) => e.target === e.currentTarget && closeMenu()}>
        <div className="container-px pt-[96px] sm:pt-[108px] pb-10 min-h-full">
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => {
              const active = isActive(link)
              const className = `mobile-nav-link nav-link-premium font-heading text-lg uppercase tracking-wide py-5 border-b border-base-border ${active ? 'is-active' : ''}`
              return (
                <Link key={link.href} to={link.href} onClick={closeMenu} className={className}>{link.label}</Link>
              )
            })}
            <a href={`tel:${company.phonePrimary.replace(/\s/g, '')}`} onClick={closeMenu} className="btn-primary mt-6 w-full">
              <Phone size={16} />{company.phonePrimary}
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
