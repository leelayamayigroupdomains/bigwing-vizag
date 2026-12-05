import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { siteConfig } from '../data/siteConfig';

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Honda BigWing Vizag"
        description="Honda BigWing Vizag is your premium motorcycle dealership in Visakhapatnam. Discover our story, our passion for motorcycling, and our commitment to customer experience."
        keywords="Honda BigWing Vizag, about us, motorcycle dealership Visakhapatnam, premium Honda dealer"
      />

      {/* Header */}
      <section className="pt-32 pb-16 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Our Story
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-4">
            About BigWing Vizag
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding">
          <div className="max-w-3xl">
            <p className="text-white/70 text-xl md:text-2xl font-light leading-relaxed mb-8">
              BigWing Vizag was established in <span className="text-white font-medium">November 2020</span> by{' '}
              <span className="text-white font-medium">Leelamayi Automobiles</span>, bringing Honda's premium motorcycling
              experience to Visakhapatnam. The dealership is operated as{' '}
              <span className="text-white font-medium">{siteConfig.dealerName}</span>, an authorised Honda BigWing
              dealership.
            </p>
            <p className="text-white/50 text-lg leading-relaxed mb-6">
              At Honda BigWing Vizag, we believe motorcycling is more than transportation. It is a passion, a lifestyle, and an expression of freedom.
            </p>
            <p className="text-white/50 text-lg leading-relaxed mb-6">
              As an authorized Honda premium dealership in Visakhapatnam, we are dedicated to bringing the finest motorcycles to riders who demand excellence. From the agile CB300R to the versatile Transalp, every machine in our lineup represents the pinnacle of Japanese engineering.
            </p>
            <p className="text-white/50 text-lg leading-relaxed">
              Our commitment extends beyond sales. We provide comprehensive after-sales support, genuine parts, and expert service to ensure your riding experience remains exceptional for years to come.
            </p>
          </div>
        </div>
      </section>

      {/* Dealership Photos */}
      <section className="py-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Our Showroom
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-12">
            Experience the Space
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-light">
              <img
                src="/showroom/showroomfront.png"
                alt="BigWing Vizag Showroom"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-light">
              <img
                src="/showroom/displayarea.jpeg"
                alt="Motorcycle Display Area"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-light">
              <img
                src="/showroom/premiummotorcycledisplayarea.jpeg"
                alt="Premium Motorcycle on Display"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-light">
              <img
                src="/showroom/customerlongue.jpeg"
                alt="Customer Lounge"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-white text-lg font-semibold mb-3">Passion</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                We are riders ourselves. Every recommendation we make comes from genuine experience and love for motorcycling.
              </p>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold mb-3">Expertise</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Our team brings decades of combined experience in premium motorcycles, ensuring you receive informed, honest guidance.
              </p>
            </div>
            <div>
              <h3 className="text-white text-lg font-semibold mb-3">Care</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                From your first test ride to years of ownership, we are committed to delivering an experience as premium as the machines we sell.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding text-center">
          <h2 className="text-white text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Visit Us Today
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto mb-8">
            Come experience the BigWing difference. Your premium motorcycling journey starts here.
          </p>
          <Link to="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}