import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function LocalBuilders() {
  return (
    <>
      <Helmet>
        <title>Local Builders in Teesside | Yarm Building Solutions</title>
        <meta name="description" content="Highly qualified local builders with 20+ years experience. New builds, commercial, industrial, domestic projects and more across Yarm, Middlesbrough & Teesside." />
        <meta name="keywords" content="local builders Teesside, local builders Yarm, builders near me, qualified builders, commercial builders Teesside, domestic builders, new build contractors" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/local-builders" />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Your <span className="text-brand-gold">Local Builders</span> in Teesside
          </h1>
          <p className="text-brand-gold font-medium mb-8">Over 20 years of building expertise across the region</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                Our core team of highly qualified professionals brings over 20 years of hands-on building experience, supported by bespoke project teams and trusted specialists for every job.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                We offer new build services for commercial, industrial and domestic properties. We can take your project from initial concepts through design stages, working with architects and planners, costing, laying foundations, and all aspects of construction including decoration.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Any specialists that we sub-contract are always expected to meet the same high standards we set for ourselves. From warehouses and shop interiors to domestic extensions, kitchens and bathrooms — every diverse project adds to our breadth of knowledge.
              </p>
            </div>
            <div>
              <img
                src="/images/twostoryexstension.jpg"
                alt="Two-storey extension completed by local builders in Teesside"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <div className="bg-slate-950/40 border border-brand-gold/30 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Need Local Builders You Can Trust?</h2>
            <p className="text-slate-400 mb-6">Get in touch for a free, no-obligation quote on your project.</p>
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
