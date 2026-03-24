import { Download, ExternalLink, FileText, Briefcase, GraduationCap, Code2, Award, CheckCircle } from 'lucide-react'
import { info } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

const highlights = [
  { icon: <GraduationCap size={16} />, label: 'Education',     value: 'B.Tech CSE @ LPU',            color: '#00FFD1' },
  { icon: <Code2 size={16} />,         label: 'Tech Stack',     value: 'MERN Stack (React · Node)',   color: '#8B5CF6' },
  { icon: <Briefcase size={16} />,     label: 'Projects',       value: 'TravelXpress & Typing Test',  color: '#F59E0B' },
  { icon: <Award size={16} />,         label: 'Certifications', value: '3+ Verified Certs',           color: '#F43F5E' },
  { icon: <CheckCircle size={16} />,   label: 'DSA',            value: '250+ Problems Solved',        color: '#06B6D4' },
]

function HighlightRow({ item, index }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`flex items-center gap-4 py-3 border-b border-white/5 last:border-0 transition-all duration-500 ${
        inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${item.color}15`, color: item.color }}
      >
        {item.icon}
      </div>

      <div className="flex-1">
        <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider">
          {item.label}
        </p>
        <p className="text-white/70 text-sm font-medium">
          {item.value}
        </p>
      </div>

      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: item.color }} />
    </div>
  )
}

export default function Resume() {
  const [cardRef, cardIn] = useInView()

  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionHeader
          label="My Resume"
          title="Download"
          highlight="CV"
          subtitle="A full summary of my education, skills, projects, and achievements."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">

          {/* Left — Resume Card */}
          <div
            ref={cardRef}
            className={`transition-all duration-700 ${
              cardIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="neon-card p-8 relative overflow-hidden group animate-glow-pulse">

              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-neon/10 to-transparent rounded-bl-3xl" />

              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-neon/10 border border-neon/20 flex items-center justify-center">
                  <FileText size={24} className="text-neon" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">Vikas Kumar</h3>
                  <p className="text-neon/70 font-mono text-xs">{info.title}</p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-8">
                {highlights.map((item, i) => (
                  <HighlightRow key={i} item={item} index={i} />
                ))}
              </div>

              {/* Fake lines */}
              <div className="space-y-2 opacity-20">
                {[80, 60, 90, 50, 70].map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-white/30" style={{ width: `${w}%` }} />
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between">
                <span className="font-mono text-xs text-white/20">resume_vikas_kumar.pdf</span>
                <span className="font-mono text-xs text-neon/40">v2026</span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="label mb-3">Ready to collaborate?</p>

              <h3 className="heading-md text-white mb-4">
                Get a full overview of my{' '}
                <span className="text-gradient-teal">skills & experience</span>
              </h3>

              <p className="text-white/40 text-sm leading-relaxed">
                My resume highlights my MERN stack projects like TravelXpress, strong DSA foundation with 250+ problems solved, and certifications in AI, Cloud, and C++.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={info.resumeUrl} download className="btn-neon justify-center">
                <Download size={18} /> Download PDF
              </a>

              <a
                href={info.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost justify-center"
              >
                <ExternalLink size={18} /> View on LinkedIn
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { label: 'Languages Known',  value: '7+',  color: '#00FFD1' },
                { label: 'Frameworks Used',  value: '4+',  color: '#8B5CF6' },
                { label: 'Tools & Platforms',value: '8+',  color: '#F59E0B' },
                { label: 'Projects Built',   value: '2+',  color: '#F43F5E' },
              ].map((s, i) => (
                <div key={i} className="neon-card px-4 py-3 text-center">
                  <p className="font-display text-2xl font-bold" style={{ color: s.color }}>
                    {s.value}
                  </p>
                  <p className="font-mono text-[10px] text-white/30 mt-0.5">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}