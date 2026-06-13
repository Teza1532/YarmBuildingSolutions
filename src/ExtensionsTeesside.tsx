import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function ExtensionsTeesside() {
  return (
    <>
      <Helmet>
        <title>Extensions in Teesside | House Extensions Yarm & Middlesbrough | Yarm Building Solutions</title>
        <meta name="description" content="Specialist extension builders across Teesside. Single-storey, two-storey, rear & side extensions in Yarm, Middlesbrough, Stockton & beyond. Free quotes. 20+ years experience." />
        <meta name="keywords" content="extensions Teesside, house extensions Yarm, extensions Middlesbrough, single storey extension, two storey extension, rear extension, side extension, extension builders Teesside, kitchen extension, extension cost Teesside" />
        <link rel="canonical" href="https://www.yarmbuildingsolutions.com/extensions-teesside" />
        <meta property="og:title" content="House Extensions in Teesside | Yarm Building Solutions" />
        <meta property="og:description" content="Specialist extension builders across Teesside. Single & two-storey extensions. Free quotes." />
      </Helmet>
      <section className="pt-28 pb-20 min-h-[60vh]">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            House <span className="text-brand-gold">Extensions</span> Across Teesside
          </h1>
          <p className="text-brand-gold font-medium mb-8">From single-storey to two-storey — we build it all</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-slate-300 leading-relaxed mb-4">
                Thinking about extending your home? A well-designed extension is one of the best investments you can make — adding valuable living space and increasing your property's value. At Yarm Building Solutions, we've been building stunning extensions across Teesside for over 20 years.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Whether you need a single-storey rear extension to create an open-plan kitchen-diner, a two-storey side extension for extra bedrooms, or a wrap-around extension that completely transforms your home, our team has the skills and experience to deliver a beautiful result.
              </p>
              <p className="text-slate-300 leading-relaxed">
                We handle every aspect of your extension project: working with architects on the design, managing planning applications, meeting building regulations, and coordinating all trades from foundations to final decoration.
              </p>
            </div>
            <div className="space-y-4">
              <img
                src="/images/KitchenExtension.jpg"
                alt="Brick rear extension with French doors and landscaped garden in Teesside"
                className="rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">Types of Extensions We Build</h2>
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {[
              {
                title: "Single-Storey Rear Extensions",
                desc: "The most popular choice for creating open-plan kitchen-diners with bi-fold doors to the garden. Perfect for modern family living.",
              },
              {
                title: "Two-Storey Extensions",
                desc: "Double the space with a two-storey side or rear extension. Add bedrooms, bathrooms and living space in one build.",
              },
              {
                title: "Side Return Extensions",
                desc: "Make the most of wasted side space. Ideal for terraced and semi-detached homes looking to widen their kitchen or dining area.",
              },
              {
                title: "Wrap-Around Extensions",
                desc: "Combine a rear and side extension for maximum impact. Creates a dramatic transformation with versatile living space.",
              },
              {
                title: "Kitchen Extensions",
                desc: "Purpose-built extensions designed around your dream kitchen, with roof lanterns, islands and seamless indoor-outdoor flow.",
              },
              {
                title: "Orangeries & Garden Rooms",
                desc: "Light-filled spaces with warm roofs, glazed panels and lanterns. A beautiful alternative to traditional conservatories.",
              },
            ].map(s => (
              <div key={s.title} className="rounded-2xl bg-slate-950/40 border border-white/10 p-6 hover:border-brand-gold/50 transition">
                <h3 className="text-lg font-semibold text-brand-gold mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <img src="/images/twostoryexstension.jpg" alt="Two-storey extension with rendered finish" className="rounded-2xl w-full h-48 object-cover shadow-lg" />
            <img src="/images/KitchenExtension.jpg" alt="Kitchen extension with French doors" className="rounded-2xl w-full h-48 object-cover shadow-lg" />
            <img src="/images/Extension.png" alt="Completed house extension in Teesside" className="rounded-2xl w-full h-48 object-cover shadow-lg" />
          </div>

          <div className="bg-slate-950/40 border border-brand-gold/30 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to Extend Your Home?</h2>
            <p className="text-slate-400 mb-6">Get a free, no-obligation quote for your extension project. We cover Yarm, Middlesbrough, Stockton and all of Teesside.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="bg-brand-gold text-slate-900 rounded-full px-8 py-3 font-semibold shadow-soft hover:-translate-y-0.5 transition-all">
                Get a Free Extension Quote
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
