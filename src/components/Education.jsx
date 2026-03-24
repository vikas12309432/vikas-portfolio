import { GraduationCap, MapPin, Calendar, Star } from 'lucide-react'
import { education } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

function EduCard({ edu, index }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`relative flex gap-6 transition-all duration-700 ${
        inView ? 'opacity-100 translate-x-0' : index % 2 === 0 ? 'opacity-0 -translate-x-12' : 'opacity-0 translate-x-12'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline */}
      <div className="flex flex-col items-center pt-1">
        <div
          className="w-12 h-12 rounded-2xl border flex items-center justify-center text-xl z-10 shrink-0"
          style={{ background: `${edu.color}12`, borderColor: `${edu.color}30` }}
        >
          {edu.icon}
        </div>
        {index < education.length - 1 && (
          <div className="w-px flex-1 mt-3" style={{ background: `linear-gradient(to bottom, ${edu.color}40, transparent)` }} />
        )}
      </div>

      {/* Card */}
      <div className="neon-card p-6 flex-1 mb-8 group hover:border-neon/20 transition-all duration-300">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <span className="font-mono text-xs mb-1 block" style={{ color: edu.color }}>{edu.type}</span>
            <h3 className="font-display font-bold text-white text-lg leading-snug group-hover:text-neon transition-colors">
              {edu.degree}
            </h3>
            <p className="font-semibold text-sm mt-1" style={{ color: edu.color }}>{edu.institution}</p>
          </div>
          <div
            className="px-3 py-1.5 rounded-full font-mono text-xs font-bold border shrink-0"
            style={{ color: edu.color, borderColor: `${edu.color}30`, background: `${edu.color}10` }}
          >
            {edu.grade}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-4 text-xs font-mono text-white/30">
          <span className="flex items-center gap-1.5"><Calendar size={11} style={{ color: edu.color }} />{edu.period}</span>
          <span className="flex items-center gap-1.5"><MapPin size={11} style={{ color: edu.color }} />{edu.location}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {edu.highlights.map(h => (
            <span
              key={h}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-mono"
              style={{ color: `${edu.color}99`, borderColor: `${edu.color}20`, background: `${edu.color}06` }}
            >
              <Star size={9} /> {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          label="Academic Background"
          title="My"
          highlight="Education"
          subtitle="The academic foundations that shaped my technical thinking and problem-solving approach."
        />
        <div className="max-w-3xl mx-auto">
          {education.map((edu, i) => <EduCard key={edu.id} edu={edu} index={i} />)}
        </div>
      </div>
    </section>
  )
}
