import { useScrollAnimation } from '../../hooks/useScrollAnimation'

interface SectionTitleProps {
  tag: string
  title: string
  subtitle?: string
}

export default function SectionTitle({ tag, title, subtitle }: SectionTitleProps) {
  const ref = useScrollAnimation<HTMLDivElement>()

  return (
    <div ref={ref} className="mb-16 text-center">
      <span className="inline-block px-3 py-1 text-xs font-mono font-medium text-matrix-green bg-matrix-green/10 border border-matrix-green/20 rounded-full mb-4">
        {tag}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  )
}
