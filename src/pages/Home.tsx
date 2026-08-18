import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO
        title="Honda BigWing Vizag | Premium Motorcycle Dealership"
        description="Experience premium motorcycling at Honda BigWing Vizag. Explore the full range of Honda premium motorcycles, book test rides, and discover excellence in service."
        keywords="Honda BigWing Vizag, Honda motorcycles Visakhapatnam, premium bikes Vizag, Honda CB300R, Honda CB650R, Honda Africa Twin, Honda Gold Wing"
      />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/hero-bg.svg"
            alt="Premium motorcycle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div className="animate-fade-in">
            <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
              Honda
            </p>
          </div>
          <div className="animate-fade-in-up">
            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
              BigWing Vizag
            </h1>
          </div>
          <div className="animate-fade-in-delay">
            <p className="text-white/70 text-lg md:text-xl font-light tracking-wide mb-12">
              Premium Motorcycling Experience
            </p>
          </div>
          <div className="animate-fade-in-delay-2 flex flex-col sm:flex-row gap-4">
            <Link to="/motorcycles" className="btn-primary">
              Explore Motorcycles
            </Link>
            <Link to="/contact" className="btn-secondary">
              Book a Test Ride
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in-delay-2">
          <div className="w-px h-12 bg-white/30 mx-auto">
            <div className="w-px h-4 bg-white animate-bounce mx-auto" />
          </div>
        </div>
      </section>
    </>
  );
}