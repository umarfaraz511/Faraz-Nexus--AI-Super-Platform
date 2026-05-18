import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import Logo from './Logo'

const mods = [
  { label: 'Student Hub', path: '/student', icon: '🎓', desc: 'Study guides and career paths' },
  { label: 'Career and CV', path: '/career', icon: '💼', desc: 'Resume builder and job match' },
  { label: 'Health Assistant', path: '/health', icon: '🏥', desc: 'Medical analysis and advice' },
  { label: 'Legal Advisor', path: '/legal', icon: '⚖️', desc: 'Laws and rights for every country' },
  { label: 'Job Search', path: '/jobs', icon: '🔍', desc: 'Live jobs with deadlines' },
  { label: 'Portfolio Builder', path: '/portfolio', icon: '🌐', desc: 'Build your personal brand' },
  { label: 'Business Intel', path: '/business', icon: '📈', desc: 'Strategy and growth tools' },
]

export default function Navbar() {
  const { isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mob, setMob] = useState(false)
  const [drop, setDrop] = useState(false)
  const [lang, setLang] = useState('EN')
  const loc = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMob(false); setDrop(false) }, [loc])

  const nb = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? (isDark ? 'rgba(12,11,10,0.93)' : 'rgba(255,255,255,0.93)') : 'transparent',
    backdropFilter: scrolled ? 'blur(18px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'all .3s',
  }

  return (
    <motion.nav initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .4 }} style={nb}>
      <div className="wrap">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <Logo size={34} />
            <div>
              <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 16, color: 'var(--text)', lineHeight: 1 }}>Faraz</div>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text3)', lineHeight: 1 }}>NEXUS</div>
            </div>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Link to="/" style={{ padding: '8px 14px', borderRadius: 10, fontSize: 14, fontWeight: 500, color: loc.pathname === '/' ? 'var(--text)' : 'var(--text2)', textDecoration: 'none' }}>Home</Link>

            <div style={{ position: 'relative' }} onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <button style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px', borderRadius: 10, fontSize: 14, fontWeight: 500, color: 'var(--text2)', background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans' }}>
                Modules <ChevronDown size={14} style={{ transition: 'transform .2s', transform: drop ? 'rotate(180deg)' : 'none' }} />
              </button>
              <AnimatePresence>
                {drop && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .16 }}
                    style={{ position: 'absolute', top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', background: isDark ? 'rgba(20,19,17,0.98)' : 'rgba(255,255,255,0.98)', border: '1px solid var(--border)', borderRadius: 16, padding: 8, boxShadow: 'var(--shl)', width: 280, backdropFilter: 'blur(20px)' }}>
                    {mods.map(m => (
                      <Link key={m.path} to={m.path} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, textDecoration: 'none', transition: 'background .15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg2)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <span style={{ fontSize: 18, width: 28, textAlign: 'center' }}>{m.icon}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{m.label}</div>
                          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>{m.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/chat" style={{ padding: '8px 14px', borderRadius: 10, fontSize: 14, fontWeight: 500, color: 'var(--text2)', textDecoration: 'none' }}>AI Chat</Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', background: 'var(--bg2)', borderRadius: 10, padding: 3, gap: 2, border: '1px solid var(--border)' }}>
              {['EN', 'UR', 'AR'].map(l => (
                <button key={l} onClick={() => setLang(l)} style={{ padding: '4px 10px', borderRadius: 7, fontSize: 11, fontWeight: 700, background: lang === l ? 'var(--surface)' : 'transparent', color: lang === l ? 'var(--text)' : 'var(--text3)', border: lang === l ? '1px solid var(--border)' : '1px solid transparent', cursor: 'pointer', fontFamily: 'DM Sans', boxShadow: lang === l ? 'var(--sh)' : 'none', transition: 'all .15s' }}>{l}</button>
              ))}
            </div>
            <button onClick={toggle} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg2)', border: '1px solid var(--border)', cursor: 'pointer' }}>
              {isDark ? <Sun size={15} color="var(--text2)" /> : <Moon size={15} color="var(--text2)" />}
            </button>
            <button onClick={() => setMob(p => !p)} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg2)', border: '1px solid var(--border)', cursor: 'pointer' }}>
              {mob ? <X size={16} color="var(--text)" /> : <Menu size={16} color="var(--text)" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mob && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ borderTop: '1px solid var(--border)', background: isDark ? 'rgba(12,11,10,0.98)' : 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)' }}>
            <div className="wrap" style={{ paddingTop: 12, paddingBottom: 16 }}>
              <Link to="/" style={{ display: 'block', padding: '10px 0', fontSize: 15, fontWeight: 500, color: 'var(--text)', textDecoration: 'none', borderBottom: '1px solid var(--border)' }}>Home</Link>
              {mods.map(m => (
                <Link key={m.path} to={m.path} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', fontSize: 14, color: 'var(--text2)', textDecoration: 'none', borderBottom: '1px solid var(--border)' }}>
                  <span>{m.icon}</span>{m.label}
                </Link>
              ))}
              <Link to="/chat" style={{ display: 'block', padding: '10px 0', fontSize: 15, fontWeight: 500, color: 'var(--text)', textDecoration: 'none' }}>AI Chat</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
