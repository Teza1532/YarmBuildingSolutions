import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`w-full py-2 px-4 fixed top-0 left-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#2F3338]/95 backdrop-blur-sm shadow-lg' : 'bg-[#505052]/90 shadow'} flex items-center justify-between`}>
      <Link to="/" className="text-xl md:text-2xl font-bold text-brand-gold flex items-center flex-shrink-0">
        <img src="/images/ybs-logo-1.png" alt="Yarm Building Solutions Logo" className="h-10 w-auto mr-3" />
        <span className="hidden sm:inline">Yarm Building Solutions</span>
        <span className="sm:hidden">YBS</span>
      </Link>

      <div className="flex items-center gap-4">
        <a
          href="tel:+447795320891"
          className="hidden md:inline-flex items-center gap-2 text-brand-gold text-sm font-medium hover:text-white transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          07795 320891
        </a>

        <button
          className="md:hidden text-brand-gold text-3xl focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>

        <ul className={`flex-col md:flex-row md:flex gap-1 text-slate-200 font-medium absolute md:static top-full left-0 w-full md:w-auto bg-[#2F3338]/98 md:bg-transparent transition-all duration-300 ${open ? 'flex' : 'hidden'} md:items-center`}>
          {[
            { to: "/", label: "Home" },
            { to: "/extensions-teesside", label: "Extensions" },
            { to: "/builders-yarm", label: "Builders Yarm" },
            { to: "/builders-middlesbrough", label: "Builders Boro" },
            { to: "/gallery", label: "Gallery" },
            { to: "/contact", label: "Contact" },
          ].map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`block py-3 px-4 rounded-lg transition ${location.pathname === link.to ? 'text-brand-gold' : 'hover:text-brand-gold'}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="md:ml-2 px-4 py-3 md:p-0">
            <Link
              to="/contact"
              className="block md:inline-block bg-brand-gold text-slate-900 rounded-full px-5 py-2 font-semibold text-center hover:shadow-lg transition text-sm"
            >
              Free Quote
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
