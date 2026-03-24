import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import { info } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          label="Who I Am"
          title="About"
          highlight="Me"
          subtitle="A snapshot of my journey, values, and what drives me to build."
        />

        {/* Centered Content */}
        <div
          ref={ref}
          className={`max-w-3xl mx-auto text-center transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Bio */}
          <p className="text-white/70 leading-relaxed mb-4">
            {info.bio}
          </p>

          <p className="text-white/50 text-sm leading-relaxed mb-10">
            {info.bio2}
          </p>

          {/* Contact Info */}
          <div className="flex flex-col items-center gap-3 mb-10">
            <div className="flex items-center gap-3 text-white/50 text-sm">
              <span className="text-neon/70"><Mail size={15} /></span>
              <a href={`mailto:${info.email}`} className="hover:text-neon transition-colors">
                {info.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-white/50 text-sm">
              <span className="text-neon/70"><Phone size={15} /></span>
              <a href={`tel:${info.phone}`} className="hover:text-neon transition-colors">
                {info.phone}
              </a>
            </div>

            <div className="flex items-center gap-3 text-white/50 text-sm">
              <span className="text-neon/70"><MapPin size={15} /></span>
              {info.location}
            </div>
          </div>

          {/* Social Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href={info.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon text-xs py-2.5 px-6"
            >
              <Linkedin size={14} /> LinkedIn
            </a>

            <a
              href={info.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs py-2.5 px-6"
            >
              <Github size={14} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}