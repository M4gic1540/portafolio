import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  const links = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Experiencia', href: '#experience' },
    { label: 'Habilidades', href: '#skills' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Contacto', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 py-3 border-b ${
      scrolled || menuOpen ? 'bg-bg border-line' : 'border-transparent'
    }`}>
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" aria-label="TG, ir al inicio" className="inline-flex items-center min-h-11 min-w-11 text-xl font-bold">
          TG
        </a>

        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex items-center min-h-11 text-muted hover:text-ink transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden min-h-11 px-2 -mr-2 font-semibold cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
        >
          {menuOpen ? 'Cerrar' : 'Menú'}
        </button>
      </div>

      <ul id="menu-movil" hidden={!menuOpen} className="md:hidden px-6 pt-2 pb-4">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center min-h-12 text-lg hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
