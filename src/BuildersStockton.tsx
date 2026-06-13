import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function BuildersStockton() {
  return (
    <>
      <Helmet>
        <title>Builders in Stockton-on-Tees | Yarm Building Solutions</title>
        <meta name="description" content="Experienced builders in Stockton-on-Tees. Extensions, kitchens, bathrooms, orangeries & renovations. Free quotes. Trusted across Teesside for 20+ years." />
        <meta name="keywords" content="builders Stockton, builders Stockton-on-Tees, building work Stockton, extensions Stockton, kitchen renovation Stockton, bathroom Stockton, Thornaby builders, Eaglescliffe builders" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/builders-stockton" />
        <meta property="og:title" content="Builders in Stockton-on-Tees | Yarm Building Solutions" />
        <meta property="og:description" content="Experienced builders in Stockton-on-Tees. Extensions, kitchens, bathrooms & more. Free quotes." />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Builders in <span className="text-brand-gold">Stockton-on-Tees</span>
          </h1>
          <p className="text-brand-gold font-medium mb-8">Quality building work across Stockton, Thornaby & Eaglescliffe</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                Based just minutes from Stockton, Yarm Building Solutions is the natural choice for homeowners across Stockton-on-Tees, Thornaby, Eaglescliffe and the surrounding areas. We've been delivering quality building projects across the borough for over 20 years.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Whether you're looking to add an extension, renovate your kitchen or bathroom, convert a garage or loft, or carry out a full property renovation, we bring the same commitment to quality and attention to detail to every job.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Our clients in Stockton consistently praise our transparent pricing, reliable timelines and high standard of finish. We handle everything — from initial design through planning, building regs and construction to final snagging.
              </p>
            </div>
            <div>
              <img
                src="/images/KitchenExtension.jpg"
                alt="Kitchen extension with French doors completed near Stockton-on-Tees"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">Our Services in Stockton-on-Tees</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {[
              "Single & Two-Storey Extensions",
              "Kitchen Extensions & Renovations",
              "Bathroom Fitting & Refurbishment",
              "Orangeries & Garden Rooms",
              "Bi-Fold & French Door Installation",
              "Garage & Loft Conversions",
              "Property Renovations & Refurbs",
              "Commercial & Industrial Projects",
              "Planning & Building Regulations",
              "Maintenance & Repair Work",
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
            <h2 className="text-2xl font-bold text-white mb-3">Got a Project in Stockton?</h2>
            <p className="text-slate-400 mb-6">Let's talk about it. Free site visits and detailed quotes — no obligation, no pressure.</p>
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
