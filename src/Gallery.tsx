import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const projects = [
  {
    category: "Extensions",
    items: [
      { src: "/images/twostoryexstension.jpg", alt: "First-floor side extension with white rendered finish in Teesside", caption: "Two-Storey Side Extension" },
      { src: "/images/SinglestoreyExtension.jpg", alt: "Full-width single-storey rear extension with roof lanterns and bi-fold doors", caption: "Rear Extension with Roof Lanterns" },
      { src: "/images/KitchenExtension.jpg", alt: "Brick rear extension with French doors and feature parapet", caption: "Kitchen Extension with French Doors" },
      { src: "/images/Extension.png", alt: "Completed house extension project in Yarm", caption: "Completed Extension" },
    ],
  },
  {
    category: "Kitchens",
    items: [
      { src: "/images/kitchenConvert.jpg", alt: "Modern kitchen renovation with open-plan layout", caption: "Kitchen Renovation" },
      { src: "/images/Carousel/1.jpg", alt: "Quality kitchen fitting and installation", caption: "Kitchen Project" },
    ],
  },
  {
    category: "Bathrooms",
    items: [
      { src: "/images/Bathroom/bathroom-sink-before.png", alt: "Bathroom before renovation - old sink area", caption: "Bathroom Sink - Before" },
      { src: "/images/Bathroom/bathroom-sink-after.png", alt: "Bathroom after renovation - modern new sink and vanity", caption: "Bathroom Sink - After" },
      { src: "/images/Bathroom/Bathroom-Bath-before.png", alt: "Bathroom before renovation - old bath area", caption: "Bathroom Bath - Before" },
      { src: "/images/Bathroom/bathroom-bath-after.png", alt: "Bathroom after renovation - modern new bath", caption: "Bathroom Bath - After" },
    ],
  },
]

const categories = ["All", ...projects.map(p => p.category)]

export default function Gallery() {
  const [filter, setFilter] = useState("All")
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  const filtered = filter === "All"
    ? projects.flatMap(p => p.items)
    : projects.find(p => p.category === filter)?.items ?? []

  return (
    <section className="pt-28 pb-20">
      <Helmet>
        <title>Our Work | Gallery | Yarm Building Solutions</title>
        <meta name="description" content="See our completed projects across Teesside. Extensions, kitchens, bathrooms and more. Before and after photos of real building work in Yarm, Middlesbrough & Stockton." />
        <meta name="keywords" content="builders gallery Teesside, extension photos, kitchen renovation before after, bathroom before after, building work examples Yarm Middlesbrough" />
      </Helmet>
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-brand-gold">Recent Work</span>
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Take a look at some of our completed projects across Teesside. Every build is finished to the highest standard.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === c
                  ? 'bg-brand-gold text-slate-900'
                  : 'bg-slate-950/40 border border-white/10 text-slate-300 hover:border-brand-gold/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((img, i) => (
            <button
              key={`${filter}-${i}`}
              onClick={() => setLightbox(img)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-950/40"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-medium text-sm">{img.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white transition"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] rounded-lg shadow-2xl"
              onClick={e => e.stopPropagation()}
            />
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-slate-400 mb-4">Like what you see? Let's talk about your project.</p>
          <Link
            to="/contact"
            className="inline-block bg-brand-gold text-slate-900 rounded-full px-8 py-3.5 font-semibold shadow-soft hover:-translate-y-0.5 transition-all"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  )
}
