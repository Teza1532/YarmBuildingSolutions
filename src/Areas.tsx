import { Link } from 'react-router-dom'

const areas = [
  { name: "Yarm", link: "/builders-yarm" },
  { name: "Middlesbrough", link: "/builders-middlesbrough" },
  { name: "Stockton-on-Tees", link: "/builders-stockton" },
  { name: "Ingleby Barwick", link: null },
  { name: "Eaglescliffe", link: null },
  { name: "Thornaby", link: null },
  { name: "Wynyard", link: null },
  { name: "Coulby Newham", link: null },
  { name: "Normanby", link: null },
  { name: "Redcar", link: null },
  { name: "Eston", link: null },
  { name: "Guisborough", link: null },
  { name: "Nunthorpe", link: null },
  { name: "Marton", link: null },
  { name: "Acklam", link: null },
  { name: "Linthorpe", link: null },
]

export default function Areas() {
  return (
    <section id="areas" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">
              Covering <span className="text-brand-gold">Teesside</span> & Beyond
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              We're based in Yarm and proud to serve homeowners across the whole of Teesside. Whether you're in the heart of Middlesbrough, out in Wynyard or anywhere in between, we're your local builders.
            </p>
            <p className="mt-4 text-slate-400 text-sm leading-relaxed">
              Don't see your area listed? We likely still cover it. Give us a call on{' '}
              <a href="tel:+447795320891" className="text-brand-gold hover:underline">07795 320891</a>{' '}
              or <Link to="/contact" className="text-brand-gold hover:underline">get in touch online</Link>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {areas.map(a => {
              const classes = "px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200"
              if (a.link) {
                return (
                  <Link
                    key={a.name}
                    to={a.link}
                    className={`${classes} bg-brand-gold/10 border-brand-gold/30 text-brand-gold hover:bg-brand-gold/20`}
                  >
                    {a.name}
                  </Link>
                )
              }
              return (
                <span
                  key={a.name}
                  className={`${classes} bg-slate-950/40 border-white/15 text-slate-300`}
                >
                  {a.name}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
