import { Github, Linkedin, Mail, ArrowDown, Sparkles, Download } from 'lucide-react'
import { useTypewriter } from '../hooks'
import { info, stats } from '../data'

function FloatingOrb({ className }) {
  return <div className={`absolute rounded-full blur-3xl opacity-20 animate-pulse-slow pointer-events-none ${className}`} />
}

function GridLines() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 opacity-[0.025]" style={{
        backgroundImage: 'linear-gradient(rgba(0,255,209,1) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,209,1) 1px,transparent 1px)',
        backgroundSize: '80px 80px'
      }} />
    </div>
  )
}

function StatCard({ stat, delay }) {
  return (
    <div
      className="glass-card px-5 py-4 text-center opacity-0 animate-fade-up animation-fill-both"
      style={{ animationDelay: `${delay}s` }}
    >
      <p className="font-display text-2xl font-bold text-neon">{stat.value}</p>
      <p className="font-body text-white/40 text-xs mt-1">{stat.label}</p>
    </div>
  )
}

export default function Hero() {
  const role = useTypewriter(info.roles)

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 pt-20 pb-12 overflow-hidden">
      <GridLines />
      <FloatingOrb className="w-[600px] h-[600px] bg-neon top-0 left-1/2 -translate-x-1/2 -translate-y-1/3" />
      <FloatingOrb className="w-96 h-96 bg-violet bottom-0 right-0 translate-x-1/3 translate-y-1/3 animation-delay-700" />
      <FloatingOrb className="w-64 h-64 bg-rose top-1/2 -left-32 animation-delay-400" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">

        {/* Badge */}
        <div className="opacity-0 animate-fade-up animation-fill-both flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon/20 bg-neon/5">
            <Sparkles size={14} className="text-neon" />
            <span className="font-mono text-xs text-neon/80">Open to Opportunities</span>
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
          </div>
        </div>

        {/* Name */}
        <div className="opacity-0 animate-fade-up animation-fill-both animation-delay-200 mb-4">
          <h1 className="heading-xl">
            <span className="text-white/30 block text-2xl font-body font-light tracking-[0.3em] uppercase mb-2">Hello, I'm</span>
            <span className="shimmer-text">{info.name}</span>
          </h1>
        </div>

        {/* Typewriter */}
        <div className="opacity-0 animate-fade-up animation-fill-both animation-delay-300 mb-6 h-12 flex items-center justify-center">
          <p className="font-display text-xl sm:text-2xl text-white/60">
            I'm a{' '}
            <span className="text-neon font-semibold">
              {role}<span className="animate-blink text-neon">|</span>
            </span>
          </p>
        </div>

        {/* Tagline */}
        <p className="opacity-0 animate-fade-up animation-fill-both animation-delay-400 text-white/40 max-w-xl mx-auto leading-relaxed mb-10 text-sm sm:text-base">
          {info.tagline}
        </p>

        {/* CTAs */}
        <div className="opacity-0 animate-fade-up animation-fill-both animation-delay-500 flex flex-wrap gap-4 justify-center mb-16">
          <a href="#projects" className="btn-neon">
            <Sparkles size={16} /> View My Work
          </a>
          <a href={info.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} /> GitHub
          </a>
          <a href="#resume" className="btn-ghost">
            <Download size={16} /> Resume
          </a>
        </div>

        {/* Socials */}
        <div className="opacity-0 animate-fade-up animation-fill-both animation-delay-700 flex gap-4 justify-center mb-20">
          {[
            { href: info.github, icon: <Github size={18} />, label: 'GitHub' },
            { href: info.linkedin, icon: <Linkedin size={18} />, label: 'LinkedIn' },
            { href: `mailto:${info.email}`, icon: <Mail size={18} />, label: 'Email' },
          ].map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              title={s.label}
              className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-neon hover:border-neon/40 hover:shadow-neon transition-all duration-300"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {stats.map((s, i) => <StatCard key={i} stat={s} delay={0.8 + i * 0.1} />)}
        </div>
      </div>

      {/* Scroll arrow */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 hover:text-neon transition-colors">
        <span className="font-mono text-[10px] tracking-widest">SCROLL</span>
        <ArrowDown size={16} className="animate-bounce-slow" />
      </a>
    </section>
  )
}
