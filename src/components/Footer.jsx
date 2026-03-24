import { Github, Linkedin, Mail, Code2, Heart, ArrowUp } from 'lucide-react'
import { info } from '../data'

const navLinks = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Education', '#education'], ['Certifications', '#certifications'],
  ['Achievements', '#achievements'], ['Resume', '#resume'], ['Connect', '#connect'],
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/5 bg-[#050a10]/80">
      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-neon/10 border border-neon/20 flex items-center justify-center group-hover:bg-neon/20 transition-colors">
              <Code2 size={18} className="text-neon" />
            </div>
            <div>
              <p className="font-display font-bold text-white group-hover:text-neon transition-colors">{info.name}</p>
              <p className="font-mono text-[10px] text-white/30">{info.title}</p>
            </div>
          </a>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-7 gap-y-3">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-white/30 hover:text-neon text-xs font-body transition-colors">
                {label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
            {[
              { href: info.github,   icon: <Github size={15} />,   label: 'GitHub' },
              { href: info.linkedin, icon: <Linkedin size={15} />, label: 'LinkedIn' },
              { href: `mailto:${info.email}`, icon: <Mail size={15} />, label: 'Email' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                title={s.label}
                className="w-9 h-9 rounded-lg border border-white/8 flex items-center justify-center text-white/30 hover:text-neon hover:border-neon/30 transition-all duration-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-neon/20 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/20 text-xs font-mono">
          <p>© {year} {info.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={11} className="text-rose fill-rose" /> using React · Vite · Tailwind CSS
          </p>
          <a
            href="#home"
            className="w-8 h-8 rounded-lg border border-white/8 flex items-center justify-center hover:text-neon hover:border-neon/30 transition-all"
            title="Back to top"
          >
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
