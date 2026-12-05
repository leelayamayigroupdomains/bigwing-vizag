import { useState } from 'react';
import SEO from '../components/SEO';
import MotorcycleCard from '../components/MotorcycleCard';
import PricingModal from '../components/PricingModal';
import { motorcycles } from '../data/motorcycles';

export default function Motorcycles() {
  const [pricingMotorcycle, setPricingMotorcycle] = useState<typeof motorcycles[number] | null>(null);

  return (
    <>
      <SEO
        title="Motorcycles | Honda BigWing Vizag"
        description="Explore the full range of Honda premium motorcycles at BigWing Vizag. From the CB300R to the Gold Wing, find your perfect ride."
        keywords="Honda motorcycles Vizag, Honda CB300R, Honda CB650R, Honda CBR650R, Honda CB1000R, Honda Africa Twin, Honda Gold Wing"
      />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            The Lineup
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Motorcycles
          </h1>
          <p className="text-white/50 text-lg max-w-2xl">
            Discover the full range of Honda premium motorcycles. Each machine is crafted to deliver an unparalleled riding experience.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {motorcycles.map((motorcycle) => (
              <MotorcycleCard
                key={motorcycle.id}
                motorcycle={motorcycle}
                onPriceClick={setPricingMotorcycle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing floating card (rendered outside any link so backdrop clicks don't navigate) */}
      {pricingMotorcycle && (
        <PricingModal
          motorcycle={pricingMotorcycle}
          onClose={() => setPricingMotorcycle(null)}
        />
      )}
    </>
  );
}