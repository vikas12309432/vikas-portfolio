import { useState } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, Loader, Twitter } from 'lucide-react'
import { info } from '../data'
import { useInView } from '../hooks'
import SectionHeader from './SectionHeader'

const contactItems = [
  { icon: <Mail size={18} />,   label: 'Email',    value: info.email,    href: `mailto:${info.email}`, color: '#00FFD1' },
  { icon: <Phone size={18} />,  label: 'Phone',    value: info.phone,    href: `tel:${info.phone}`,    color: '#8B5CF6' },
  { icon: <MapPin size={18} />, label: 'Location', value: info.location, href: null,                   color: '#F59E0B' },
]

const socials = [
  { icon: <Github size={18} />,   href: info.github,   label: 'GitHub',   color: '#fff' },
  { icon: <Linkedin size={18} />, href: info.linkedin, label: 'LinkedIn', color: '#0A66C2' },
  { icon: <Mail size={18} />,     href: `mailto:${info.email}`, label: 'Email', color: '#00FFD1' },
]

function ContactCard({ item, index }) {
  const [ref, inView] = useInView()
  const Inner = (
    <div
      ref={ref}
      className={`neon-card p-5 flex items-center gap-4 group transition-all duration-500 hover:border-neon/20 ${
        inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
        style={{ background: `${item.color}12`, borderColor: `${item.color}25`, color: item.color }}
      >
        {item.icon}
      </div>
      <div>
        <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider">{item.label}</p>
        <p className="text-white/70 text-sm group-hover:text-white transition-colors truncate max-w-[200px]">{item.value}</p>
      </div>
    </div>
  )
  return item.href ? <a href={item.href}>{Inner}</a> : Inner
}

export default function Connect() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus]   = useState('idle') // idle | sending | sent
  const [formRef, formIn]     = useInView()

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputCls = "w-full bg-white/[0.04] border border-white/8 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm font-body focus:outline-none focus:border-neon/40 focus:bg-neon/[0.03] transition-all duration-200"

  return (
    <section id="connect" className="section">
      <div className="container">
        <SectionHeader
          label="Get In Touch"
          title="Let's"
          highlight="Connect"
          subtitle="Have a project in mind, a collaboration idea, or just want to say hi? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">

          {/* Left — info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {contactItems.map((item, i) => <ContactCard key={i} item={item} index={i} />)}

            {/* Socials */}
            <div className="neon-card p-5">
              <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider mb-4">Social Links</p>
              <div className="flex gap-3">
                {socials.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    title={s.label}
                    className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-neon hover:border-neon/40 hover:shadow-neon transition-all duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="neon-card p-5 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-neon animate-pulse shrink-0" />
              <div>
                <p className="text-white/70 text-sm font-medium">Available for Opportunities</p>
                <p className="text-white/30 text-xs mt-0.5">Internships · Projects · Freelance</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            <div
              ref={formRef}
              className={`neon-card p-8 transition-all duration-700 delay-300 ${
                formIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-16 gap-5 text-center">
                  <div className="w-20 h-20 rounded-full bg-neon/10 border border-neon/30 flex items-center justify-center animate-glow-pulse">
                    <CheckCircle size={40} className="text-neon" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">Message Sent!</h3>
                  <p className="text-white/40 text-sm max-w-xs">
                    Thanks for reaching out, {form.name || 'friend'}! I'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-neon/10 border border-neon/20 flex items-center justify-center">
                      <Send size={14} className="text-neon" />
                    </div>
                    <h3 className="font-display font-bold text-white">Send a Message</h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-2">Your Name</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" className={inputCls} />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-2">Email Address</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" className={inputCls} />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-2">Subject</label>
                    <input name="subject" value={form.subject} onChange={handleChange} required placeholder="Project Collaboration / Internship / Just saying hi..." className={inputCls} />
                  </div>

                  <div>
                    <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-2">Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me about your project or opportunity..." className={`${inputCls} resize-none`} />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-neon justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  >
                    {status === 'sending' ? (
                      <><Loader size={16} className="animate-spin" /> Sending…</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
