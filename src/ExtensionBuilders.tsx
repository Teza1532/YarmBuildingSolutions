import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function ExtensionBuilders() {
  return (
    <>
      <Helmet>
        <title>Extension Builders Teesside | House Extensions | Yarm Building Solutions</title>
        <meta name="description" content="Expert extension builders in Teesside. From major builds to smaller extensions, refurbishments and maintenance. Kitchen extensions, loft conversions, bathrooms & more." />
        <meta name="keywords" content="extension builders Teesside, house extension builders, kitchen extension, loft conversion, bathroom refurbishment, extension builders Yarm, extension builders Middlesbrough" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/extension-builders" />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-brand-gold">Extension Builders</span> in Teesside
          </h1>
          <p className="text-brand-gold font-medium mb-8">From major builds to minor extensions — we take pride in every job</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                As experienced extension builders in Teesside, we handle everything from major two-storey builds to smaller single-storey rear extensions. We take pride in every job and are happy to share our experience to make your project our next success.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                A kitchen or bathroom refurbishment can add huge value to your property. External improvements such as a porch, garage conversion or extension will add valuable space and greatly improve the appearance of your home. We're happy to discuss which areas of your home would benefit most from modernisation, whatever your budget.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Beyond extensions, we've completed loft conversions, kitchens, bathrooms, roofing, patios and much more. We also offer maintenance services for repair works, general joinery, plumbing, electrical, roofing, drainage and beyond.
              </p>
            </div>
            <div>
              <img
                src="/images/SinglestoreyExtension.jpg"
                alt="Single-storey rear extension with bi-fold doors and roof lanterns"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <div className="bg-slate-950/40 border border-brand-gold/30 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Planning an Extension?</h2>
            <p className="text-slate-400 mb-6">We'd love to help. Get a free quote or take a look at our recent projects.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-brand-gold text-slate-900 rounded-full px-8 py-3 font-semibold shadow-soft hover:-translate-y-0.5 transition-all">
                Request a Quote
              </Link>
              <Link to="/gallery" className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 border border-white/20 hover:border-brand-gold text-white transition">
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
