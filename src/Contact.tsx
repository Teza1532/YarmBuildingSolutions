import { Helmet } from 'react-helmet-async'

export default function Contact() {
  return (
    <section className="pt-28 pb-20">
      <Helmet>
        <title>Get a Free Quote | Contact Yarm Building Solutions</title>
        <meta name="description" content="Get a free, no-obligation quote from Yarm Building Solutions. Call 07795 320891 or fill in our form. Builders in Yarm, Middlesbrough & Teesside." />
        <meta name="keywords" content="free quote builders Yarm, contact builders Middlesbrough, building quote Teesside, extension quote" />
      </Helmet>
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Get a <span className="text-brand-gold">Free Quote</span>
            </h1>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Tell us about your project and we'll get back to you with a detailed, no-obligation quote. Or give us a call — we're always happy to chat through your ideas.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Call Us</h3>
                  <a href="tel:+447795320891" className="text-brand-gold text-lg font-medium hover:underline">07795 320891</a>
                  <p className="text-sm text-slate-400 mt-1">Mon-Fri 8am-6pm, Sat by appointment</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Based In</h3>
                  <p className="text-slate-300">Yarm, Teesside</p>
                  <p className="text-sm text-slate-400 mt-1">Covering all of Teesside & surrounding areas</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Follow Us</h3>
                  <a href="https://www.instagram.com/yarmbuildingsolutions/" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
                    @yarmbuildingsolutions on Instagram
                  </a>
                  <p className="text-sm text-slate-400 mt-1">See our latest projects and updates</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/40 border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-white mb-6">Send Us Your Details</h2>
            <form
              className="grid gap-4"
              action="https://formspree.io/f/mwpqyrnd"
              method="POST"
            >
              <input type="hidden" name="_redirect" value="https://www.yarmbuildingsolutions.com/" />
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-slate-400 mb-1.5">Name *</label>
                  <input
                    id="name"
                    name="name"
                    className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-gold focus:outline-none transition"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-slate-400 mb-1.5">Email *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-gold focus:outline-none transition"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm text-slate-400 mb-1.5">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-gold focus:outline-none transition"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm text-slate-400 mb-1.5">Service</label>
                <select
                  id="service"
                  name="service"
                  className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-gold focus:outline-none transition"
                >
                  <option>Which service are you interested in?</option>
                  <option>House Extension</option>
                  <option>Kitchen Extension / Renovation</option>
                  <option>Bathroom Renovation</option>
                  <option>Orangery / Garden Room</option>
                  <option>Bi-Fold / French Doors</option>
                  <option>Garage Conversion</option>
                  <option>Loft Conversion</option>
                  <option>Full Renovation</option>
                  <option>Repairs & Maintenance</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="location" className="block text-sm text-slate-400 mb-1.5">Location</label>
                <input
                  id="location"
                  name="location"
                  className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-gold focus:outline-none transition"
                  placeholder="Your area (e.g. Yarm, Middlesbrough)"
                />
              </div>
              <div>
                <label htmlFor="details" className="block text-sm text-slate-400 mb-1.5">Project Details</label>
                <textarea
                  id="details"
                  name="details"
                  className="w-full bg-slate-800/60 border border-white/10 rounded-xl px-4 py-3 min-h-[120px] focus:border-brand-gold focus:outline-none transition"
                  placeholder="Tell us about your project, timeline and any specific requirements..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-brand-gold text-slate-900 rounded-full px-8 py-3.5 font-semibold shadow-soft w-full hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                Send Enquiry
              </button>
              <p className="text-xs text-slate-500 text-center">We aim to respond within 24 hours.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
