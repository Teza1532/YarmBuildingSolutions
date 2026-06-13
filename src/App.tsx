import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Helmet } from 'react-helmet-async'
import { useEffect } from 'react'
import Nav from './Nav'
import Hero from './Hero'
import Services from './Services'
import Areas from './Areas'
import Gallery from './Gallery'
import Contact from './Contact'
import LocalBuilders from './LocalBuilders'
import ExtensionBuilders from './ExtensionBuilders'
import ArchitectsTeesside from './ArchitectsTeesside'
import Footer from './Footer'
import Testimonials from './Testimonials'
import WhyChooseUs from './WhyChooseUs'
import Process from './Process'
import FAQ from './FAQ'
import CTABanner from './CTABanner'
import BuildersMiddlesbrough from './BuildersMiddlesbrough'
import BuildersYarm from './BuildersYarm'
import ExtensionsTeesside from './ExtensionsTeesside'
import BuildersStockton from './BuildersStockton'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.yarmbuildingsolutions.com/#business",
    "name": "Yarm Building Solutions",
    "url": "https://www.yarmbuildingsolutions.com/",
    "logo": "https://www.yarmbuildingsolutions.com/images/ybs-logo-1.png",
    "description": "Trusted local builders in Yarm, Middlesbrough & Teesside. Specialists in extensions, kitchens, bathrooms, orangeries & bi-fold installations. Over 20 years experience.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Yarm",
      "addressRegion": "Teesside",
      "addressCountry": "GB"
    },
    "telephone": "+44 7795 320891",
    "image": [
      "https://www.yarmbuildingsolutions.com/images/twostoryexstension.jpg",
      "https://www.yarmbuildingsolutions.com/images/SinglestoreyExtension.jpg",
      "https://www.yarmbuildingsolutions.com/images/KitchenExtension.jpg",
      "https://www.yarmbuildingsolutions.com/images/Extension.png"
    ],
    "areaServed": [
      { "@type": "City", "name": "Yarm" },
      { "@type": "City", "name": "Middlesbrough" },
      { "@type": "City", "name": "Stockton-on-Tees" },
      { "@type": "City", "name": "Ingleby Barwick" },
      { "@type": "City", "name": "Eaglescliffe" },
      { "@type": "City", "name": "Thornaby" },
      { "@type": "City", "name": "Wynyard" },
      { "@type": "City", "name": "Redcar" },
      { "@type": "City", "name": "Guisborough" },
      { "@type": "City", "name": "Coulby Newham" },
      { "@type": "City", "name": "Normanby" },
      { "@type": "City", "name": "Eston" }
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Building Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "House Extensions", "description": "Single-storey, two-storey, rear, side and wrap-around extensions across Teesside" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Kitchen Extensions & Renovations", "description": "Full kitchen refits and purpose-built kitchen extensions" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bathroom Renovations", "description": "Complete bathroom fitting and refurbishment" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Orangeries", "description": "Light-filled orangeries with warm roofs and roof lanterns" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bi-Fold Door Installation", "description": "Bi-fold and French door installation for indoor-outdoor living" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Property Renovations", "description": "Full renovations, garage conversions, loft conversions and maintenance" } }
      ]
    },
    "priceRange": "$$",
    "sameAs": [
      "https://www.instagram.com/yarmbuildingsolutions/"
    ]
  }

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        </Helmet>
        <div className="flex flex-col min-h-screen">
          <Nav />
          <div className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <Services />
                    <WhyChooseUs />
                    <Testimonials />
                    <Areas />
                    <Process />
                    <FAQ />
                    <CTABanner />
                  </>
                }
              />
              <Route path="/local-builders" element={<LocalBuilders />} />
              <Route path="/extension-builders" element={<ExtensionBuilders />} />
              <Route path="/architects-teesside" element={<ArchitectsTeesside />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/builders-middlesbrough" element={<BuildersMiddlesbrough />} />
              <Route path="/builders-yarm" element={<BuildersYarm />} />
              <Route path="/extensions-teesside" element={<ExtensionsTeesside />} />
              <Route path="/builders-stockton" element={<BuildersStockton />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  )
}
