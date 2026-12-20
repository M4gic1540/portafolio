const contactLinks = [
  {
    label: 'Email',
    value: 't.gonzalezb24@gmail.com',
    href: 'mailto:t.gonzalezb24@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'tomas-gonzalez-borje-907b8a286',
    href: 'https://www.linkedin.com/in/tomas-gonzalez-borje-907b8a286/',
  },
  {
    label: 'Teléfono',
    value: '+56 9 2851 0182',
    href: 'tel:+56928510182',
  },
  {
    label: 'GitHub',
    value: 'M4gic1540',
    href: 'https://github.com/M4gic1540',
  },
]

const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-3">Contacto</h2>
        <p className="text-muted mb-10">Escríbeme si tienes una propuesta o una pregunta. Estoy en Santiago, Chile.</p>

        <ul>
          {contactLinks.map((link) => (
            <li key={link.label} className="border-t border-line">
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 py-4 hover:text-accent transition-colors"
              >
                <span className="text-muted">{link.label}</span>{' '}
                <span className="text-lg md:text-xl font-semibold wrap-anywhere">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
