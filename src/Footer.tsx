import { Link } from 'react-router-dom'

const serviceLinks = [
  { label: "Extensions", to: "/extensions-teesside" },
  { label: "Kitchens", to: "/contact" },
  { label: "Bathrooms", to: "/contact" },
  { label: "Orangeries", to: "/contact" },
  { label: "Bi-Fold Doors", to: "/contact" },
  { label: "Renovations", to: "/local-builders" },
]

const areaLinks = [
  { label: "Builders in Yarm", to: "/builders-yarm" },
  { label: "Builders in Middlesbrough", to: "/builders-middlesbrough" },
  { label: "Builders in Stockton", to: "/builders-stockton" },
  { label: "Extensions Teesside", to: "/extensions-teesside" },
  { label: "Extension Builders", to: "/extension-builders" },
  { label: "Architects Teesside", to: "/architects-teesside" },
]

export default function Footer() {
  return (
    <footer className="bg-[#2F3338] text-slate-400 w-full flex-shrink-0">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/images/ybs-logo-1.png" alt="Yarm Building Solutions Logo" className="h-10 w-auto" />
              <span className="text-brand-gold font-bold text-lg">Yarm Building Solutions</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Trusted local builders in Yarm, Middlesbrough & Teesside. Over 20 years of experience delivering quality extensions, kitchens, bathrooms and more.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.instagram.com/yarmbuildingsolutions/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition"
                aria-label="Follow us on Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm hover:text-brand-gold transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="text-white font-semibold mb-4">Areas We Cover</h3>
            <ul className="space-y-2.5">
              {areaLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm hover:text-brand-gold transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+447795320891" className="text-sm hover:text-brand-gold transition">07795 320891</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">Yarm, Teesside</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">Mon-Fri 8am-6pm</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-5 bg-brand-gold text-slate-900 rounded-full px-6 py-2.5 text-sm font-semibold hover:shadow-lg transition"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">&copy; {new Date().getFullYear()} Yarm Building Solutions. All rights reserved.</p>
          <div className="flex gap-4 text-xs">
            <span>Builders in Yarm, Middlesbrough & Teesside</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
