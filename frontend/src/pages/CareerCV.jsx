import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, FileText, Mail, Target, Send, Upload, RotateCcw } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import ReactMarkdown from 'react-markdown'
import { careerAPI } from '../services/api'

const tabs = [
  { id: 'cv', label: 'CV Builder', icon: FileText, desc: 'Generate an ATS-friendly resume from your details.' },
  { id: 'cover', label: 'Cover Letter', icon: Mail, desc: 'Write a tailored cover letter for any job.' },
  { id: 'match', label: 'Job Match', icon: Target, desc: 'Analyze your CV against a job description and get a rewrite.' },
  { id: 'email', label: 'Email Writer', icon: Send, desc: 'Write a professional job application email.' },
]

export default function CareerCV() {
  const [active, setActive] = useState('cv')
  const [lang, setLang] = useState('en')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState(null)
  const [fields, setFields] = useState({ name: '', experience: '', skills: '', education: '', jobTitle: '', company: '', jobDesc: '', email: '', tone: 'professional' })

  const set = (k, v) => setFields(p => ({ ...p, [k]: v }))

  const onDrop = useCallback(accepted => { if (accepted[0]) setFile(accepted[0]) }, [])
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] }, maxFiles: 1 })

  const run = async () => {
    setLoading(true); setResult('')
    try {
      let res
      const fd = new FormData()
      if (active === 'cv') {
        res = await careerAPI.generateCV({ full_name: fields.name, work_experience: fields.experience, skills: fields.skills, education: fields.education, language: lang })
      } else if (active === 'cover') {
        res = await careerAPI.coverLetter({ job_title: fields.jobTitle, company_name: fields.company, job_description: fields.jobDesc, skills: fields.skills, language: lang })
      } else if (active === 'match') {
        if (file) { fd.append('file', file); fd.append('job_description', fields.jobDesc); fd.append('language', lang); res = await careerAPI.jobMatch(fd) }
        else { res = await careerAPI.jobMatch({ cv_text: fields.experience + '\n' + fields.skills, job_description: fields.jobDesc, language: lang }) }
      } else {
        res = await careerAPI.email({ job_title: fields.jobTitle, company_name: fields.company, tone: fields.tone, language: lang })
      }
      setResult(res.data.result || res.data.cv || res.data.cover_letter || res.data.email || res.data.analysis || 'Done.')
    } catch { setResult('Something went wrong. Please check your API key and try again.') }
    setLoading(false)
  }

  const cur = tabs.find(t => t.id === active)

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(217,119,6,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Briefcase size={20} color="#d97706" />
            </div>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em' }}>Career and CV</h1>
          </div>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520 }}>Build professional resumes, write compelling cover letters, and match your profile to any job description.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
          <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: 8 }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => { setActive(t.id); setResult('') }} style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '11px 14px', borderRadius: 10,
                  background: active === t.id ? 'var(--surface)' : 'transparent',
                  border: active === t.id ? '1px solid var(--border)' : '1px solid transparent',
                  boxShadow: active === t.id ? 'var(--shadow)' : 'none',
                  cursor: 'pointer', fontFamily: 'DM Sans', marginBottom: 3, transition: 'all 0.15s', textAlign: 'left',
                }}>
                  <t.icon size={16} color={active === t.id ? '#d97706' : 'var(--text3)'} />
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

              {active === 'cv' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <input className="inp" placeholder="Full name" value={fields.name} onChange={e => set('name', e.target.value)} />
                  <textarea className="tarea" placeholder="Work experience (job titles, companies, responsibilities)" value={fields.experience} onChange={e => set('experience', e.target.value)} />
                  <textarea className="tarea" placeholder="Skills (technical and soft skills)" value={fields.skills} onChange={e => set('skills', e.target.value)} />
                  <textarea className="tarea" style={{ minHeight: 80 }} placeholder="Education (degrees, institutions, years)" value={fields.education} onChange={e => set('education', e.target.value)} />
                </div>
              )}
              {active === 'cover' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <input className="inp" placeholder="Job title you are applying for" value={fields.jobTitle} onChange={e => set('jobTitle', e.target.value)} />
                  <input className="inp" placeholder="Company name" value={fields.company} onChange={e => set('company', e.target.value)} />
                  <textarea className="tarea" placeholder="Job description or requirements" value={fields.jobDesc} onChange={e => set('jobDesc', e.target.value)} />
                  <textarea className="tarea" style={{ minHeight: 80 }} placeholder="Your key skills and experience" value={fields.skills} onChange={e => set('skills', e.target.value)} />
                </div>
              )}
              {active === 'match' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div {...getRootProps()} style={{ border: `2px dashed ${isDragActive ? 'var(--accent)' : 'var(--border2)'}`, borderRadius: 12, padding: '20px 16px', textAlign: 'center', cursor: 'pointer', background: isDragActive ? 'var(--alight)' : 'var(--bg2)', transition: 'all 0.2s' }}>
                    <input {...getInputProps()} />
                    <Upload size={20} color="var(--text3)" style={{ margin: '0 auto 8px' }} />
                    <div style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 500 }}>{file ? file.name : 'Upload your CV (PDF or image)'}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>or paste your experience below</div>
                  </div>
                  {!file && <textarea className="tarea" placeholder="Paste your CV text or work experience here" value={fields.experience} onChange={e => set('experience', e.target.value)} />}
                  <textarea className="tarea" placeholder="Paste the job description you want to apply for" value={fields.jobDesc} onChange={e => set('jobDesc', e.target.value)} />
                </div>
              )}
              {active === 'email' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <input className="inp" placeholder="Job title" value={fields.jobTitle} onChange={e => set('jobTitle', e.target.value)} />
                  <input className="inp" placeholder="Company name" value={fields.company} onChange={e => set('company', e.target.value)} />
                  <select className="inp" value={fields.tone} onChange={e => set('tone', e.target.value)}>
                    <option value="professional">Professional</option>
                    <option value="confident">Confident</option>
                    <option value="enthusiastic">Enthusiastic</option>
                    <option value="formal">Formal</option>
                  </select>
                </div>
              )}

              <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                <button onClick={run} disabled={loading} className="btn btn-accent" style={{ flex: 1, justifyContent: 'center' }}>
                  {loading ? <><div className="pulse"><span/><span/><span/></div> Generating...</> : <><Send size={15} /> Generate</>}
                </button>
                {result && <button onClick={() => setResult('')} className="btn btn-outline"><RotateCcw size={14} /></button>}
              </div>
            </div>

            {result && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                <div className="rbox"><ReactMarkdown>{result}</ReactMarkdown></div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
