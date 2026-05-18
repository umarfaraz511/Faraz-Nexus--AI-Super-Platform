import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Clock, ExternalLink, Send, Briefcase } from 'lucide-react'
import { jobsAPI } from '../services/api'

export default function JobSearch() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState('any')
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const search = async () => {
    if (!query.trim()) return
    setLoading(true); setJobs([]); setSearched(true)
    try {
      const res = await jobsAPI.search({ query, location, employment_type: type, language: 'en' })
      setJobs(res.data.jobs || [])
    } catch { setJobs([]) }
    setLoading(false)
  }

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh' }}>
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(8,145,178,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Search size={20} color="#0891b2" />
            </div>
            <h1 style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 800, fontSize: 28, letterSpacing: '-0.02em' }}>Job Search</h1>
          </div>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 520 }}>Search live job listings with deadlines, salary information and direct apply links.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <div className="card" style={{ marginBottom: 32 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 12, alignItems: 'end' }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>Job Title or Keywords</label>
                <input className="inp" placeholder="e.g. Software Engineer, Marketing Manager" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 8 }}>Location</label>
                <input className="inp" placeholder="City, country or Remote" value={location} onChange={e => setLocation(e.target.value)} />
              </div>
              <button onClick={search} disabled={loading} className="btn btn-accent" style={{ height: 46, padding: '0 24px' }}>
                {loading ? <div className="pulse"><span/><span/><span/></div> : <><Search size={15} /> Search</>}
              </button>
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['any', 'fulltime', 'parttime', 'remote', 'internship'].map(t => (
                <button key={t} onClick={() => setType(t)} style={{ padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: type === t ? 600 : 400, background: type === t ? 'var(--alight)' : 'var(--bg2)', color: type === t ? 'var(--accent)' : 'var(--text2)', border: type === t ? '1px solid var(--accent)' : '1px solid var(--border)', cursor: 'pointer', fontFamily: 'DM Sans', transition: 'all 0.15s', textTransform: 'capitalize' }}>
                  {t === 'any' ? 'All Types' : t}
                </button>
              ))}
            </div>
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text3)' }}>
              <div className="pulse" style={{ justifyContent: 'center', marginBottom: 12 }}><span/><span/><span/></div>
              <div style={{ fontSize: 15 }}>Searching live job listings...</div>
            </div>
          )}

          {!loading && searched && jobs.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Briefcase size={40} color="var(--text3)" style={{ margin: '0 auto 14px' }} />
              <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>No jobs found</div>
              <div style={{ fontSize: 14, color: 'var(--text3)' }}>Try different keywords or check your API key setup.</div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {jobs.map((job, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, fontFamily: 'Bricolage Grotesque', color: 'var(--text)' }}>{job.title}</h3>
                      {job.contract_time && <span className="badge" style={{ fontSize: 11 }}>{job.contract_time}</span>}
                      {job.salary_min && <span className="badge badge-green" style={{ fontSize: 11 }}>${job.salary_min?.toLocaleString()} {job.salary_max ? `- $${job.salary_max?.toLocaleString()}` : '+'}</span>}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text2)', marginBottom: 6 }}>{job.company?.display_name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                      {job.location?.display_name && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--text3)' }}><MapPin size={12} />{job.location.display_name}</span>}
                      {job.created && <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--text3)' }}><Clock size={12} />{new Date(job.created).toLocaleDateString()}</span>}
                    </div>
                    {job.description && <p style={{ fontSize: 13, color: 'var(--text3)', marginTop: 10, lineHeight: 1.6 }}>{job.description.slice(0, 200)}...</p>}
                  </div>
                  {job.redirect_url && (
                    <a href={job.redirect_url} target="_blank" rel="noreferrer" className="btn btn-dark" style={{ flexShrink: 0, fontSize: 13, padding: '10px 18px' }}>
                      Apply <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
