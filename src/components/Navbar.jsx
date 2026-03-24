import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

const links = [
  { label: 'Home',           href: '#home' },
  { label: 'About',          href: '#about' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Education',      href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements',   href: '#achievements' },
  { label: 'Resume',         href: '#resume' },
  { label: 'Connect',        href: '#connect' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [open, setOpen]           = useState(false)
  const [active, setActive]       = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30)
      const sections = links.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 140) { setActive(sections[i]); break }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? 'py-3 bg-[#030712]/90 backdrop-blur-2xl border-b border-white/5' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-neon/10 border border-neon/30 flex items-center justify-center group-hover:bg-neon/20 transition-colors">
            <Code2 size={16} className="text-neon" />
          </div>
          <span className="font-display font-bold text-white group-hover:text-neon transition-colors">
            Vikas<span className="text-neon">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.slice(1).map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${active === link.href.slice(1) ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <a href="#connect" className="btn-neon text-xs py-2.5 px-5">
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/60 hover:text-neon hover:border-neon/30 transition-all"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden transition-all duration-400 overflow-hidden ${open ? 'max-h-[600px]' : 'max-h-0'}`}>
        <nav className="px-6 py-6 flex flex-col gap-4 bg-[#0a0f1a]/95 backdrop-blur-xl border-t border-white/5">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`nav-link text-base ${active === link.href.slice(1) ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
          <a href="#connect" onClick={() => setOpen(false)} className="btn-neon self-start mt-2">
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  )
}
