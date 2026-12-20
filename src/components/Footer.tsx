const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]

const footerLink = 'inline-flex items-center min-h-11 text-muted hover:text-accent transition-colors'

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-x-6">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={footerLink}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <a href="mailto:t.gonzalezb24@gmail.com" className={footerLink}>
              t.gonzalezb24@gmail.com
            </a>
          </li>
          <li>
            <a href="tel:+56928510182" className={footerLink}>
              +56 9 2851 0182
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/tomas-gonzalez-borje-907b8a286/" target="_blank" rel="noopener noreferrer" className={footerLink}>
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="text-muted text-sm mt-6">
          © {new Date().getFullYear()} Tomás González Borje. Hecho con React, TypeScript y Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}

export default Footer
