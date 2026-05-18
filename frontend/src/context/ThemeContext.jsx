import { createContext, useContext, useState, useEffect } from 'react'
const Ctx = createContext()
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const s = localStorage.getItem('fn-theme')
    return s ? s === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('fn-theme', isDark ? 'dark' : 'light')
  }, [isDark])
  return <Ctx.Provider value={{ isDark, toggle: () => setIsDark(p => !p) }}>{children}</Ctx.Provider>
}
export const useTheme = () => useContext(Ctx)
