import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Vertical Admissions button */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50">
        <a
          href="https://gtngroupofinstitutions.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center px-3 py-4 text-white text-xs font-bold tracking-wider uppercase shadow-lg hover:opacity-90 transition-opacity"
          style={{
            backgroundColor: '#567A5A',
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            borderRadius: '8px 0 0 8px',
            letterSpacing: '0.1em',
          }}
        >
          Admissions Open
        </a>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{ backgroundColor: '#27442B' }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </>
  )
}
