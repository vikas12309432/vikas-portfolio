import { useInView } from '../hooks'

export default function SectionHeader({ label, title, highlight, subtitle }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`text-center mb-20 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <p className="label mb-4">{label}</p>
      <h2 className="heading-lg text-white mb-4">
        {title}{' '}
        {highlight && <span className="text-gradient-teal">{highlight}</span>}
      </h2>
      {subtitle && <p className="text-white/40 max-w-lg mx-auto text-sm leading-relaxed">{subtitle}</p>}
      <div className="mt-6 flex justify-center">
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-neon/50 to-transparent" />
      </div>
    </div>
  )
}
