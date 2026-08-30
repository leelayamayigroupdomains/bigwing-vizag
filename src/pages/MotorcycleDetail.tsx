import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { getMotorcycleById } from '../data/motorcycles';

export default function MotorcycleDetail() {
  const { id } = useParams<{ id: string }>();
  const motorcycle = id ? getMotorcycleById(id) : undefined;

  if (!motorcycle) {
    return <Navigate to="/motorcycles" replace />;
  }

  return (
    <>
      <SEO
        title={`${motorcycle.name} | Honda BigWing Vizag`}
        description={motorcycle.description}
        keywords={`${motorcycle.name}, Honda ${motorcycle.category}, BigWing Vizag, ${motorcycle.tagline}`}
      />

      {/* Hero Image */}
      <section className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={motorcycle.heroImage}
            alt={motorcycle.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-end pb-16 text-center px-6">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-3 animate-fade-in">
            {motorcycle.category}
          </p>
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-2 animate-fade-in-up">
            {motorcycle.name}
          </h1>
          <p className="text-white/60 text-lg font-light tracking-wide animate-fade-in-delay">
            {motorcycle.tagline}
          </p>
        </div>
      </section>

      {/* Description + Specs */}
      <section className="py-20 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Description */}
            <div>
              <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
                Overview
              </p>
              <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-6">
                Engineered for Excellence
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                {motorcycle.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">
                  Book a Test Ride
                </Link>
                <Link to="/motorcycles" className="btn-ghost">
                  View All Models
                </Link>
              </div>
            </div>

            {/* Specs */}
            <div>
              <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
                Specifications
              </p>
              <div className="divide-y divide-white/5">
                {motorcycle.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between py-4">
                    <span className="text-white/50 text-sm tracking-wide">{spec.label}</span>
                    <span className="text-white text-sm font-medium text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <span className="text-white/50 text-sm tracking-wide">Ex-showroom Price</span>
                <p className="text-white text-2xl font-bold mt-1">{motorcycle.priceRange}</p>
                <p className="text-white/30 text-xs mt-1">*Ex-showroom, Visakhapatnam</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Gallery
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-12">
            {motorcycle.name} in Detail
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {motorcycle.gallery.map((image, index) => (
              <div
                key={index}
                className={`relative overflow-hidden bg-charcoal-light ${
                  index === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={image}
                  alt={`${motorcycle.name} - ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding text-center">
          <h2 className="text-white text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Ready to Ride?
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto mb-8">
            Book a test ride and experience the {motorcycle.name} for yourself.
          </p>
          <Link to="/contact" className="btn-primary">
            Book a Test Ride
          </Link>
        </div>
      </section>
    </>
  );
}