import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scale, Globe, Shield, HelpCircle, Send, RotateCcw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { legalAPI } from '../services/api'

const countries = ['Pakistan','United Arab Emirates','Saudi Arabia','United Kingdom','United States','Canada','Australia','India','Germany','France','Turkey','Egypt','Malaysia','Indonesia','Bangladesh','Nigeria','Kenya','South Africa','Brazil','China','Japan']
const topics = ['Constitution and Fundamental Rights','Labor and Employment Law','Property and Land Law','Family and Marriage Law','Criminal Law','Business and Commercial Law','Consumer Rights','Tenant and Landlord Rights','Immigration Law','Tax Law','Cyber and Data Law','Environmental Law']
const tabs = [
  { id: 'search', label: 'Country Laws', icon: Globe, desc: 'Search laws and constitution by country and topic.' },
  { id: 'rights', label: 'Know Your Rights', icon: Shield, desc: 'Understand your rights as an employee, tenant or consumer.' },
  { id: 'explain', label: 'Explain a Law', icon: HelpCircle, desc: 'Paste any law or legal text and get a plain-language explanation.' },
]

export default function LegalAdvisor() {
  const [active, setActive] = useState('search')
  const [lang, setLang] = useState('en')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [fields, setFields] = useState({ country: 'Pakistan', topic: 'Labor and Employment Law', role: 'employee', question: '', lawText: '' })
  const set = (k, v) => setFields(p => ({ ...p, [k]: v }))

  const run = async () => {
    setLoading(true); setResult('')
    try {
      let res
      if (active === 'search') res = await legalAPI.search({ country: fields.country, topic: fields.topic, language: lang })
      else if (active === 'rights') res = await legalAPI.rights({ country: fields.country, role: fields.role, language: lang })
      else res = await legalAPI.explain({ law_text: fields.lawText, language: lang })
      setResult(res.data.result || res.data.laws || res.data.explanation || 'Done.')
    } catch { setResult('Something went wrong. Please check your API key and try again.') }
    setLoading(false)
  }

  const cur = tabs.find(t => t.id === active)

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(124,58,237,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Scale size={20} color="#7c3aed" />
            </div>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em' }}>Legal Advisor</h1>
          </div>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520 }}>Search laws, understand your rights and get plain-language legal explanations for over 195 countries.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: 8 }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => { setActive(t.id); setResult('') }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 10, background: active === t.id ? 'var(--surface)' : 'transparent', border: active === t.id ? '1px solid var(--border)' : '1px solid transparent', boxShadow: active === t.id ? 'var(--shadow)' : 'none', cursor: 'pointer', fontFamily: 'DM Sans', marginBottom: 3, transition: 'all 0.15s', textAlign: 'left' }}>
                  <t.icon size={16} color={active === t.id ? '#7c3aed' : 'var(--text3)'} />
                  <span style={{ fontSize: 14, fontWeight: active === t.id ? 600 : 400, color: active === t.id ? 'var(--text)' : 'var(--text2)' }}>{t.label}</span>
                </button>
              ))}
            </div>
            <div style={{ marginTop: 16, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 10 }}>Language</div>
              {[['en', 'English'], ['ur', 'اردو'], ['ar', 'عربي']].map(([code, name]) => (
                <button key={code} onClick={() => setLang(code)} style={{ display: 'block', width: '100%', padding: '8px 12px', borderRadius: 8, marginBottom: 4, background: lang === code ? 'var(--alight)' : 'transparent', color: lang === code ? 'var(--accent)' : 'var(--text2)', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans', fontSize: 14, fontWeight: lang === code ? 600 : 400, textAlign: 'left', transition: 'all 0.15s' }}>{name}</button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
            <div className="card" style={{ marginBottom: 20 }}>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 17, fontWeight: 700, fontFamily: 'Bricolage Grotesque', color: 'var(--text)', marginBottom: 4 }}>{cur.label}</div>
                <div style={{ fontSize: 14, color: 'var(--text3)' }}>{cur.desc}</div>
              </div>
              {active === 'search' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <select className="inp" value={fields.country} onChange={e => set('country', e.target.value)}>
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select className="inp" value={fields.topic} onChange={e => set('topic', e.target.value)}>
                    {topics.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              )}
              {active === 'rights' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <select className="inp" value={fields.country} onChange={e => set('country', e.target.value)}>
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select className="inp" value={fields.role} onChange={e => set('role', e.target.value)}>
                    <option value="employee">Employee</option>
                    <option value="tenant">Tenant</option>
                    <option value="consumer">Consumer</option>
                    <option value="student">Student</option>
                    <option value="business owner">Business Owner</option>
                  </select>
                </div>
              )}
              {active === 'explain' && <textarea className="tarea" style={{ minHeight: 160 }} placeholder="Paste the legal text, law article or clause you want explained in plain language..." value={fields.lawText} onChange={e => set('lawText', e.target.value)} />}

              <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                <button onClick={run} disabled={loading} className="btn" style={{ flex: 1, justifyContent: 'center', background: '#7c3aed', color: '#fff' }}>
                  {loading ? <><div className="pulse"><span/><span/><span/></div> Searching...</> : <><Send size={15} /> Search Laws</>}
                </button>
                {result && <button onClick={() => setResult('')} className="btn btn-outline"><RotateCcw size={14} /></button>}
              </div>
            </div>
            {result && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}><div className="rbox"><ReactMarkdown>{result}</ReactMarkdown></div></motion.div>}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
