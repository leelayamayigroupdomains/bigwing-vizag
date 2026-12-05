import { Link } from 'react-router-dom';
import type { Motorcycle } from '../data/motorcycles';

export default function MotorcycleCard({ motorcycle, onPriceClick }: { motorcycle: Motorcycle; onPriceClick?: (m: Motorcycle) => void }) {
  return (
    <Link
      to={`/motorcycles/${motorcycle.id}`}
      className="group block"
    >
      <div className="relative overflow-hidden bg-charcoal-light aspect-[4/3]">
        <img
          src={motorcycle.thumbnail}
          alt={motorcycle.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 image-overlay" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="text-honda-red text-xs font-semibold tracking-[0.2em] uppercase mb-2 block">
            {motorcycle.category}
          </span>
          <h3 className="text-white text-xl font-bold tracking-tight mb-1">
            {motorcycle.name}
          </h3>
          <p className="text-white/50 text-sm">{motorcycle.tagline}</p>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-col">
            <span className="text-white/40 text-xs uppercase tracking-wider">
              Ex-Showroom
            </span>
            <span className="text-white text-sm font-medium">
              {motorcycle.priceRange}
            </span>
          </div>
          {motorcycle.onRoadPriceRange && onPriceClick ? (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onPriceClick(motorcycle);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  onPriceClick(motorcycle);
                }
              }}
              className="flex flex-col cursor-pointer hover:text-honda-red transition-colors focus:outline-none"
            >
              <span className="text-honda-red text-xs uppercase tracking-wider">
                On-Road Price
              </span>
              <span className="text-white text-sm font-bold">
                {motorcycle.onRoadPriceRange}
              </span>
            </span>
          ) : null}
        </div>
        <span className="text-white text-sm font-medium tracking-wide flex items-center gap-2 whitespace-nowrap shrink-0">
          Explore
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
      </div>
    </Link>
  );
}