import { ExternalLink, BadgeCheck, Calendar } from 'lucide-react'
import { certifications } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

function CertCard({ cert, index }) {
  const [ref, inView] = useInView()
  return (
    <a
      ref={ref}
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`neon-card p-6 flex flex-col gap-4 group cursor-pointer relative overflow-hidden transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Shine overlay */}
      <div className="absolute inset-0 bg-card-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Top row */}
      <div className="flex items-start justify-between">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border shrink-0"
          style={{ background: `${cert.color}12`, borderColor: `${cert.color}25` }}
        >
          {cert.icon}
        </div>
        <span
          className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold border"
          style={{ color: cert.color, borderColor: `${cert.color}30`, background: `${cert.color}10` }}
        >
          {cert.badge}
        </span>
      </div>

      {/* Text */}
      <div className="flex-1">
        <h3 className="font-display font-bold text-white text-sm leading-snug group-hover:text-neon transition-colors mb-1">
          {cert.title}
        </h3>
        <p className="text-white/40 text-xs">{cert.issuer}</p>
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="flex items-center gap-1.5 text-xs font-mono text-white/30">
          <Calendar size={11} style={{ color: cert.color }} />
          {cert.date}
        </span>
        <div className="flex items-center gap-1.5 text-xs font-mono text-white/20 group-hover:text-neon transition-colors">
          <BadgeCheck size={12} />
          <ExternalLink size={11} />
        </div>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-70 transition-opacity duration-300 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}
      />
    </a>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeader
          label="Credentials"
          title="My"
          highlight="Certifications"
          subtitle="Professional certifications and completed courses that validate my technical expertise."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
