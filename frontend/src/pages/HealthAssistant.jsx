import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { HeartPulse, Upload, Search, Pill, MessageCircle, Send, RotateCcw, AlertTriangle } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import ReactMarkdown from 'react-markdown'
import { healthAPI } from '../services/api'

const tabs = [
  { id: 'analyze', label: 'Report Analysis', icon: Upload, desc: 'Upload a medical report, X-ray or lab result for AI analysis.' },
  { id: 'symptoms', label: 'Symptom Checker', icon: Search, desc: 'Describe your symptoms and get possible causes and advice.' },
  { id: 'medication', label: 'Medication Info', icon: Pill, desc: 'Look up any medicine, dosage and side effects.' },
  { id: 'advice', label: 'Health Q&A', icon: MessageCircle, desc: 'Ask any health question and get a clear answer.' },
]

export default function HealthAssistant() {
  const [active, setActive] = useState('analyze')
  const [lang, setLang] = useState('en')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState(null)
  const [fields, setFields] = useState({ symptoms: '', age: '', gender: '', medication: '', question: '' })
  const set = (k, v) => setFields(p => ({ ...p, [k]: v }))

  const onDrop = useCallback(a => { if (a[0]) setFile(a[0]) }, [])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] }, maxFiles: 1 })

  const run = async () => {
    setLoading(true); setResult('')
    try {
      let res
      if (active === 'analyze') {
        const fd = new FormData()
        if (file) fd.append('file', file)
        fd.append('language', lang)
        res = await healthAPI.analyze(fd)
      } else if (active === 'symptoms') res = await healthAPI.symptoms({ symptoms: fields.symptoms, age: fields.age, gender: fields.gender, language: lang })
      else if (active === 'medication') res = await healthAPI.medication({ medication_name: fields.medication, language: lang })
      else res = await healthAPI.advice({ question: fields.question, language: lang })
      setResult(res.data.result || res.data.analysis || res.data.response || 'Done.')
    } catch { setResult('Something went wrong. Please check your API key and try again.') }
    setLoading(false)
  }

  const cur = tabs.find(t => t.id === active)

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(220,38,38,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HeartPulse size={20} color="#dc2626" />
            </div>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em' }}>Health Assistant</h1>
          </div>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520 }}>Upload medical reports for AI analysis, check symptoms, look up medications and get health advice in your language.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, padding: '10px 14px', background: 'rgba(217,119,6,0.06)', borderRadius: 10, border: '1px solid rgba(217,119,6,0.15)', width: 'fit-content' }}>
            <AlertTriangle size={14} color="#d97706" />
            <span style={{ fontSize: 13, color: '#d97706', fontWeight: 500 }}>For informational purposes only. Always consult a qualified doctor.</span>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: 8 }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => { setActive(t.id); setResult('') }} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 10, background: active === t.id ? 'var(--surface)' : 'transparent', border: active === t.id ? '1px solid var(--border)' : '1px solid transparent', boxShadow: active === t.id ? 'var(--shadow)' : 'none', cursor: 'pointer', fontFamily: 'DM Sans', marginBottom: 3, transition: 'all 0.15s', textAlign: 'left' }}>
                  <t.icon size={16} color={active === t.id ? '#dc2626' : 'var(--text3)'} />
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
              {active === 'analyze' && (
                <div {...getRootProps()} style={{ border: `2px dashed ${isDragActive ? '#dc2626' : 'var(--border2)'}`, borderRadius: 12, padding: '32px 20px', textAlign: 'center', cursor: 'pointer', background: isDragActive ? 'rgba(220,38,38,0.04)' : 'var(--bg2)', transition: 'all 0.2s' }}>
                  <input {...getInputProps()} />
                  <Upload size={28} color={file ? '#dc2626' : 'var(--text3)'} style={{ margin: '0 auto 10px' }} />
                  <div style={{ fontSize: 15, color: 'var(--text2)', fontWeight: 600 }}>{file ? file.name : 'Drop your medical report here'}</div>
                  <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4 }}>Supports PDF, PNG, JPG (X-rays, lab reports, prescriptions)</div>
                </div>
              )}
              {active === 'symptoms' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <textarea className="tarea" placeholder="Describe your symptoms in detail (e.g. headache for 3 days, fever, nausea...)" value={fields.symptoms} onChange={e => set('symptoms', e.target.value)} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <input className="inp" placeholder="Age" value={fields.age} onChange={e => set('age', e.target.value)} />
                    <select className="inp" value={fields.gender} onChange={e => set('gender', e.target.value)}>
                      <option value="">Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              )}
              {active === 'medication' && <input className="inp" placeholder="Medication name (e.g. Paracetamol, Metformin, Aspirin)" value={fields.medication} onChange={e => set('medication', e.target.value)} />}
              {active === 'advice' && <textarea className="tarea" placeholder="What health question do you have?" value={fields.question} onChange={e => set('question', e.target.value)} />}

              <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                <button onClick={run} disabled={loading} className="btn" style={{ flex: 1, justifyContent: 'center', background: '#dc2626', color: '#fff' }}>
                  {loading ? <><div className="pulse"><span/><span/><span/></div> Analyzing...</> : <><Send size={15} /> Analyze</>}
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
