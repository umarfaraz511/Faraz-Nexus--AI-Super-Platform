import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Target, Megaphone, FileText, Send, RotateCcw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { businessAPI } from '../services/api'

const tabs = [
  { id: 'strategy', label: 'Growth Strategy', icon: TrendingUp, desc: 'Get a customized AI growth strategy for your business.' },
  { id: 'competitor', label: 'Competitor Analysis', icon: Target, desc: 'Analyze your competitors and find your edge.' },
  { id: 'content', label: 'Marketing Content', icon: Megaphone, desc: 'Generate social posts, emails and pitch decks.' },
  { id: 'plan', label: 'Business Plan', icon: FileText, desc: 'Create a full business plan with AI.' },
]

export default function BusinessIntel() {
  const [active, setActive] = useState('strategy')
  const [lang, setLang] = useState('en')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [fields, setFields] = useState({ businessType: '', size: 'small', market: '', competitors: '', product: '', audience: '', contentType: 'social_post', goal: '' })
  const set = (k, v) => setFields(p => ({ ...p, [k]: v }))

  const run = async () => {
    setLoading(true); setResult('')
    try {
      let res
      if (active === 'strategy') res = await businessAPI.strategy({ business_type: fields.businessType, size: fields.size, market: fields.market, goal: fields.goal, language: lang })
      else if (active === 'competitor') res = await businessAPI.competitor({ business_type: fields.businessType, competitors: fields.competitors, market: fields.market, language: lang })
      else if (active === 'content') res = await businessAPI.content({ business_type: fields.businessType, product: fields.product, audience: fields.audience, content_type: fields.contentType, language: lang })
      else res = await businessAPI.plan({ business_type: fields.businessType, market: fields.market, size: fields.size, language: lang })
      setResult(res.data.result || res.data.strategy || res.data.plan || 'Done.')
    } catch { setResult('Something went wrong. Please check your API key and try again.') }
    setLoading(false)
  }

  const cur = tabs.find(t => t.id === active)

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(234,88,12,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={20} color="#ea580c" />
            </div>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em' }}>Business Intelligence</h1>
          </div>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520 }}>AI-powered business strategy, competitor analysis, marketing content generation and full business plans.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: 8 }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => { setActive(t.id); setResult('') }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 10, background: active === t.id ? 'var(--surface)' : 'transparent', border: active === t.id ? '1px solid var(--border)' : '1px solid transparent', boxShadow: active === t.id ? 'var(--shadow)' : 'none', cursor: 'pointer', fontFamily: 'DM Sans', marginBottom: 3, transition: 'all 0.15s', textAlign: 'left' }}>
                  <t.icon size={16} color={active === t.id ? '#ea580c' : 'var(--text3)'} />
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input className="inp" placeholder="Business type (e.g. E-commerce, Restaurant, Software Agency)" value={fields.businessType} onChange={e => set('businessType', e.target.value)} />
                {(active === 'strategy' || active === 'plan' || active === 'competitor') && (
                  <input className="inp" placeholder="Target market or country" value={fields.market} onChange={e => set('market', e.target.value)} />
                )}
                {(active === 'strategy' || active === 'plan') && (
                  <select className="inp" value={fields.size} onChange={e => set('size', e.target.value)}>
                    <option value="startup">Startup</option>
                    <option value="small">Small Business</option>
                    <option value="medium">Medium Business</option>
                    <option value="large">Large Enterprise</option>
                  </select>
                )}
                {active === 'strategy' && <input className="inp" placeholder="Main business goal (e.g. increase sales, expand online)" value={fields.goal} onChange={e => set('goal', e.target.value)} />}
                {active === 'competitor' && <textarea className="tarea" placeholder="List your main competitors" value={fields.competitors} onChange={e => set('competitors', e.target.value)} />}
                {active === 'content' && (
                  <>
                    <input className="inp" placeholder="Product or service name" value={fields.product} onChange={e => set('product', e.target.value)} />
                    <input className="inp" placeholder="Target audience" value={fields.audience} onChange={e => set('audience', e.target.value)} />
                    <select className="inp" value={fields.contentType} onChange={e => set('contentType', e.target.value)}>
                      <option value="social_post">Social Media Post</option>
                      <option value="email">Marketing Email</option>
                      <option value="pitch">Pitch Deck Content</option>
                      <option value="blog">Blog Post Outline</option>
                    </select>
                  </>
                )}
              </div>

              <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                <button onClick={run} disabled={loading} className="btn" style={{ flex: 1, justifyContent: 'center', background: '#ea580c', color: '#fff' }}>
                  {loading ? <><div className="pulse"><span/><span/><span/></div> Generating...</> : <><Send size={15} /> Generate</>}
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
