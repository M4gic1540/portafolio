interface Project {
  title: string
  description: string
  tags: string[]
  status: string
  repo?: string
  repob?: string
}

const projects: Project[] = [
  {
    title: 'Mesa de Ayuda CMM',
    description:
      'Sistema de tickets de soporte con API Gateway, BFF y microservicios. Clasifica y asigna solicitudes, controla SLA y convierte correos en tickets.',
    tags: ['NestJS', 'Next.js', 'PostgreSQL', 'Docker', 'Playwright'],
    status: 'Empresa',
  },
  {
    title: 'Sitio Sistemas CMM',
    description:
      'Sitio del área de Sistemas con servicios, procedimientos y buscador. Incluye una encuesta de atención y un panel con indicadores de satisfacción.',
    tags: ['Next.js', 'Tailwind', 'Django', 'Docker', 'GitHub Actions'],
    status: 'Empresa',
  },
  {
    title: 'Sistema de Gestión Interna',
    description:
      'Desarrollo y mantenimiento de sistema interno para gestión de procesos empresariales. Implementación de módulos de automatización y reportería.',
    tags: ['Python', 'Django', 'MySQL', 'JavaScript'],
    status: 'Empresa',
  },
  {
    title: 'Automatización de Pruebas QA',
    description:
      'Suite de pruebas funcionales automatizadas para plataforma de telecomunicaciones.',
    tags: ['QA', 'SCRUM', 'Documentación'],
    status: 'Empresa',
  },
  {
    title: 'Portfolio Personal',
    description:
      'Este mismo portfolio, construido con React, TypeScript y Vite. Diseño adaptable a móvil y escritorio con Tailwind CSS.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    status: 'Personal',
    repo: 'https://github.com/M4gic1540/portafolio',
  },
  {
    title: 'E-commerce',
    description:
      'Tienda online con catálogo, carrito, órdenes y panel de administración. El backend separa cada dominio en microservicios detrás de un API Gateway.',
    tags: ['React', 'NestJS', 'Supabase', 'PostgreSQL', 'Docker'],
    status: 'Personal',
    repo: 'https://github.com/M4gic1540/E-commerce-Frontend',
    repob: 'https://github.com/M4gic1540/E-commerce-Backend',
  },
  {
    title: 'Grupo Cordillera',
    description:
      'Plataforma de KPIs con microservicios de autenticación, ingesta de datos y cálculo de indicadores. Incluye pruebas unitarias, de integración y E2E ejecutadas en Jenkins.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'Jenkins'],
    status: 'Personal',
    repo: 'https://github.com/M4gic1540/Frontend-GrupoCordillera',
    repob: 'https://github.com/M4gic1540/GrupoCordillera',
  },
  {
    title: 'Botón de Pago Webpay',
    description:
      'Plugin de WordPress que agrega pagos con Webpay Plus (Transbank) mediante un shortcode, con precios en CLP o USD. Las pruebas y la cobertura se revisan en cada push.',
    tags: ['PHP', 'WordPress', 'Transbank', 'GitHub Actions'],
    status: 'Personal',
    repo: 'https://github.com/M4gic1540/boton-pago-webpay',
  },
  {
    title: 'Ticketera TI',
    description:
      'API para gestionar tickets de soporte e inventario, con roles de administrador, técnico y usuario, autenticación JWT y arquitectura en capas.',
    tags: ['Python', 'Django REST Framework', 'pytest', 'Docker', 'SonarQube'],
    status: 'Personal',
    repo: 'https://github.com/M4gic1540/TaskManagerBackend',
  },
]

const repoLink = 'inline-flex items-center min-h-11 text-accent font-semibold underline underline-offset-4 hover:text-ink transition-colors'

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-10">Proyectos</h2>

        <ul className="grid md:grid-cols-2 gap-x-12">
          {projects.map((project) => (
            <li key={project.title} className="border-t border-line py-8">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-sm text-muted mt-1 mb-3">{project.status}</p>
              <p className="leading-relaxed mb-3">{project.description}</p>
              <p className="text-sm text-muted">{project.tags.join(', ')}</p>

              {(project.repo || project.repob) && (
                <div className="flex flex-wrap gap-x-6 mt-2">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={project.repob ? `Código del frontend de ${project.title}` : `Ver código de ${project.title}`}
                      className={repoLink}
                    >
                      {project.repob ? 'Código del frontend' : 'Ver código'}
                    </a>
                  )}
                  {project.repob && (
                    <a
                      href={project.repob}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Código del backend de ${project.title}`}
                      className={repoLink}
                    >
                      Código del backend
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>

        <p className="border-t border-line pt-6 text-muted">
          ¿Tienes un proyecto en mente?{' '}
          <a href="#contact" className={repoLink}>
            Hablemos
          </a>
        </p>
      </div>
    </section>
  )
}

export default Projects
