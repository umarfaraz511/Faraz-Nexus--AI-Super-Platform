import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Briefcase, HeartPulse, Scale, Search, Globe, TrendingUp, Bot, ArrowRight, Zap, Shield, Languages, Sparkles, CheckCircle } from 'lucide-react'

const mods = [
  { icon: GraduationCap, label: 'Student Hub', path: '/student', color: '#2d6ef5', bg: 'rgba(45,110,245,0.07)', desc: 'AI study guides, career roadmaps and quiz generation for every subject.' },
  { icon: Briefcase, label: 'Career and CV', path: '/career', color: '#d97706', bg: 'rgba(217,119,6,0.07)', desc: 'Build an ATS-ready resume, write cover letters and match jobs in one click.' },
  { icon: HeartPulse, label: 'Health Assistant', path: '/health', color: '#dc2626', bg: 'rgba(220,38,38,0.07)', desc: 'Upload medical reports or X-rays and get clear actionable health insights.' },
  { icon: Scale, label: 'Legal Advisor', path: '/legal', color: '#7c3aed', bg: 'rgba(124,58,237,0.07)', desc: 'Search laws, rights and constitutions for over 195 countries in plain language.' },
  { icon: Search, label: 'Job Search', path: '/jobs', color: '#0891b2', bg: 'rgba(8,145,178,0.07)', desc: 'Live job listings with deadlines, salary ranges and direct application links.' },
  { icon: Globe, label: 'Portfolio Builder', path: '/portfolio', color: '#059669', bg: 'rgba(5,150,105,0.07)', desc: 'Create a stunning personal portfolio with your academic history and social links.' },
  { icon: TrendingUp, label: 'Business Intel', path: '/business', color: '#ea580c', bg: 'rgba(234,88,12,0.07)', desc: 'AI-powered growth strategies, competitor analysis and marketing content.' },
  { icon: Bot, label: 'AI Assistant', path: '/chat', color: '#db2777', bg: 'rgba(219,39,119,0.07)', desc: 'Context-aware AI chat in English, Urdu and Arabic, completely free.' },
]

const stats = [
  { num: '8', label: 'AI Modules', icon: Zap },
  { num: '195', label: 'Countries', icon: Globe },
  { num: '3', label: 'Languages', icon: Languages },
  { num: '100%', label: 'Free', icon: Shield },
]

const features = [
  { title: 'No cost, no limits', desc: 'Every feature on Faraz Nexus is free. No subscription, no credit card, no hidden fees. Ever.' },
  { title: 'Works in 3 languages', desc: 'Full support for English, Urdu and Arabic. Switch language at any time from any page.' },
  { title: 'Upload files for analysis', desc: 'Send PDFs, images and documents. The AI reads and analyzes them in seconds.' },
  { title: 'Built for Pakistan and beyond', desc: 'Designed with local context in mind but serving users across the entire world.' },
]

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div ref={ref} style={style}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: .5, delay, ease: [.22, 1, .36, 1] }}>
      {children}
    </motion.div>
  )
}

export default function Home() {
  const scrollToModules = () => document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div style={{ paddingTop: 64, overflow: 'hidden' }}>

      {/* Hero */}
      <section style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', paddingTop: 48, paddingBottom: 80 }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', width: 600, height: 600, top: -200, right: -200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,110,245,0.10) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div style={{ position: 'absolute', width: 400, height: 400, bottom: -100, left: -100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
              <span className="badge badge-a" style={{ marginBottom: 24, display: 'inline-flex' }}>
                <Sparkles size={11} /> Free AI Platform, No Account Needed
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .08 }}
              style={{ fontSize: 'clamp(2.6rem,6vw,4.8rem)', fontWeight: 800, fontFamily: 'Bricolage Grotesque', lineHeight: 1.02, letterSpacing: '-0.03em', marginBottom: 22 }}>
              Your Entire Life,{' '}<span className="grad">One AI Platform.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .16 }}
              style={{ fontSize: 18, color: 'var(--text2)', maxWidth: 560, margin: '0 auto 34px', lineHeight: 1.7 }}>
              Whether you are a student, professional, patient or business owner, Faraz Nexus gives you powerful AI tools in{' '}
              <strong style={{ color: 'var(--text)' }}>English, اردو and عربي</strong> at zero cost.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: .24 }}
              style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 60 }}>
              <Link to="/chat" className="btn btn-dark" style={{ fontSize: 16, padding: '14px 28px', borderRadius: 14 }}>
                <Bot size={18} /> Start for Free <ArrowRight size={16} />
              </Link>
              <button onClick={scrollToModules} className="btn btn-outline" style={{ fontSize: 16, padding: '14px 28px', borderRadius: 14 }}>
                Explore Modules
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, maxWidth: 520, margin: '0 auto' }}>
              {stats.map(({ num, label, icon: Icon }) => (
                <div key={label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 8px', textAlign: 'center', boxShadow: 'var(--sh)' }}>
                  <Icon size={18} color="var(--accent)" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 22, color: 'var(--text)' }}>{num}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" style={{ padding: '80px 0', background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="wrap">
          <Reveal style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 10 }}>8 Powerful Modules</div>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 800, fontFamily: 'Bricolage Grotesque', letterSpacing: '-0.025em', marginBottom: 12 }}>Everything You Need in One Place</h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 480, margin: '0 auto' }}>From studying and job hunting to health and legal rights, every tool you need is right here.</p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16 }}>
            {mods.map((m, i) => (
              <Reveal key={m.path} delay={i * .05}>
                <Link to={m.path} className="mcard">
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: m.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <m.icon size={22} color={m.color} />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Bricolage Grotesque', color: 'var(--text)', marginBottom: 7 }}>{m.label}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.65, marginBottom: 14 }}>{m.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600, color: m.color }}>
                    Open <ArrowRight size={13} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why section */}
      <section style={{ padding: '80px 0' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <Reveal>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 10 }}>Why Faraz Nexus</div>
              <h2 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 800, fontFamily: 'Bricolage Grotesque', letterSpacing: '-0.025em', marginBottom: 18, lineHeight: 1.1 }}>One platform for every kind of person</h2>
              <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 28 }}>
                Most AI tools are built for one thing. Faraz Nexus is built for your whole life. It does not matter if you are a student writing your first CV, a doctor reviewing a patient report, or a business owner planning your next move.
              </p>
              <Link to="/chat" className="btn btn-accent">Try it free now <ArrowRight size={16} /></Link>
            </Reveal>
            <Reveal delay={.15}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, padding: '16px 18px', background: 'var(--bg2)', borderRadius: 14, border: '1px solid var(--border)' }}>
                    <CheckCircle size={18} color="var(--green)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 3 }}>{f.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6 }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 0 88px' }}>
        <div className="wrap">
          <Reveal>
            <div style={{ background: 'var(--text)', borderRadius: 24, padding: '60px 44px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', width: 400, height: 400, top: -150, right: -100, borderRadius: '50%', background: 'rgba(45,110,245,0.15)', filter: 'blur(60px)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', width: 300, height: 300, bottom: -100, left: -50, borderRadius: '50%', background: 'rgba(124,58,237,0.12)', filter: 'blur(60px)', pointerEvents: 'none' }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.15)', marginBottom: 18, display: 'inline-flex' }}>
                  <Sparkles size={11} /> No account needed
                </span>
                <h2 style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', fontWeight: 800, fontFamily: 'Bricolage Grotesque', color: '#fff', marginBottom: 14, letterSpacing: '-0.025em' }}>Ready to work smarter with AI?</h2>
                <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', maxWidth: 460, margin: '0 auto 28px', lineHeight: 1.65 }}>
                  Join thousands of students, professionals and businesses already using Faraz Nexus, free forever.
                </p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/chat" className="btn" style={{ background: '#fff', color: '#0f0e0d', padding: '13px 26px', borderRadius: 12 }}><Bot size={17} /> Start for Free</Link>
                  <Link to="/career" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '13px 26px', borderRadius: 12 }}><Briefcase size={17} /> Build My CV</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
