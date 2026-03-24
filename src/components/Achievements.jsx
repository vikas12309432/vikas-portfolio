import { Trophy, Star, Code2, ExternalLink } from 'lucide-react'
import { achievements, info } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

function AchievementCard({ item, index }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className={`neon-card p-8 group relative overflow-hidden transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Background glow */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{ background: item.color }}
      />

      <div className="relative z-10">
        {/* Icon + stat row */}
        <div className="flex items-start justify-between mb-6">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border"
            style={{ background: `${item.color}12`, borderColor: `${item.color}25` }}
          >
            {item.icon}
          </div>
          <div className="text-right">
            <p
              className="font-display text-5xl font-extrabold leading-none"
              style={{ color: item.color, textShadow: `0 0 30px ${item.color}60` }}
            >
              {item.stat}
            </p>
            <p className="font-mono text-xs text-white/30 mt-1">{item.statLabel}</p>
          </div>
        </div>

        <h3 className="font-display font-bold text-white text-xl mb-3 group-hover:text-neon transition-colors">
          {item.title}
        </h3>
        <p className="text-white/40 text-sm leading-relaxed mb-5">{item.description}</p>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <span
            className="px-3 py-1 rounded-full font-mono text-xs border"
            style={{ color: item.color, borderColor: `${item.color}25`, background: `${item.color}08` }}
          >
            {item.platform}
          </span>
          <span className="font-mono text-xs text-white/20">{item.date}</span>
        </div>
      </div>
    </div>
  )
}

function PlatformLink({ href, icon, label, color, stat, statLabel }) {
  const [ref, inView] = useInView()
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`neon-card p-5 flex items-center gap-4 group hover:border-neon/20 transition-all duration-500 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border shrink-0"
        style={{ background: `${color}12`, borderColor: `${color}25` }}>
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-mono text-xs text-white/30">{label}</p>
        <p className="font-display font-bold text-white text-sm group-hover:text-neon transition-colors">{stat}</p>
      </div>
      <ExternalLink size={14} className="text-white/20 group-hover:text-neon transition-colors" />
    </a>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHeader
          label="Recognition"
          title="My"
          highlight="Achievements"
          subtitle="Milestones I've hit in competitive programming and continuous learning."
        />

        {/* Main achievement cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {achievements.map((item, i) => (
            <AchievementCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Platform links */}
        <div className="max-w-2xl mx-auto">
          <p className="label text-center mb-6">Find me on</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <PlatformLink
              href={info.leetcode}
              icon="🧩"
              label="LeetCode"
              color="#F59E0B"
              stat="200+ Problems Solved"
            />
            <PlatformLink
              href={info.hackerrank}
              icon="⭐"
              label="HackerRank"
              color="#00FFD1"
              stat="5★ Problem Solving"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
