const experiences = [
  {
    company: 'Centro de Modelamiento Matemático (CMM), Universidad de Chile',
    role: 'Área de Sistemas',
    period: 'Actualidad',
    location: 'Santiago, Chile',
    current: true,
    items: [
      'Desarrollo de una mesa de ayuda con microservicios en NestJS y cliente web en Next.js, con SLA, asignación automática y creación de tickets por correo.',
      'Creación del sitio del área de Sistemas, con encuesta de atención y panel de indicadores en Django.',
      'Desarrollo de un plugin de WordPress para recibir y administrar postulaciones laborales.',
      'Desarrollo de una propuesta de rediseño bilingüe del sitio del centro con Next.js y Payload CMS.',
      'Automatización de pruebas y despliegues con GitHub Actions y Docker.',
    ],
  },
  {
    company: 'Independiente',
    role: 'Desarrollador Full Stack',
    period: 'Mayo 2024 – Actualidad',
    location: 'Santiago, Chile',
    current: true,
    items: [
      'Desarrollo de aplicaciones web con React, Next.js y TypeScript.',
      'Construcción de APIs y microservicios con NestJS, Django REST Framework y Spring Boot.',
      'Desarrollo de plugins de WordPress en PHP, incluida la integración de pagos con Webpay Plus.',
      'Pruebas automatizadas, contenedores Docker e integración continua con GitHub Actions y Jenkins.',
    ],
  },
  {
    company: 'Allware',
    role: 'Analista de Sistemas',
    period: 'Febrero 2023 – Febrero 2024',
    location: 'Santiago, Chile',
    current: false,
    items: [
      'Mantenimiento y desarrollo de sistemas internos.',
      'Análisis funcional de requerimientos empresariales.',
      'Implementación de soluciones web y automatización de procesos.',
      'Trabajo colaborativo bajo metodología SCRUM.',
    ],
  },
  {
    company: 'Entel',
    role: 'Analista QA',
    period: 'Febrero 2021 – Marzo 2023',
    location: 'Santiago, Chile',
    current: false,
    items: [
      'Ejecución y documentación de pruebas funcionales.',
      'Reporte, seguimiento y documentación de errores.',
      'Apoyo al equipo de desarrollo en mejora de calidad.',
      'Participación en sprints y reuniones SCRUM.',
    ],
  },
]

const education = {
  institution: 'Duoc UC',
  degree: 'Ingeniería en Informática',
  period: '2022 – Actualidad',
  location: 'Santiago, Chile',
}

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-10">Experiencia profesional</h2>

        <ol>
          {experiences.map((exp) => (
            <li key={exp.company} className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-3 border-t border-line py-8">
              <div className="text-sm">
                <p className={exp.current ? 'text-accent font-semibold' : 'text-muted'}>{exp.period}</p>
                <p className="text-muted mt-1">{exp.location}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{exp.role}</h3>
                <p className="text-muted mt-1 mb-4">{exp.company}</p>
                <ul className="list-disc pl-5 leading-relaxed space-y-1.5 max-w-2xl marker:text-muted">
                  {exp.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="text-3xl font-bold tracking-tight mt-12 mb-10">Educación</h2>
        <div className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-3 border-t border-line pt-8">
          <div className="text-sm">
            <p className="text-accent font-semibold">{education.period}</p>
            <p className="text-muted mt-1">{education.location}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">{education.degree}</h3>
            <p className="text-muted mt-1">{education.institution}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
