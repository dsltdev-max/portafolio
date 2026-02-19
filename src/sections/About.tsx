import { motion } from 'framer-motion'
import SectionTitle from '../components/ui/SectionTitle'
import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'
import { skills, experience, education, personalInfo } from '../data/portfolio'

const categoryColors: Record<string, string> = {
  backend: '#3b82f6',
  frontend: '#8b5cf6',
  database: '#10b981',
  cloud: '#f59e0b',
  architecture: '#ef4444',
  tools: '#06b6d4',
}

const categoryLabels: Record<string, string> = {
  backend: 'Backend',
  frontend: 'Frontend & Mobile',
  database: 'Bases de Datos',
  cloud: 'Cloud & DevOps',
  architecture: 'Arquitectura',
  tools: 'Herramientas',
}

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const ref = useScrollAnimation<HTMLDivElement>({
    from: { width: '0%' },
    to: { width: `${level}%`, duration: 1.2, ease: 'power3.out' },
  })

  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-text-primary font-medium">{name}</span>
        <span className="text-xs text-text-muted font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
        <div
          ref={ref}
          className="h-full rounded-full transition-all duration-300"
          style={{ backgroundColor: color, width: '0%' }}
        />
      </div>
    </div>
  )
}

export default function About() {
  const highlightsRef = useStaggerAnimation<HTMLDivElement>('.highlight-item', { stagger: 0.08 })
  const bioRef = useScrollAnimation<HTMLDivElement>()

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill)
      return acc
    },
    {} as Record<string, typeof skills>
  )

  const exp = experience[0]

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          tag="// sobre mí"
          title="Senior Software Engineer"
          subtitle={`+${personalInfo.yearsOfExperience} años diseñando sistemas financieros de alta disponibilidad.`}
        />

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div ref={bioRef} className="space-y-4 mb-12">
              <p className="text-text-secondary leading-relaxed">
                Ingeniero de Software con más de{' '}
                <span className="text-electric-blue font-medium">{personalInfo.yearsOfExperience} años de experiencia</span>{' '}
                en el desarrollo de soluciones tecnológicas para el{' '}
                <span className="text-matrix-green font-medium">sector financiero</span>.
                Especializado en el diseño, implementación e integración de sistemas
                transaccionales de alta disponibilidad, APIs financieras y procesamiento
                seguro de datos sensibles.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Experiencia en arquitectura de microservicios, desarrollo backend y despliegue
                en entornos cloud, garantizando{' '}
                <span className="text-electric-blue font-medium">seguridad, escalabilidad y
                cumplimiento normativo</span>. Enfocado en la optimización de procesos,
                calidad del software y generación de valor estratégico para el negocio.
              </p>
            </div>

            <div className="mb-10">
              <h3 className="text-sm font-mono text-matrix-green mb-4">
                {'>'} experiencia
              </h3>
              <div className="bg-dark-surface border border-dark-border rounded-lg p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-text-primary font-semibold">{exp.role}</h4>
                    <span className="text-electric-blue text-sm font-medium">{exp.company}</span>
                  </div>
                  <span className="text-xs font-mono text-text-muted bg-dark-card px-2 py-1 rounded">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  {exp.description}
                </p>
                <div ref={highlightsRef} className="space-y-2">
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="highlight-item flex items-start gap-2">
                      <span className="text-matrix-green mt-1 text-xs">▸</span>
                      <span className="text-sm text-text-secondary">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono text-matrix-green mb-4">
                {'>'} formación
              </h3>
              <div className="flex items-center gap-4 p-4 bg-dark-surface border border-dark-border rounded-lg">
                <div className="w-10 h-10 rounded-lg bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-text-primary font-semibold text-sm">{education.degree}</h4>
                  <p className="text-xs text-text-secondary">{education.institution}</p>
                  <span className="text-xs font-mono text-text-muted">{education.period}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-sm font-mono text-matrix-green">
              {'>'} stack técnico
            </h3>
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: categoryColors[category] }}
                  />
                  <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                    {categoryLabels[category]}
                  </span>
                </div>
                <div className="space-y-3">
                  {categorySkills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={categoryColors[category]}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
