import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Customer Satisfaction" },
]

export default function Hero() {
  return (
    <section
      className="relative pt-20"
      style={{
        backgroundImage: "url('/images/KitchenExtension.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Helmet>
        <title>Yarm Building Solutions | Trusted Builders in Yarm, Middlesbrough & Teesside</title>
        <meta name="description" content="Quality building work across Yarm, Middlesbrough & Teesside. Specialists in extensions, kitchens, bathrooms, orangeries & bi-fold installations. 20+ years experience. Free quotes." />
        <meta name="keywords" content="builders Yarm, builders Middlesbrough, building work Middlesbrough, Yarm builders, Boro builders, extensions Teesside, kitchen extensions, bathroom renovations, orangeries, bi-fold doors, local builders Teesside, Stockton builders" />
      </Helmet>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#505052]"></div>
      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-36 z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
            <span className="text-brand-gold text-sm font-medium">Trusted builders across Teesside</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
            Quality Building Work in{' '}
            <span className="text-brand-gold">Yarm</span>,{' '}
            <span className="text-brand-gold">Middlesbrough</span>{' '}
            & Teesside
          </h1>
          <p className="mt-6 text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl">
            Specialists in <span className="text-brand-gold font-medium">extensions</span>, kitchens, bathrooms, orangeries & bi-fold installations. Over 20 years of experience transforming homes across Teesside.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-brand-gold text-slate-900 rounded-full px-8 py-3.5 font-semibold shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 text-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+447795320891"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 border border-white/20 hover:border-brand-gold text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              07795 320891
            </a>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 border border-white/20 hover:border-brand-gold text-white transition-all duration-300 hover:-translate-y-0.5"
            >
              See Our Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-brand-gold">{s.value}</div>
              <div className="mt-1 text-xs md:text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
