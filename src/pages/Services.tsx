import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { siteConfig } from '../data/siteConfig';

export default function Services() {
  return (
    <>
      <SEO
        title="Services | Honda BigWing Vizag"
        description="Authorized Honda service center in Visakhapatnam. Genuine parts, expert technicians, and premium care for your motorcycle. Book your service today."
        keywords="Honda service center Vizag, BigWing service, motorcycle servicing Visakhapatnam, Honda genuine parts"
      />

      {/* After-Sales Care */}
      <section className="pt-32 pb-10 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <div className="max-w-2xl mb-10">
            <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
              After-Sales Care
            </p>
            <h1 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-4">
              The BigWing Service Promise
            </h1>
            <p className="text-white/50 text-lg">
              Trust your motorcycle to the experts. Genuine parts, factory-trained technicians, and the assurance of authorized Honda service.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Genuine Parts */}
            <div className="group relative border border-white/10 hover:border-honda-red/60 transition-colors duration-300 p-8 bg-charcoal/30">
              <span className="absolute top-6 right-6 text-white/10 text-2xl font-bold tracking-tight">01</span>
              <div className="w-12 h-12 mb-6 flex items-center justify-center border border-honda-red/30 group-hover:border-honda-red transition-colors duration-300">
                <svg className="w-6 h-6 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold mb-3">Genuine Parts</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Only authentic Honda parts and accessories, ensuring your motorcycle performs exactly as engineered.
              </p>
            </div>
            {/* Expert Technicians */}
            <div className="group relative border border-white/10 hover:border-honda-red/60 transition-colors duration-300 p-8 bg-charcoal/30">
              <span className="absolute top-6 right-6 text-white/10 text-2xl font-bold tracking-tight">02</span>
              <div className="w-12 h-12 mb-6 flex items-center justify-center border border-honda-red/30 group-hover:border-honda-red transition-colors duration-300">
                <svg className="w-6 h-6 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17L17.25 21A2.582 2.582 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.582 2.582 0 11-3.688-3.688l6.843-5.521m-4.296-1.589a8.094 8.094 0 018.094-8.094L8.11 7.094m0 0L5.852 9.352m2.258-2.258L18.75 5.25" />
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold mb-3">Expert Technicians</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Factory-trained and certified technicians who understand every detail of your Honda motorcycle.
              </p>
            </div>
            {/* Timely Service */}
            <div className="group relative border border-white/10 hover:border-honda-red/60 transition-colors duration-300 p-8 bg-charcoal/30">
              <span className="absolute top-6 right-6 text-white/10 text-2xl font-bold tracking-tight">03</span>
              <div className="w-12 h-12 mb-6 flex items-center justify-center border border-honda-red/30 group-hover:border-honda-red transition-colors duration-300">
                <svg className="w-6 h-6 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold mb-3">Timely Service</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Scheduled maintenance that keeps your motorcycle in peak condition, preserving performance and value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Center Locations */}
      <section className="pt-10 pb-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding">
          <p className="text-honda-red text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Visit Us
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight mb-12">
            Our Service Centers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {siteConfig.serviceCenters.map((center) => (
              <div key={center.name} className="border border-white/10 p-8">
                <h3 className="text-white text-xl font-bold mb-4">{center.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{center.address}</p>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-white/40 text-xs tracking-wide uppercase mb-2">Service Booking</p>
                  <a
                    href={`tel:${center.phoneRaw}`}
                    className="text-white text-lg font-bold hover:text-honda-red transition-colors duration-300"
                  >
                    {center.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <p className="text-white/40 text-sm tracking-wide uppercase mb-2">Service Hours</p>
            <ul className="space-y-1">
              {siteConfig.serviceHours.map((h) => (
                <li key={h.day} className="flex justify-between max-w-xs">
                  <span className="text-white/50 text-sm">{h.day}</span>
                  <span className="text-white/70 text-sm">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <Link to="/contact" className="btn-primary">
              Book a Service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}