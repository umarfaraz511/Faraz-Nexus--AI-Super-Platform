import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import ChatBot from './components/common/ChatBot'
import Home from './pages/Home'
import StudentHub from './pages/StudentHub'
import CareerCV from './pages/CareerCV'
import HealthAssistant from './pages/HealthAssistant'
import LegalAdvisor from './pages/LegalAdvisor'
import JobSearch from './pages/JobSearch'
import PortfolioBuilder from './pages/PortfolioBuilder'
import BusinessIntel from './pages/BusinessIntel'
import ChatPage from './pages/ChatPage'

function AppContent() {
  const loc = useLocation()
  const isChat = loc.pathname === '/chat'
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <AnimatePresence mode="wait">
          <Routes location={loc} key={loc.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/student" element={<StudentHub />} />
            <Route path="/career" element={<CareerCV />} />
            <Route path="/health" element={<HealthAssistant />} />
            <Route path="/legal" element={<LegalAdvisor />} />
            <Route path="/jobs" element={<JobSearch />} />
            <Route path="/portfolio" element={<PortfolioBuilder />} />
            <Route path="/business" element={<BusinessIntel />} />
            <Route path="/chat" element={<ChatPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      {!isChat && <Footer />}
      {!isChat && <ChatBot />}
      <Toaster position="top-right" toastOptions={{ style: { background: 'var(--surface)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 12, fontSize: 14, fontFamily: 'DM Sans' } }} />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  )
}
