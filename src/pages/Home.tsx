import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const mobileImages = [
  '/hero/mobile-hero1.png',
  '/hero/mobile-hero2.png',
  '/hero/mobile-hero3.png',
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mobileImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <SEO
        title="Honda BigWing Vizag | Premium Motorcycle Dealership"
        description="Experience premium motorcycling at Honda BigWing Vizag. Explore the full range of Honda premium motorcycles, book test rides, and discover excellence in service."
        keywords="Honda BigWing Vizag, Honda motorcycles Visakhapatnam, premium bikes Vizag, Honda CB300R, Honda CB650R, Honda Africa Twin, Honda Gold Wing"
      />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Desktop Video (md and up) */}
        <div className="absolute inset-0 hidden md:block">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero/bigwing-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 hero-overlay" />
        </div>

        {/* Mobile Carousel (below md) */}
        <div className="absolute inset-0 md:hidden">
          {mobileImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={img}
                alt={`BigWing Vizag ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 hero-overlay" />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div className="animate-fade-in-up">
            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-2">
              Leela Honda
            </h1>
          </div>
          <div className="animate-fade-in-delay">
            <p className="text-honda-red text-2xl md:text-4xl font-semibold tracking-[0.2em] uppercase mb-4">
              BigWing Vizag
            </p>
          </div>
          <div className="animate-fade-in-delay-2 mt-8">
            <Link to="/motorcycles" className="btn-primary">
              Explore Motorcycles
            </Link>
          </div>
        </div>

        {/* Mobile carousel dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:hidden">
          {mobileImages.map((_, index) => (
            <span
              key={index}
              className={`block w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-honda-red' : 'bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Desktop scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in-delay-2 hidden md:block">
          <div className="w-px h-12 bg-white/30 mx-auto">
            <div className="w-px h-4 bg-white animate-bounce mx-auto" />
          </div>
        </div>
      </section>
    </>
  );
}