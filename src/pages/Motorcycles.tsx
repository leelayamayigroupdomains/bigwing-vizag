import SEO from '../components/SEO';
import MotorcycleCard from '../components/MotorcycleCard';
import ComingSoonCard from '../components/ComingSoonCard';
import { motorcycles } from '../data/motorcycles';

export default function Motorcycles() {
  return (
    <>
      <SEO
        title="Motorcycles | Honda BigWing Vizag"
        description="Explore the full range of Honda premium motorcycles at BigWing Vizag. From the CB300R to the Gold Wing, find your perfect ride."
        keywords="Honda motorcycles Vizag, Honda CB300R, Honda CB650R, Honda CBR650R, Honda CB1000R, Honda Africa Twin, Honda Gold Wing"
      />

      {/* Page Header */}
      <section className="pt-32 pb-10 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            The Lineup
          </p>
          <h1 className="text-white text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Motorcycles
          </h1>
          <p className="text-white/50 text-lg max-w-2xl">
            Discover the full range of Honda premium motorcycles. Each machine is crafted to deliver an unparalleled riding experience.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="pt-0 pb-16 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {motorcycles.map((motorcycle) => (
              <MotorcycleCard key={motorcycle.id} motorcycle={motorcycle} />
            ))}
            <ComingSoonCard key="coming-soon-1" />
            <ComingSoonCard key="coming-soon-2" />
          </div>
        </div>
      </section>
    </>
  );
}