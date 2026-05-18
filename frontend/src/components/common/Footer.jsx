import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'
import Logo from './Logo'

const cols = [
  { title: 'Platform', links: [['Student Hub','/student'],['Career and CV','/career'],['Health Assistant','/health'],['Legal Advisor','/legal']] },
  { title: 'Tools', links: [['Job Search','/jobs'],['Portfolio Builder','/portfolio'],['Business Intel','/business'],['AI Chat','/chat']] },
  { title: 'Languages', links: [['English','/'],['اردو','/'],['عربي','/']] },
]

const socials = [
  { Icon: Github, href: 'https://github.com/umarfaraz511', label: 'GitHub' },
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/umar-faraz-700457280', label: 'LinkedIn' },
  { Icon: Mail, href: 'mailto:umarfaraz511@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', paddingTop: 56, paddingBottom: 32 }}>
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 14 }}>
              <Logo size={32} />
              <div>
                <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 15, color: 'var(--text)', lineHeight: 1 }}>Faraz Nexus</div>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text3)', lineHeight: 1, marginTop: 2 }}>AI Super Platform</div>
              </div>
            </Link>
            <p style={{ fontSize: 14, color: 'var(--text3)', lineHeight: 1.7, maxWidth: 270, marginBottom: 18 }}>
              One platform for every person. Students, professionals, doctors, lawyers and business owners all use Faraz Nexus to work smarter, completely free.
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" title={label}
                  style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg3)'; e.currentTarget.style.borderColor = 'var(--border2)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.borderColor = 'var(--border)' }}>
                  <Icon size={15} color="var(--text3)" />
                </a>
              ))}
            </div>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 14 }}>{col.title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {col.links.map(([label, to]) => (
                  <Link key={label} to={to} style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none', transition: 'color .2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}>{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontSize: 13, color: 'var(--text3)' }}>2025 Faraz Nexus. Built in Bahawalpur, Pakistan. Free forever.</p>
          <div style={{ display: 'flex', gap: 4 }}>
            <span className="badge">Pakistan</span>
            <span className="badge badge-g">Free Forever</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
