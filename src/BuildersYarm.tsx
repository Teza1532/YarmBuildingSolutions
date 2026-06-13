import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function BuildersYarm() {
  return (
    <>
      <Helmet>
        <title>Builders in Yarm | Yarm Builders | Yarm Building Solutions</title>
        <meta name="description" content="Local builders in Yarm with 20+ years experience. Extensions, kitchens, bathrooms, orangeries & bi-fold doors. Your trusted Yarm building firm. Free quotes." />
        <meta name="keywords" content="builders Yarm, Yarm builders, building work Yarm, house extensions Yarm, local builders Yarm, kitchen extensions Yarm, bathroom renovation Yarm, builders near me Yarm" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/builders-yarm" />
        <meta property="og:title" content="Builders in Yarm | Yarm Building Solutions" />
        <meta property="og:description" content="Your local builders in Yarm. Extensions, kitchens, bathrooms & more. 20+ years experience. Free quotes." />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Your Local <span className="text-brand-gold">Builders in Yarm</span>
          </h1>
          <p className="text-brand-gold font-medium mb-8">Yarm's most trusted building firm</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                As Yarm's own building firm, we're proud to have been transforming homes across the town and surrounding villages for over two decades. From the High Street to the estates, we've built a reputation as Yarm's go-to builders for quality extensions, renovations and new builds.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Living and working in Yarm means we understand the character of local properties — from period homes needing sympathetic extensions to modern estates looking for contemporary open-plan living. We bring this local knowledge to every project, ensuring your build complements your home and adds real value.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Our team of experienced tradesmen take pride in every job, whether it's a rear kitchen extension, a full bathroom renovation, or a two-storey side extension. We work cleanly, communicate clearly, and always deliver on our promises.
              </p>
            </div>
            <div>
              <img
                src="/images/SinglestoreyExtension.jpg"
                alt="Single-storey rear extension with bi-fold doors completed in Yarm"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">What We Offer in Yarm</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {[
              "Single & Two-Storey Extensions",
              "Rear & Side Extensions",
              "Kitchen Extensions & Refits",
              "Bathroom Renovations",
              "Orangeries with Roof Lanterns",
              "Bi-Fold & French Door Fitting",
              "Garage & Loft Conversions",
              "Full Property Renovations",
              "Planning & Building Regulations",
              "General Repairs & Maintenance",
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
            <h2 className="text-2xl font-bold text-white mb-3">Planning a Project in Yarm?</h2>
            <p className="text-slate-400 mb-6">We'd love to hear about it. Get in touch for a free, no-obligation quote.</p>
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
