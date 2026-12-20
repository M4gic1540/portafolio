const skillGroups = [
  {
    category: 'Lenguajes',
    skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'PHP', 'Kotlin'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Backend',
    skills: ['NestJS', 'Node.js', 'Express', 'Django REST Framework', 'Spring Boot', 'WordPress'],
  },
  {
    category: 'Bases de Datos',
    skills: ['PostgreSQL', 'MySQL', 'Oracle', 'Supabase'],
  },
  {
    category: 'Arquitectura',
    skills: ['Microservicios', 'API Gateway', 'BFF', 'API REST', 'JWT'],
  },
  {
    category: 'Testing & Calidad',
    skills: ['Jest', 'pytest', 'JUnit', 'Playwright', 'SonarQube'],
  },
  {
    category: 'DevOps',
    skills: ['Git', 'Docker', 'GitHub Actions', 'Jenkins'],
  },
  {
    category: 'Metodologías',
    skills: ['SCRUM', 'Trabajo Ágil', 'Git Flow'],
  },
]

const certifications = [
  {
    name: 'IBM MQ Developer Essentials',
    issuer: 'IBM',
    year: '2023',
  },
]

const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-10">Habilidades técnicas</h2>

        <dl>
          {skillGroups.map((group) => (
            <div key={group.category} className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 border-t border-line py-4">
              <dt className="text-muted">{group.category}</dt>
              <dd className="text-lg">{group.skills.join(', ')}</dd>
            </div>
          ))}
          {certifications.map((cert) => (
            <div key={cert.name} className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-1 border-t border-line py-4">
              <dt className="text-muted">Certificación</dt>
              <dd className="text-lg">{cert.name}, {cert.issuer} ({cert.year})</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Skills
