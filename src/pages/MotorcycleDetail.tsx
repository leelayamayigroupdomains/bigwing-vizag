import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { getMotorcycleById } from '../data/motorcycles';
import type { PriceBreakdown } from '../data/motorcycles';

function formatInr(n: number): string {
  return n.toLocaleString('en-IN');
}

type ChargeKey =
  | 'exShowroom'
  | 'roadTax'
  | 'regCharges'
  | 'insurance'
  | 'accessories'
  | 'extendedWarranty';

const priceRows: { label: string; key: ChargeKey }[] = [
  { label: 'Ex-Showroom', key: 'exShowroom' },
  { label: 'Road Tax', key: 'roadTax' },
  { label: 'Registration', key: 'regCharges' },
  { label: 'Insurance', key: 'insurance' },
  { label: 'Accessories', key: 'accessories' },
  { label: 'Extended Warranty', key: 'extendedWarranty' },
];

export default function MotorcycleDetail() {
  const { id } = useParams<{ id: string }>();
  const motorcycle = id ? getMotorcycleById(id) : undefined;

  if (!motorcycle) {
    return <Navigate to="/motorcycles" replace />;
  }

  const breakdown: PriceBreakdown[] | undefined = motorcycle.priceBreakdown;

  return (
    <>
      <SEO
        title={`${motorcycle.name} | Honda BigWing Vizag`}
        description={motorcycle.description}
        keywords={`${motorcycle.name}, Honda ${motorcycle.category}, BigWing Vizag, ${motorcycle.tagline}`}
      />

      {/* Hero Image */}
      <section className="relative w-full h-[50vh] md:h-[60vh] bg-charcoal-dark overflow-hidden">
        {/* Full bike image — fits without cropping or zooming */}
        <img
          src={motorcycle.heroImage}
          alt={motorcycle.name}
          className="absolute inset-0 w-full h-full object-contain object-center"
        />
        {/* Bottom fade so text reads well over dark images */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal-dark/60 to-charcoal-dark" />
        {/* Centered bike name over the image */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-2 animate-fade-in">
            {motorcycle.category}
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-2 animate-fade-in-up">
            {motorcycle.name}
          </h1>
          <p className="text-white/70 text-lg font-light tracking-wide animate-fade-in-delay">
            {motorcycle.tagline}
          </p>
        </div>
      </section>

      {/* Description + Specs */}
      <section className="py-20 bg-charcoal-dark">
        <div className="container-premium section-padding">
          {/* Overview */}
          <div className="max-w-3xl mb-14">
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

          {/* Specs & Pricing side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Specifications */}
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

            {/* Pricing */}
            <div>
              <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
                Pricing
              </p>
              {breakdown ? (
                <>
                  {/* Desktop table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left font-medium text-white/50 py-3 pr-4">
                            Charge
                          </th>
                          {breakdown.map((row) => (
                            <th
                              key={row.variant}
                              className="text-right font-semibold text-white py-3 px-3 whitespace-nowrap"
                            >
                              {row.variant}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {priceRows.map((r) => (
                          <tr key={r.key}>
                            <td className="py-3 pr-4 text-white/50">{r.label}</td>
                            {breakdown.map((row) => (
                              <td
                                key={row.variant}
                                className="py-3 px-3 text-right text-white whitespace-nowrap"
                              >
                                Rs. {formatInr(row[r.key])}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t border-white/15">
                          <td className="py-4 pr-4 font-semibold text-white">
                            Total On-Road Price
                          </td>
                          {breakdown.map((row) => (
                            <td
                              key={row.variant}
                              className="py-4 px-3 text-right font-bold text-white whitespace-nowrap"
                            >
                              Rs. {formatInr(row.onRoad)}
                            </td>
                          ))}
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* Mobile stacked variant cards */}
                  <div className="md:hidden space-y-3">
                    {breakdown.map((row) => (
                      <div
                        key={row.variant}
                        className="border border-white/10 rounded-lg overflow-hidden"
                      >
                        <div className="bg-charcoal-light px-4 py-3 border-b border-white/10">
                          <span className="text-white text-sm font-semibold">
                            {row.variant}
                          </span>
                        </div>
                        <div className="divide-y divide-white/5">
                          {priceRows.map((r) => (
                            <div
                              key={r.key}
                              className="px-4 py-2.5 flex justify-between text-sm"
                            >
                              <span className="text-white/50">{r.label}</span>
                              <span className="text-white font-medium">
                                Rs. {formatInr(row[r.key])}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="bg-white/5 px-4 py-3 border-t border-white/10 flex justify-between text-sm font-bold text-white">
                          <span>Total On-Road</span>
                          <span>Rs. {formatInr(row.onRoad)}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-white/30 text-xs mt-6 text-center md:text-left leading-relaxed">
                    *Prices are indicative and may vary. Please contact the dealership for exact on-road pricing.
                  </p>
                </>
              ) : (
                <>
                  <div className="border border-white/10 rounded-lg overflow-hidden">
                    <div className="bg-charcoal-light px-4 py-3 border-b border-white/10">
                      <span className="text-white/50 text-sm">Ex-Showroom Price</span>
                    </div>
                    <div className="px-4 py-4">
                      <p className="text-white text-2xl font-bold">
                        {motorcycle.priceRange}
                      </p>
                      <p className="text-white/30 text-xs mt-1">
                        *Ex-showroom, Visakhapatnam
                      </p>
                    </div>
                  </div>
                  <p className="text-white/30 text-xs mt-3 leading-relaxed">
                    On-road pricing for this model is available on request.
                    Please contact the dealership.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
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