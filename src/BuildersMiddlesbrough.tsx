import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function BuildersMiddlesbrough() {
  return (
    <>
      <Helmet>
        <title>Builders in Middlesbrough | Building Work Middlesbrough | Yarm Building Solutions</title>
        <meta name="description" content="Trusted builders in Middlesbrough with 20+ years experience. Extensions, kitchens, bathrooms, orangeries & more. Free quotes. Boro's most recommended building firm." />
        <meta name="keywords" content="builders Middlesbrough, building work Middlesbrough, Boro builders, Middlesbrough extensions, builders near me Middlesbrough, house extensions Middlesbrough, kitchen fitters Middlesbrough, bathroom fitters Middlesbrough" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/builders-middlesbrough" />
        <meta property="og:title" content="Builders in Middlesbrough | Yarm Building Solutions" />
        <meta property="og:description" content="Trusted builders in Middlesbrough. Extensions, kitchens, bathrooms & more. 20+ years experience. Free quotes." />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Trusted <span className="text-brand-gold">Builders in Middlesbrough</span>
          </h1>
          <p className="text-brand-gold font-medium mb-8">Building work across Middlesbrough & Teesside</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                Looking for reliable builders in Middlesbrough? Yarm Building Solutions has been delivering quality building work across Middlesbrough and the wider Teesside area for over 20 years. Whether you're planning a house extension, kitchen renovation, bathroom refit or a complete property transformation, our experienced team has you covered.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                As one of Boro's most trusted building firms, we pride ourselves on honest pricing, clear communication and exceptional craftsmanship. From Linthorpe to Marton, Acklam to Nunthorpe — we've completed projects across every part of Middlesbrough and our reputation speaks for itself.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Every project starts with a free, no-obligation site visit and detailed quote. We handle everything from planning permission and building regulations through to the final finish, so you can relax and watch your home transform.
              </p>
            </div>
            <div>
              <img
                src="/images/twostoryexstension.jpg"
                alt="Two-storey extension completed by Yarm Building Solutions in the Middlesbrough area"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">Our Building Services in Middlesbrough</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {[
              "House Extensions (Single & Two-Storey)",
              "Kitchen Extensions & Renovations",
              "Bathroom Fitting & Refurbishment",
              "Orangeries & Conservatories",
              "Bi-Fold & French Door Installation",
              "Garage Conversions",
              "Loft Conversions",
              "New Builds (Domestic & Commercial)",
              "Property Renovations",
              "Roofing, Drainage & Repairs",
            ].map(s => (
              <div key={s} className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/40 border border-white/10">
                <svg className="w-5 h-5 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-slate-300">{s}</span>
              </div>
            ))}
          </div>

          <div className="bg-slate-950/40 border border-brand-gold/30 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Get a Free Quote for Your Middlesbrough Project</h2>
            <p className="text-slate-400 mb-6">Tell us about your project and we'll arrange a free site visit at a time that suits you.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-brand-gold text-slate-900 rounded-full px-8 py-3 font-semibold shadow-soft hover:-translate-y-0.5 transition-all">
                Request a Quote
              </Link>
              <a href="tel:+447795320891" className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 border border-white/20 hover:border-brand-gold text-white transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                07795 320891
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
