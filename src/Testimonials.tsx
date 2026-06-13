import { useState } from 'react'

const testimonials = [
  {
    name: "Sarah & James T.",
    location: "Yarm",
    project: "Single-Storey Rear Extension",
    text: "We couldn't be happier with our new kitchen extension. From the first meeting to handover, the team were professional, tidy and genuinely cared about getting every detail right. The bi-fold doors have completely transformed how we use the garden. Would recommend to anyone.",
    rating: 5,
  },
  {
    name: "Mark D.",
    location: "Ingleby Barwick",
    project: "Two-Storey Side Extension",
    text: "Brilliant job from start to finish. They helped us through planning, kept us updated every step of the way and finished on time. The quality of the brickwork and rendering is outstanding. Several neighbours have asked for their details since!",
    rating: 5,
  },
  {
    name: "Claire W.",
    location: "Eaglescliffe",
    project: "Full Kitchen & Bathroom Renovation",
    text: "We had our kitchen and bathroom completely ripped out and redone. The difference is unbelievable. They were respectful of our home, cleaned up every day and the finish is better than we imagined. Excellent value for money too.",
    rating: 5,
  },
  {
    name: "David & Helen R.",
    location: "Middlesbrough",
    project: "Orangery with Roof Lantern",
    text: "Our orangery is the best room in the house now. The roof lantern floods it with light and it's warm even in winter. The lads were great — nothing was too much trouble. We've already recommended them to two friends.",
    rating: 5,
  },
  {
    name: "Paul S.",
    location: "Stockton-on-Tees",
    project: "Garage Conversion & Loft",
    text: "Had our garage converted and a loft conversion done at the same time. They managed both jobs seamlessly and the standard of work throughout was top notch. Really pleased we went with Yarm Building Solutions.",
    rating: 5,
  },
  {
    name: "Karen & Tom B.",
    location: "Wynyard",
    project: "Rear Extension with Bi-Folds",
    text: "From design through to completion, the whole experience was stress-free. They took care of planning and building regs, and the finished extension is stunning. The bi-fold doors opening onto the patio are exactly what we wanted.",
    rating: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const visibleCount = 3
  const maxStart = testimonials.length - visibleCount

  function prev() {
    setActive(a => Math.max(0, a - 1))
  }

  function next() {
    setActive(a => Math.min(maxStart, a + 1))
  }

  return (
    <section className="py-20 bg-[#2F3338]">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            What Our <span className="text-brand-gold">Customers</span> Say
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what homeowners across Teesside say about working with us.
          </p>
        </div>

        {/* Mobile: single card carousel */}
        <div className="md:hidden">
          <div className="bg-slate-950/40 border border-white/10 rounded-2xl p-6">
            <Stars count={testimonials[active].rating} />
            <p className="mt-4 text-slate-300 italic leading-relaxed">
              "{testimonials[active].text}"
            </p>
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="font-semibold text-white">{testimonials[active].name}</p>
              <p className="text-sm text-brand-gold">{testimonials[active].project}</p>
              <p className="text-sm text-slate-400">{testimonials[active].location}</p>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2.5 h-2.5 rounded-full transition ${i === active ? 'bg-brand-gold scale-125' : 'bg-white/30'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: 3-card view with navigation */}
        <div className="hidden md:block">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.slice(active, active + visibleCount).map((t, i) => (
              <div
                key={active + i}
                className="bg-slate-950/40 border border-white/10 rounded-2xl p-6 hover:border-brand-gold/50 transition-all duration-300"
              >
                <Stars count={t.rating} />
                <p className="mt-4 text-slate-300 italic leading-relaxed text-sm">
                  "{t.text}"
                </p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-brand-gold">{t.project}</p>
                  <p className="text-sm text-slate-400">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              disabled={active === 0}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-brand-gold disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Previous testimonials"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              onClick={next}
              disabled={active >= maxStart}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-brand-gold disabled:opacity-30 disabled:cursor-not-allowed transition"
              aria-label="Next testimonials"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
