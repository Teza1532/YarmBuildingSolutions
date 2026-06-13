import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function ArchitectsTeesside() {
  return (
    <>
      <Helmet>
        <title>Architects Teesside | Design & Build | Yarm Building Solutions</title>
        <meta name="description" content="We work closely with local architects in Teesside to plan, design and deliver your building project. From initial concepts through planning permission to completion." />
        <meta name="keywords" content="architects Teesside, design and build Teesside, architectural services Yarm, planning permission builders, building design Middlesbrough" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/architects-teesside" />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Working with <span className="text-brand-gold">Architects</span> Across Teesside
          </h1>
          <p className="text-brand-gold font-medium mb-8">Design, plan and build — all under one roof</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                We work closely with trusted local architects to develop and plan your ideas from the very beginning. We make sure that all aspects of planning are covered, design challenges are considered and regulations are met.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                We're always happy to offer advice along the way, look for possible savings and suggest alternative solutions. We pride ourselves on combining a flexible approach with attention to detail, always striving to deliver practical, functional and great-looking spaces.
              </p>
              <p className="text-slate-300 leading-relaxed">
                We help our clients visualise and understand each stage of the design and build process. Depending on the scale of the project, we're happy to hold regular meetings to discuss cost implications and ongoing design considerations.
              </p>
            </div>
            <div>
              <img
                src="/images/KitchenExtension.jpg"
                alt="Architect-designed extension with detailed brickwork and parapet"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <div className="bg-slate-950/40 border border-brand-gold/30 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Looking for Builders Who Work with Architects?</h2>
            <p className="text-slate-400 mb-6">Get in touch to discuss your project. We'll help from design through to completion.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-brand-gold text-slate-900 rounded-full px-8 py-3 font-semibold shadow-soft hover:-translate-y-0.5 transition-all">
                Discuss Your Project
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
