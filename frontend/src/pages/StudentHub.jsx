import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Map, HelpCircle, Lightbulb, Send, RotateCcw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { studentAPI } from '../services/api'

const LANGS = [['en','English'],['ur','اردو'],['ar','عربي']]
const tabs = [
  { id:'study', label:'Study Guide', icon:BookOpen, desc:'Get a deep AI study guide on any subject or topic.' },
  { id:'career', label:'Career Path', icon:Map, desc:'Build your personalized career roadmap based on your interests.' },
  { id:'quiz', label:'Quiz Generator', icon:HelpCircle, desc:'Generate practice questions for any topic instantly.' },
  { id:'explain', label:'Explain Topic', icon:Lightbulb, desc:'Get a clear simple explanation of any concept.' },
]

export default function StudentHub() {
  const [tab, setTab] = useState('study')
  const [lang, setLang] = useState('en')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [f, setF] = useState({ subject:'', topic:'', level:'beginner', interests:'', n:10, concept:'' })
  const set = (k,v) => setF(p=>({...p,[k]:v}))

  const run = async () => {
    setLoading(true); setResult('')
    try {
      let res
      if (tab==='study') res = await studentAPI.studyGuide({ subject:f.subject, topic:f.topic, level:f.level, language:lang })
      else if (tab==='career') res = await studentAPI.careerPath({ interests:f.interests, level:f.level, language:lang })
      else if (tab==='quiz') res = await studentAPI.quiz({ topic:f.topic, num_questions:f.n, language:lang })
      else res = await studentAPI.explain({ concept:f.concept, language:lang })
      setResult(res.data.result || res.data.response || 'Done.')
    } catch { setResult('Error: Please check your GROQ_API_KEY in backend .env') }
    setLoading(false)
  }

  const cur = tabs.find(t=>t.id===tab)
  return (
    <div style={{ paddingTop:80, minHeight:'100vh' }}>
      <div className="wrap" style={{ paddingTop:36, paddingBottom:80 }}>
        <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.4}} style={{marginBottom:32}}>
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
            <div style={{width:40,height:40,borderRadius:12,background:'rgba(45,110,245,0.08)',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <GraduationCap size={20} color="#2d6ef5"/>
            </div>
            <h1 style={{fontFamily:'Bricolage Grotesque',fontWeight:800,fontSize:26,letterSpacing:'-0.02em'}}>Student Hub</h1>
          </div>
          <p style={{fontSize:15,color:'var(--text2)',maxWidth:500}}>AI tools to help you study smarter, plan your career and understand any topic in depth.</p>
        </motion.div>

        <div style={{display:'grid',gridTemplateColumns:'240px 1fr',gap:20}}>
          <motion.div initial={{opacity:0,x:-14}} animate={{opacity:1,x:0}} transition={{duration:.4,delay:.1}}>
            <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:14,padding:6,marginBottom:14}}>
              {tabs.map(t=>(
                <button key={t.id} onClick={()=>{setTab(t.id);setResult('')}} style={{width:'100%',display:'flex',alignItems:'center',gap:9,padding:'10px 12px',borderRadius:9,background:tab===t.id?'var(--surface)':'transparent',border:tab===t.id?'1px solid var(--border)':'1px solid transparent',boxShadow:tab===t.id?'var(--sh)':'none',cursor:'pointer',fontFamily:'DM Sans',marginBottom:2,transition:'all .15s',textAlign:'left'}}>
                  <t.icon size={15} color={tab===t.id?'#2d6ef5':'var(--text3)'}/>
                  <span style={{fontSize:13,fontWeight:tab===t.id?600:400,color:tab===t.id?'var(--text)':'var(--text2)'}}>{t.label}</span>
                </button>
              ))}
            </div>
            <div style={{background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:12,padding:12}}>
              <div style={{fontSize:10,fontWeight:700,letterSpacing:'0.07em',textTransform:'uppercase',color:'var(--text3)',marginBottom:8}}>Language</div>
              {LANGS.map(([code,name])=>(
                <button key={code} onClick={()=>setLang(code)} style={{display:'block',width:'100%',padding:'7px 11px',borderRadius:8,marginBottom:3,background:lang===code?'var(--alight)':'transparent',color:lang===code?'var(--accent)':'var(--text2)',border:'none',cursor:'pointer',fontFamily:'DM Sans',fontSize:13,fontWeight:lang===code?600:400,textAlign:'left',transition:'all .15s'}}>{name}</button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.4,delay:.15}}>
            <div className="card" style={{marginBottom:16}}>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:16,fontWeight:700,fontFamily:'Bricolage Grotesque',color:'var(--text)',marginBottom:3}}>{cur.label}</div>
                <div style={{fontSize:13,color:'var(--text3)'}}>{cur.desc}</div>
              </div>
              {tab==='study' && (
                <div style={{display:'flex',flexDirection:'column',gap:10}}>
                  <input className="inp" placeholder="Subject (e.g. Mathematics, Physics, History)" value={f.subject} onChange={e=>set('subject',e.target.value)}/>
                  <input className="inp" placeholder="Specific topic (e.g. Quadratic Equations)" value={f.topic} onChange={e=>set('topic',e.target.value)}/>
                  <select className="inp" value={f.level} onChange={e=>set('level',e.target.value)}>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              )}
              {tab==='career' && (
                <div style={{display:'flex',flexDirection:'column',gap:10}}>
                  <textarea className="tarea" placeholder="Your interests, skills and what you enjoy doing..." value={f.interests} onChange={e=>set('interests',e.target.value)}/>
                  <select className="inp" value={f.level} onChange={e=>set('level',e.target.value)}>
                    <option value="student">Currently a Student</option>
                    <option value="graduate">Recent Graduate</option>
                    <option value="professional">Working Professional</option>
                  </select>
                </div>
              )}
              {tab==='quiz' && (
                <div style={{display:'flex',flexDirection:'column',gap:10}}>
                  <input className="inp" placeholder="Topic to generate quiz questions about" value={f.topic} onChange={e=>set('topic',e.target.value)}/>
                  <select className="inp" value={f.n} onChange={e=>set('n',parseInt(e.target.value))}>
                    {[5,10,15,20].map(n=><option key={n} value={n}>{n} Questions</option>)}
                  </select>
                </div>
              )}
              {tab==='explain' && <textarea className="tarea" placeholder="What concept do you want explained? (e.g. How does photosynthesis work?)" value={f.concept} onChange={e=>set('concept',e.target.value)}/>}
              <div style={{marginTop:14,display:'flex',gap:9}}>
                <button onClick={run} disabled={loading} className="btn btn-accent" style={{flex:1,justifyContent:'center'}}>
                  {loading?<><div className="pulse"><span/><span/><span/></div> Generating...</>:<><Send size={14}/> Generate</>}
                </button>
                {result&&<button onClick={()=>setResult('')} className="btn btn-outline"><RotateCcw size={13}/></button>}
              </div>
            </div>
            {result&&<motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.3}}><div className="rbox"><ReactMarkdown>{result}</ReactMarkdown></div></motion.div>}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
