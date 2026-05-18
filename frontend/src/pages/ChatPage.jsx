import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, RotateCcw, Sparkles, Bot, User } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { chatAPI } from '../services/api'

const suggestions = [
  'Help me write a professional cover letter',
  'Explain labor laws in Pakistan in simple words',
  'I have a headache and mild fever, what should I do?',
  'How do I start a business in UAE?',
  'Write a LinkedIn summary for a software engineer',
  'What are my rights as an employee in Pakistan?',
]

export default function ChatPage() {
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hello! I am your Faraz Nexus AI assistant. I can help you with careers, health, legal questions, business strategy, study guides and much more. What do you need help with today?' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [lang, setLang] = useState('en')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return
    setInput('')
    const updated = [...messages, { role: 'user', content: msg }]
    setMessages(updated)
    setLoading(true)
    try {
      const res = await chatAPI.send({ messages: updated.map(m => ({ role: m.role, content: m.content })), language: lang })
      setMessages([...updated, { role: 'assistant', content: res.data.response }])
    } catch {
      setMessages([...updated, { role: 'assistant', content: 'Something went wrong. Please check your API key in the backend .env file and try again.' }])
    }
    setLoading(false)
    inputRef.current?.focus()
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', paddingTop: 64 }}>
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--accent), #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={16} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: 'Bricolage Grotesque', fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>Faraz Nexus AI</div>
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>Always online, always free</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'flex', background: 'var(--bg2)', borderRadius: 10, padding: 3, gap: 2, border: '1px solid var(--border)' }}>
            {[['en', 'EN'], ['ur', 'UR'], ['ar', 'AR']].map(([code, label]) => (
              <button key={code} onClick={() => setLang(code)} style={{ padding: '5px 12px', borderRadius: 7, fontSize: 12, fontWeight: 700, background: lang === code ? 'var(--surface)' : 'transparent', color: lang === code ? 'var(--text)' : 'var(--text3)', border: lang === code ? '1px solid var(--border)' : '1px solid transparent', cursor: 'pointer', fontFamily: 'DM Sans', boxShadow: lang === code ? 'var(--shadow)' : 'none', transition: 'all 0.15s' }}>{label}</button>
            ))}
          </div>
          <button onClick={() => setMessages([{ role: 'assistant', content: 'Chat cleared. How can I help you?' }])} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 9, background: 'var(--bg2)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: 13, color: 'var(--text2)', fontFamily: 'DM Sans', fontWeight: 500 }}>
            <RotateCcw size={13} /> New Chat
          </button>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 0' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {messages.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} style={{ display: 'flex', gap: 12, justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'flex-start' }}>
              {m.role === 'assistant' && (
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <Sparkles size={13} color="#fff" />
                </div>
              )}
              <div style={{ maxWidth: '78%', padding: '12px 16px', borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: m.role === 'user' ? 'var(--text)' : 'var(--bg2)', color: m.role === 'user' ? 'var(--bg)' : 'var(--text2)', fontSize: 15, lineHeight: 1.65, border: m.role === 'assistant' ? '1px solid var(--border)' : 'none' }}>
                {m.role === 'assistant' ? <ReactMarkdown>{m.content}</ReactMarkdown> : m.content}
              </div>
              {m.role === 'user' && (
                <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <User size={13} color="var(--text2)" />
                </div>
              )}
            </motion.div>
          ))}
          {loading && (
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: 'linear-gradient(135deg, var(--accent), #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Sparkles size={13} color="#fff" />
              </div>
              <div style={{ padding: '14px 18px', background: 'var(--bg2)', borderRadius: '16px 16px 16px 4px', border: '1px solid var(--border)' }}>
                <div className="pulse"><span/><span/><span/></div>
              </div>
            </div>
          )}
          {messages.length === 1 && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>Try asking...</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 8 }}>
                {suggestions.map(s => (
                  <button key={s} onClick={() => send(s)} style={{ textAlign: 'left', padding: '10px 14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 13, color: 'var(--text2)', cursor: 'pointer', fontFamily: 'DM Sans', lineHeight: 1.5, transition: 'all 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg2)'; e.currentTarget.style.borderColor = 'var(--border2)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface)'; e.currentTarget.style.borderColor = 'var(--border)' }}
                  >{s}</button>
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '16px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', gap: 10 }}>
          <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()} placeholder="Ask anything in English, Urdu or Arabic..." style={{ flex: 1, background: 'var(--bg2)', border: '1.5px solid var(--border)', borderRadius: 12, padding: '12px 16px', fontSize: 15, color: 'var(--text)', outline: 'none', fontFamily: 'DM Sans', transition: 'all 0.2s' }}
            onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px var(--alight)' }}
            onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
          />
          <button onClick={() => send()} disabled={loading || !input.trim()} style={{ width: 46, height: 46, borderRadius: 12, background: input.trim() ? 'var(--text)' : 'var(--bg2)', border: 'none', cursor: input.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', flexShrink: 0 }}>
            <Send size={16} color={input.trim() ? 'var(--bg)' : 'var(--text3)'} />
          </button>
        </div>
      </div>
    </div>
  )
}
