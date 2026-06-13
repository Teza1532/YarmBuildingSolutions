import { Link } from 'react-router-dom'

const steps = [
  {
    num: "01",
    title: "Get in Touch",
    desc: "Give us a call or fill in our contact form. Tell us about your project and we'll arrange a convenient time to visit.",
  },
  {
    num: "02",
    title: "Free Site Visit & Quote",
    desc: "We'll come to your property, discuss your ideas, take measurements and provide a detailed, no-obligation quote.",
  },
  {
    num: "03",
    title: "Design & Planning",
    desc: "We work with trusted local architects to draw up plans, handle planning applications and make sure building regulations are covered.",
  },
  {
    num: "04",
    title: "Build & Handover",
    desc: "Our experienced team gets to work. We keep you updated throughout and won't leave until you're completely satisfied with the result.",
  },
]

export default function Process() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            How It <span className="text-brand-gold">Works</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            From first call to finished project — we make the whole process simple and stress-free.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-40px)] h-px bg-gradient-to-r from-brand-gold/40 to-transparent" />
              )}
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-gold/10 border-2 border-brand-gold text-brand-gold text-xl font-bold mb-4">
                  {s.num}
                </div>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/contact"
            className="inline-block bg-brand-gold text-slate-900 rounded-full px-8 py-3.5 font-semibold shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            Start Your Project
          </Link>
          <p className="mt-3 text-sm text-slate-500">No obligation. No pressure. Just honest advice.</p>
        </div>
      </div>
    </section>
  )
}
