import { useState } from 'react'
import { Helmet } from 'react-helmet-async'

const faqs = [
  {
    q: "How much does a house extension cost in Teesside?",
    a: "Extension costs vary depending on size, spec and complexity. A single-storey rear extension typically starts from around £30,000-£50,000, while a two-storey extension can range from £50,000-£90,000+. We provide detailed, transparent quotes after a free site visit so there are no surprises.",
  },
  {
    q: "Do I need planning permission for an extension?",
    a: "Many single-storey rear extensions fall under Permitted Development and don't need planning permission. However, it depends on the size, position and your property type. We handle the planning process for you and will advise whether a full application is needed.",
  },
  {
    q: "How long does a typical extension take to build?",
    a: "A standard single-storey extension usually takes 8-12 weeks from breaking ground. Two-storey extensions typically take 12-16 weeks. We'll give you a clear timeline before we start and keep you updated throughout.",
  },
  {
    q: "Do you handle all the trades or do I need to arrange anything?",
    a: "We manage everything. Our team covers all structural work, and we coordinate trusted electricians, plumbers, plasterers and any other specialists needed. You don't need to arrange a thing.",
  },
  {
    q: "What areas do you cover?",
    a: "We're based in Yarm and cover all of Teesside including Middlesbrough, Stockton-on-Tees, Ingleby Barwick, Eaglescliffe, Thornaby, Wynyard, Coulby Newham, Redcar, Normanby, Eston, Guisborough and surrounding areas.",
  },
  {
    q: "Can you help with the design and architecture?",
    a: "Absolutely. We work closely with trusted local architects to develop your ideas into detailed plans. We can take your project from initial concept through design, planning applications and building regulations — right through to completion.",
  },
  {
    q: "Do you offer free quotes?",
    a: "Yes. We offer a completely free, no-obligation site visit and quote. We'll come to your property, discuss your ideas, take measurements and provide a detailed written quotation.",
  },
  {
    q: "Are you insured?",
    a: "Yes, we carry full public liability insurance and all work is covered. We're happy to provide details on request.",
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-white font-medium pr-4 group-hover:text-brand-gold transition">{q}</span>
        <svg
          className={`w-5 h-5 text-brand-gold flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 pb-5' : 'max-h-0'}`}>
        <p className="text-slate-400 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  }

  return (
    <section className="py-20 bg-[#2F3338]">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Frequently Asked <span className="text-brand-gold">Questions</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Everything you need to know about working with us.
          </p>
        </div>
        <div>
          {faqs.map(f => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
