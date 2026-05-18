import { useState } from 'react'
import { motion } from 'framer-motion'
import { Globe, User, GraduationCap, Briefcase, Link, Send, RotateCcw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { portfolioAPI } from '../services/api'

export default function PortfolioBuilder() {
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [fields, setFields] = useState({ name: '', title: '', bio: '', education: '', experience: '', skills: '', github: '', linkedin: '', website: '' })
  const set = (k, v) => setFields(p => ({ ...p, [k]: v }))

  const run = async () => {
    setLoading(true); setResult('')
    try {
      const res = await portfolioAPI.generate(fields)
      setResult(res.data.portfolio || res.data.result || 'Done.')
    } catch { setResult('Something went wrong. Please check your API key and try again.') }
    setLoading(false)
  }

  const sections = [
    { icon: User, label: 'Personal Info', color: '#059669', fields: [
      { key: 'name', label: 'Full Name', placeholder: 'Your full name' },
      { key: 'title', label: 'Professional Title', placeholder: 'e.g. Full Stack Developer, Data Scientist' },
      { key: 'bio', label: 'About You', placeholder: 'A short paragraph about yourself, your passion and goals...', multi: true },
    ]},
    { icon: GraduationCap, label: 'Education', color: '#2d6ef5', fields: [
      { key: 'education', label: 'Education History', placeholder: 'Degree, Institution, Year (e.g. BSc Computer Science, NUST, 2022)', multi: true },
    ]},
    { icon: Briefcase, label: 'Experience and Skills', color: '#d97706', fields: [
      { key: 'experience', label: 'Work Experience', placeholder: 'Job title, Company, Years, Key responsibilities...', multi: true },
      { key: 'skills', label: 'Skills', placeholder: 'List your technical and soft skills (e.g. React, Python, Leadership, Communication)' },
    ]},
    { icon: Link, label: 'Social Links', color: '#7c3aed', fields: [
      { key: 'github', label: 'GitHub URL', placeholder: 'https://github.com/yourusername' },
      { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/yourprofile' },
      { key: 'website', label: 'Personal Website', placeholder: 'https://yourwebsite.com' },
    ]},
  ]

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(5,150,105,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Globe size={20} color="#059669" />
            </div>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em' }}>Portfolio Builder</h1>
          </div>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520 }}>Fill in your details and let AI build a professional personal portfolio you can share with the world.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
          {sections.map((sec, si) => (
            <motion.div key={sec.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: si * 0.1 }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: `${sec.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <sec.icon size={16} color={sec.color} />
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'Bricolage Grotesque', color: 'var(--text)' }}>{sec.label}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {sec.fields.map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>{f.label}</label>
                      {f.multi
                        ? <textarea className="tarea" style={{ minHeight: 80 }} placeholder={f.placeholder} value={fields[f.key]} onChange={e => set(f.key, e.target.value)} />
                        : <input className="inp" placeholder={f.placeholder} value={fields[f.key]} onChange={e => set(f.key, e.target.value)} />
                      }
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <button onClick={run} disabled={loading} className="btn btn-dark" style={{ flex: 1, justifyContent: 'center', fontSize: 16, padding: '14px 24px' }}>
            {loading ? <><div className="pulse"><span/><span/><span/></div> Building Portfolio...</> : <><Send size={16} /> Build My Portfolio</>}
          </button>
          {result && <button onClick={() => setResult('')} className="btn btn-outline"><RotateCcw size={15} /></button>}
        </div>

        {result && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="rbox"><ReactMarkdown>{result}</ReactMarkdown></div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
