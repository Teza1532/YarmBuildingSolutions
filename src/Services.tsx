import { Link } from 'react-router-dom'

const services = [
  {
    title: "Extensions",
    desc: "Single-storey, two-storey, rear, side and wrap-around extensions. From foundations to finish, we create beautiful living spaces that add real value to your home.",
    pic: "/images/SinglestoreyExtension.jpg",
    alt: "Single-storey rear extension with roof lanterns and bi-fold doors",
    link: "/extensions-teesside",
  },
  {
    title: "Kitchens",
    desc: "Full kitchen renovations and kitchen extensions. We design and build stunning kitchen spaces with premium finishes, from layout planning to final installation.",
    pic: "/images/KitchenExtension.jpg",
    alt: "Kitchen extension with French doors and feature parapet",
    link: "/contact",
  },
  {
    title: "Bathrooms",
    desc: "Complete bathroom fitting and refurbishment. From modern ensuites to family bathrooms, we handle plumbing, tiling, electrics and everything in between.",
    pic: "/images/Bathroom/bathroom-sink-after.png",
    alt: "Modern bathroom renovation with new sink and fixtures",
    link: "/contact",
  },
  {
    title: "Orangeries",
    desc: "Light-filled living spaces with warm roof options, roof lanterns and integrated lighting. A stunning alternative to traditional conservatories.",
    pic: "/images/twostoryexstension.jpg",
    alt: "Property transformation with extension and rendered finish",
    link: "/contact",
  },
  {
    title: "Bi-Fold Doors",
    desc: "Transform your living space with bi-fold or French doors. Create seamless indoor-outdoor flow and flood your home with natural light.",
    pic: "/images/kitchenConvert.jpg",
    alt: "Bi-fold doors installed as part of a rear extension",
    link: "/contact",
  },
  {
    title: "Renovations",
    desc: "Full property renovations, garage conversions, loft conversions, roofing, repairs and maintenance. No job too big or too small.",
    pic: "/images/Extension.png",
    alt: "Complete property renovation and extension",
    link: "/local-builders",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#505052]">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-brand-gold">Services</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            From extensions and kitchens to full renovations — we deliver quality building work across Yarm, Middlesbrough and Teesside.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.link}
              className="group rounded-2xl bg-slate-950/40 border border-white/10 overflow-hidden hover:border-brand-gold/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.pic}
                  alt={s.alt}
                  loading="lazy"
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-3 left-4 text-xl font-bold text-white">{s.title}</h3>
              </div>
              <div className="p-5">
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-brand-gold text-sm font-medium group-hover:gap-2 transition-all">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
