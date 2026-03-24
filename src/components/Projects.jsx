import { Github, ExternalLink, Calendar, Tag } from 'lucide-react'
import { projects } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

function ProjectCard({ project, reverse }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`neon-card overflow-hidden group transition-all duration-700 ${
        inView
          ? 'opacity-100 translate-y-0'
          : `opacity-0 ${reverse ? 'translate-x-12' : '-translate-x-12'}`
      }`}
    >
      {/* Header banner */}
      <div
        className="h-2 w-full"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
      />

      <div className="p-7">
        {/* Top row */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border shrink-0"
              style={{ background: `${project.color}12`, borderColor: `${project.color}25` }}
            >
              {project.icon}
            </div>
            <div>
              <span className="font-mono text-xs" style={{ color: project.color }}>{project.category}</span>
              <h3 className="font-display font-bold text-white text-lg leading-tight group-hover:text-neon transition-colors">
                {project.shortTitle}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-white/30 text-xs font-mono shrink-0">
            <Calendar size={11} />
            {project.date}
          </div>
        </div>

        <p className="text-white/50 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Bullets */}
        <ul className="space-y-2 mb-6">
          {project.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-white/40 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: project.color }} />
              {b}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full font-mono text-xs border"
              style={{ color: project.color, borderColor: `${project.color}30`, background: `${project.color}08` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 pt-4 border-t border-white/5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/40 hover:text-neon text-xs font-mono transition-colors"
          >
            <Github size={14} /> View Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/40 hover:text-neon text-xs font-mono transition-colors"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          label="What I've Built"
          title="Featured"
          highlight="Projects"
          subtitle="Real-world applications I've engineered from concept to deployment."
        />
        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} reverse={i % 2 !== 0} />)}
        </div>
      </div>
    </section>
  )
}
