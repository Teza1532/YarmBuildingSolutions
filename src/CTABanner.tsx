import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="py-16 bg-brand-gold">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          Ready to Transform Your Home?
        </h2>
        <p className="mt-4 text-slate-800 text-lg max-w-2xl mx-auto">
          Whether it's an extension, kitchen, bathroom or something else entirely — let's talk about your project. Free quotes, honest advice, no pressure.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-block bg-slate-900 text-white rounded-full px-8 py-3.5 font-semibold hover:bg-slate-800 transition-all duration-300 shadow-lg"
          >
            Get Your Free Quote
          </Link>
          <a
            href="tel:+447795320891"
            className="inline-flex items-center justify-center gap-2 bg-white/20 text-slate-900 rounded-full px-8 py-3.5 font-semibold hover:bg-white/30 transition border border-slate-900/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            07795 320891
          </a>
        </div>
      </div>
    </section>
  )
}
