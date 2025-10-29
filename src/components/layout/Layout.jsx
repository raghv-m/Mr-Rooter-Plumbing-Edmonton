import { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Breadcrumbs from '../common/Breadcrumbs'

const Layout = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Breadcrumbs />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      
      {/* Dark Mode Toggle - Optional */}
      {/* <button
        onClick={toggleDarkMode}
        className="fixed bottom-24 right-6 z-40 w-12 h-12 bg-slate-800 dark:bg-slate-200 rounded-full shadow-lg flex items-center justify-center transition-colors"
        aria-label="Toggle dark mode"
      >
        {darkMode ? '☀️' : '🌙'}
      </button> */}
    </div>
  )
}

export default Layout

