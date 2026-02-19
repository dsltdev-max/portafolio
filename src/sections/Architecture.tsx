import { motion } from 'framer-motion'
import SectionTitle from '../components/ui/SectionTitle'
import { useStaggerAnimation } from '../hooks/useScrollAnimation'

const layers = [
  {
    name: 'Presentation',
    color: '#8b5cf6',
    modules: ['Flutter App', 'React Dashboard', 'REST Endpoints', 'API Gateway'],
    description: 'Interfaces, puntos de entrada y autenticación',
  },
  {
    name: 'Application',
    color: '#3b82f6',
    modules: ['Use Cases', 'DTOs', 'Validators', 'Transaction Orchestrator'],
    description: 'Lógica de negocio y orquestación de transacciones',
  },
  {
    name: 'Domain',
    color: '#10b981',
    modules: ['Entities', 'Value Objects', 'Domain Events', 'Business Rules'],
    description: 'Núcleo financiero — reglas de negocio sin dependencias externas',
  },
  {
    name: 'Infrastructure',
    color: '#f59e0b',
    modules: ['PostgreSQL', 'Redis Cache', 'JWT/Encryption', 'Message Queue'],
    description: 'Implementaciones, integraciones bancarias y persistencia',
  },
]

const metrics = [
  { label: 'Latency', value: '<50ms', icon: '⚡' },
  { label: 'Uptime', value: '99.9%', icon: '🟢' },
  { label: 'Años Exp.', value: '9+', icon: '🏗️' },
  { label: 'Criticidad', value: 'Alta', icon: '🔒' },
]

const dataFlow = [
  { from: 'Client Request', to: 'API Gateway', protocol: 'HTTPS/TLS' },
  { from: 'API Gateway', to: 'Use Case', protocol: 'JWT + DTO' },
  { from: 'Use Case', to: 'Domain Logic', protocol: 'Business Rules' },
  { from: 'Domain Logic', to: 'Repository', protocol: 'Interface' },
  { from: 'Repository', to: 'Database', protocol: 'Encrypted Adapter' },
]

export default function Architecture() {
  const layersRef = useStaggerAnimation<HTMLDivElement>('.arch-layer', { stagger: 0.15 })
  const flowRef = useStaggerAnimation<HTMLDivElement>('.flow-step', { stagger: 0.12 })

  return (
    <section id="architecture" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-blue/[0.02] rounded-full blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 relative">
        <SectionTitle
          tag="// arquitectura"
          title="Así Diseño Sistemas Financieros"
          subtitle="Seguridad, escalabilidad y cumplimiento normativo en cada capa."
        />

        <div className="grid lg:grid-cols-5 gap-12 mb-20">
          <div ref={layersRef} className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-mono text-matrix-green mb-6">
              {'>'} clean_architecture.layers
            </h3>
            {layers.map((layer) => (
              <motion.div
                key={layer.name}
                whileHover={{ x: 8 }}
                className="arch-layer group relative bg-dark-surface border border-dark-border rounded-lg p-5 hover:border-opacity-60 transition-all duration-300 cursor-default"
                style={{ borderLeftColor: layer.color, borderLeftWidth: 3 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-text-primary text-sm flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: layer.color }}
                      />
                      {layer.name} Layer
                    </h4>
                    <p className="text-xs text-text-muted mt-0.5">{layer.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {layer.modules.map((mod) => (
                    <span
                      key={mod}
                      className="px-2 py-0.5 text-[10px] font-mono rounded border transition-colors duration-200"
                      style={{
                        color: layer.color,
                        borderColor: `${layer.color}30`,
                        backgroundColor: `${layer.color}08`,
                      }}
                    >
                      {mod}
                    </span>
                  ))}
                </div>

                <div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${layer.color}05, transparent 60%)`,
                  }}
                />
              </motion.div>
            ))}

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-text-muted">
              <span className="text-matrix-green">↑</span>
              Dependency Rule: las capas internas no conocen las externas
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-sm font-mono text-matrix-green mb-4">
                {'>'} transaction_flow.trace
              </h3>
              <div ref={flowRef} className="space-y-0">
                {dataFlow.map((step, i) => (
                  <div key={i} className="flow-step">
                    <div className="flex items-center gap-3 py-3">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-xs font-mono text-electric-blue">
                          {i + 1}
                        </div>
                        {i < dataFlow.length - 1 && (
                          <div className="w-px h-4 bg-dark-border mt-1" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-text-primary font-medium truncate">
                            {step.from}
                          </span>
                          <span className="text-electric-blue">→</span>
                          <span className="text-text-primary font-medium truncate">
                            {step.to}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-text-muted">
                          via {step.protocol}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-dark-surface border border-dark-border rounded-lg p-5">
              <h3 className="text-sm font-mono text-matrix-green mb-4">
                {'>'} system.metrics
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {metrics.map((m) => (
                  <motion.div
                    key={m.label}
                    whileHover={{ scale: 1.03 }}
                    className="bg-dark-card border border-dark-border rounded-lg p-3 text-center"
                  >
                    <span className="text-lg block mb-1">{m.icon}</span>
                    <span className="text-lg font-bold text-text-primary font-mono block">
                      {m.value}
                    </span>
                    <span className="text-[10px] text-text-muted uppercase tracking-wider">
                      {m.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-dark-surface border border-dark-border rounded-xl p-6 md:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center text-electric-blue shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h4 className="text-text-primary font-semibold mb-2">
                ¿Por qué Clean Architecture en Fintech?
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                En sistemas financieros, un error en producción no es solo un bug — es una
                pérdida monetaria real. Por eso separo las{' '}
                <span className="text-electric-blue">reglas de negocio</span> de los
                frameworks y las integraciones bancarias. El core del sistema es{' '}
                <span className="text-matrix-green">testeable, auditable y portable</span>.
                Cada capa tiene responsabilidades claras, cada transacción es trazable, y cada
                cambio se puede hacer sin miedo a romper el flujo financiero.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
