import { Link } from 'react-router-dom';
import type { Motorcycle } from '../data/motorcycles';

export default function MotorcycleCard({ motorcycle }: { motorcycle: Motorcycle }) {
  return (
    <Link
      to={`/motorcycles/${motorcycle.id}`}
      className="group block"
    >
      <div className="on-dark relative overflow-hidden bg-charcoal-light aspect-[4/3]">
        <img
          src={motorcycle.thumbnail}
          alt={motorcycle.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 image-overlay" />
        <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-sm backdrop-blur-md">
          {motorcycle.category}
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-white text-xl font-bold tracking-tight mb-1">
            {motorcycle.name}
          </h3>
          <p className="text-white/50 text-sm">{motorcycle.tagline}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <span className="text-white/40 text-sm">{motorcycle.priceRange}</span>
        <span className="text-white text-sm font-medium tracking-wide group-hover:text-honda-red transition-colors duration-300 flex items-center gap-2 whitespace-nowrap shrink-0">
          Explore
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
      </div>
    </Link>
  );
}