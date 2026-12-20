import profileImg from '../assets/profile-redimencionado.jpg'

const Hero = () => {
  return (
    <section id="hero" className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 md:items-center">
        <div className="w-36 h-36 md:w-64 md:h-64 shrink-0 rounded-full overflow-hidden md:order-2">
          <img
            src={profileImg}
            alt="Tomás González Borje"
            width={256}
            height={256}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:order-1">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-3">
            Tomás González Borje
          </h1>
          <p className="text-xl mb-6">
            Desarrollador Full Stack y Analista de Sistemas
          </p>
          <p className="text-muted leading-relaxed max-w-xl mb-8">
            Trabajo en el área de Sistemas del Centro de Modelamiento Matemático de la Universidad
            de Chile. Desarrollo aplicaciones web y APIs con React, Next.js, NestJS, Django y Spring Boot.
            Vengo del análisis de sistemas y del aseguramiento de calidad, por eso trabajo con
            pruebas automatizadas, Docker e integración continua.
          </p>

          <div className="flex flex-wrap gap-4 mb-6">
            <a
              href="#contact"
              className="inline-flex items-center min-h-11 px-5 rounded-md bg-accent text-bg font-semibold hover:bg-ink active:bg-muted transition-colors"
            >
              Contactarme
            </a>
            <a
              href="#projects"
              className="inline-flex items-center min-h-11 px-5 rounded-md border border-muted font-semibold hover:border-accent hover:text-accent active:text-muted transition-colors"
            >
              Ver proyectos
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6">
            <li>
              <a href="mailto:t.gonzalezb24@gmail.com" className="inline-flex items-center min-h-11 text-muted underline underline-offset-4 hover:text-accent transition-colors">
                t.gonzalezb24@gmail.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/tomas-gonzalez-borje-907b8a286/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 text-muted underline underline-offset-4 hover:text-accent transition-colors">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="tel:+56928510182" className="inline-flex items-center min-h-11 text-muted underline underline-offset-4 hover:text-accent transition-colors">
                +56 9 2851 0182
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
