export const personalInfo = {
  name: 'David López',
  fullName: 'David Stiven Lopez Tamayo',
  role: 'Senior Software Engineer | Financial Systems Specialist',
  tagline: 'No solo escribo código. Diseño sistemas financieros que escalan.',
  email: 'davidslt21@gmail.com',
  phone: '+57 310 359 3195',
  linkedin: 'https://www.linkedin.com/in/david-lopez-b27163234/',
  github: 'https://github.com/dsltdev-max',
  location: 'Medellín, Colombia',
  resumeUrl: '/cv-david-lopez.pdf',
  yearsOfExperience: 9,
}

export interface Skill {
  name: string
  category: 'backend' | 'frontend' | 'database' | 'cloud' | 'architecture' | 'tools'
  level: number
}

export const skills: Skill[] = [
  { name: 'Node.js', category: 'backend', level: 95 },
  { name: 'APIs REST / Financieras', category: 'backend', level: 95 },
  { name: 'TypeScript', category: 'backend', level: 90 },
  { name: 'Seguridad & Datos Sensibles', category: 'backend', level: 92 },
  { name: 'Microservicios', category: 'architecture', level: 93 },
  { name: 'Sistemas Transaccionales', category: 'architecture', level: 92 },
  { name: 'Clean Architecture', category: 'architecture', level: 90 },
  { name: 'Alta Disponibilidad', category: 'architecture', level: 90 },
  { name: 'SQL (PostgreSQL)', category: 'database', level: 90 },
  { name: 'NoSQL (MongoDB)', category: 'database', level: 85 },
  { name: 'Docker', category: 'cloud', level: 85 },
  { name: 'Cloud Deployment', category: 'cloud', level: 83 },
  { name: 'CI/CD Pipelines', category: 'cloud', level: 85 },
  { name: 'Flutter', category: 'frontend', level: 80 },
  { name: 'React', category: 'frontend', level: 78 },
  { name: 'Git / GitHub', category: 'tools', level: 92 },
  { name: 'Copilot / ChatGPT / Claude', category: 'tools', level: 88 },
]

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  category: 'fintech' | 'system' | 'api' | 'app'
  image?: string
  link?: string
  github?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'transactional-platform',
    title: 'Plataforma Transaccional Financiera',
    description:
      'Sistema de alta disponibilidad para procesamiento de transacciones financieras en tiempo real. Integración con múltiples entidades bancarias, manejo de datos sensibles y cumplimiento normativo.',
    tech: ['Node.js', 'Microservicios', 'PostgreSQL', 'Redis', 'Docker'],
    category: 'fintech',
    featured: true,
  },
  {
    id: 'payment-api',
    title: 'APIs de Procesamiento de Pagos',
    description:
      'Diseño e implementación de APIs seguras para procesamiento de pagos y validaciones financieras. Autenticación robusta, cifrado de datos sensibles y auditoría completa.',
    tech: ['TypeScript', 'REST API', 'JWT', 'Encryption', 'Clean Architecture'],
    category: 'api',
    featured: true,
  },
  {
    id: 'microservices-migration',
    title: 'Migración a Microservicios',
    description:
      'Liderazgo técnico en la migración de arquitectura monolítica a microservicios, mejorando escalabilidad, tiempos de respuesta y resiliencia del sistema.',
    tech: ['Docker', 'Kubernetes', 'Node.js', 'Message Queue', 'API Gateway'],
    category: 'system',
    featured: true,
  },
  {
    id: 'query-optimization',
    title: 'Optimización de Procesos Críticos',
    description:
      'Optimización de consultas y procesos críticos en bases de datos de alto volumen, reduciendo tiempos de respuesta y mejorando el rendimiento general del sistema.',
    tech: ['PostgreSQL', 'Redis', 'Profiling', 'Indexing', 'Caching'],
    category: 'system',
    featured: false,
  },
  {
    id: 'barbershop-app',
    title: 'Barbershop App',
    description:
      'Aplicación móvil completa para gestión de barberías. Reservas en tiempo real, gestión de clientes y analíticas de negocio.',
    tech: ['Flutter', 'Node.js', 'PostgreSQL', 'REST API'],
    category: 'app',
    featured: false,
  },
]

export const experience = [
  {
    period: '2016 — 2025',
    role: 'Ingeniero de Software Senior',
    company: 'IUVITY',
    description:
      'Desarrollo e integración de sistemas transaccionales para el sector financiero. Diseño de APIs seguras, arquitectura de microservicios y liderazgo técnico en proyectos estratégicos.',
    highlights: [
      'Sistemas transaccionales de alta disponibilidad',
      'APIs de procesamiento de pagos',
      'Migración a microservicios',
      'Optimización de consultas críticas',
      'Gestión de incidencias en entornos de alta criticidad',
    ],
  },
]

export const education = {
  degree: 'Ingeniería en Software',
  institution: 'Institución Universitaria Pascual Bravo',
  period: '2011 — 2017',
}

export const navItems = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Arquitectura', href: '#architecture' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]
