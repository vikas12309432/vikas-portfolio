import { useInView } from '../hooks'
import { skills } from '../data'
import SectionHeader from './SectionHeader'

function SkillGroup({ category, data, delay }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`neon-card p-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border"
          style={{ background: `${data.color}12`, borderColor: `${data.color}25` }}
        >
          {data.icon}
        </div>
        <h3 className="font-display font-bold text-white">{category}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {data.items.map(skill => (
          <span
            key={skill}
            className="px-3 py-1.5 rounded-full font-mono text-xs border transition-all duration-200 cursor-default"
            style={{
              color: data.color,
              borderColor: `${data.color}25`,
              background: `${data.color}08`,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = `${data.color}18`; e.currentTarget.style.borderColor = `${data.color}50` }}
            onMouseLeave={e => { e.currentTarget.style.background = `${data.color}08`; e.currentTarget.style.borderColor = `${data.color}25` }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          label="Technical Arsenal"
          title="My"
          highlight="Skills"
          subtitle="Technologies and tools I use to build full-stack applications."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([cat, data], i) => (
            <SkillGroup key={cat} category={cat} data={data} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
