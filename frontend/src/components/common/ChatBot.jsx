import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, RotateCcw } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import Logo from './Logo'
import { chatAPI } from '../../services/api'

const LANG_MAP = { EN: 'en', UR: 'ur', AR: 'ar' }
const tips = ['Help me write my CV','Explain labor laws in Pakistan','Check my symptoms','Find software engineering jobs']

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState('EN')
  const [msgs, setMsgs] = useState([{ role: 'assistant', content: 'Hello! I am your Faraz Nexus AI. Ask me anything about careers, health, legal rights, business or study. I reply in English, Urdu or Arabic based on your language selection.' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bot = useRef(null)

  useEffect(() => { bot.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])

  const send = async (txt) => {
    const m = txt || input.trim()
    if (!m || loading) return
    setInput('')
    const upd = [...msgs, { role: 'user', content: m }]
    setMsgs(upd)
    setLoading(true)
    try {
      const res = await chatAPI.send({ messages: upd.map(x => ({ role: x.role, content: x.content })), language: LANG_MAP[lang] })
      setMsgs([...upd, { role: 'assistant', content: res.data.response }])
    } catch {
      setMsgs([...upd, { role: 'assistant', content: 'Error: Please check your GROQ_API_KEY in backend .env and try again.' }])
    }
    setLoading(false)
  }

  return (
    <>
      <motion.button onClick={() => setOpen(p => !p)} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
        style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 200, width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(135deg,var(--accent),#7c3aed)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px var(--aglow)' }}>
        {open ? <X size={20} color="#fff" /> : <MessageCircle size={20} color="#fff" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, scale: .92, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .92, y: 16 }} transition={{ duration: .2 }}
            style={{ position: 'fixed', bottom: 88, right: 24, zIndex: 200, width: 360, height: 500, borderRadius: 20, background: 'var(--surface)', border: '1px solid var(--border)', boxShadow: 'var(--shl)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

            <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Logo size={30} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', fontFamily: 'Bricolage Grotesque' }}>Faraz Nexus AI</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Always online, always free</div>
              </div>
              <div style={{ display: 'flex', background: 'var(--bg2)', borderRadius: 8, padding: 2, gap: 1, border: '1px solid var(--border)' }}>
                {['EN','UR','AR'].map(l => (
                  <button key={l} onClick={() => setLang(l)} style={{ padding: '3px 8px', borderRadius: 6, fontSize: 10, fontWeight: 700, background: lang === l ? 'var(--surface)' : 'transparent', color: lang === l ? 'var(--text)' : 'var(--text3)', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans' }}>{l}</button>
                ))}
              </div>
              <button onClick={() => setMsgs([{ role: 'assistant', content: 'Chat cleared. How can I help?' }])} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 4 }}>
                <RotateCcw size={13} color="var(--text3)" />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '84%', padding: '10px 13px', borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: m.role === 'user' ? 'var(--accent)' : 'var(--bg2)', color: m.role === 'user' ? '#fff' : 'var(--text2)', fontSize: 13, lineHeight: 1.6, border: m.role === 'assistant' ? '1px solid var(--border)' : 'none' }}>
                    {m.role === 'assistant' ? <ReactMarkdown>{m.content}</ReactMarkdown> : m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ padding: '12px 16px', background: 'var(--bg2)', borderRadius: '14px 14px 14px 4px', border: '1px solid var(--border)' }}>
                    <div className="pulse"><span/><span/><span/></div>
                  </div>
                </div>
              )}
              {msgs.length === 1 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 4 }}>
                  {tips.map(t => (
                    <button key={t} onClick={() => send(t)} style={{ textAlign: 'left', padding: '8px 11px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 9, fontSize: 12, color: 'var(--text2)', cursor: 'pointer', fontFamily: 'DM Sans', transition: 'all .15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'var(--bg2)'}>{t}</button>
                  ))}
                </div>
              )}
              <div ref={bot} />
            </div>

            <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', gap: 7 }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask anything..." style={{ flex: 1, background: 'var(--bg2)', border: '1.5px solid var(--border)', borderRadius: 10, padding: '9px 12px', fontSize: 13, color: 'var(--text)', outline: 'none', fontFamily: 'DM Sans' }}
                onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px var(--alight)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }} />
              <button onClick={() => send()} disabled={loading || !input.trim()} style={{ width: 36, height: 36, borderRadius: 9, background: input.trim() ? 'var(--accent)' : 'var(--bg2)', border: 'none', cursor: input.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s', flexShrink: 0 }}>
                <Send size={14} color={input.trim() ? '#fff' : 'var(--text3)'} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
