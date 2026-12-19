import SEO from '../components/SEO';
import { siteConfig } from '../data/siteConfig';

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact | Honda BigWing Vizag"
        description="Contact Honda BigWing Vizag for test rides, service bookings, and inquiries. Visit our showroom in Rushikonda, Visakhapatnam or call us today."
        keywords="Honda BigWing Vizag contact, motorcycle dealership Visakhapatnam, test ride booking, Honda showroom Vizag"
      />

      {/* Header */}
      <section className="pt-32 pb-10 bg-charcoal-dark">
        <div className="container-premium section-padding">
          <p className="text-white/60 text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="text-white text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Contact Us
          </h1>
          <p className="text-white/90 text-sm md:text-base font-semibold tracking-wide mb-4">
            {siteConfig.brandName} · Authorised Honda Dealer by{' '}
            <span className="text-honda-red font-bold uppercase tracking-wide">{siteConfig.dealerName}</span>
          </p>
          <p className="text-white/50 text-lg max-w-2xl">
            Book a test ride, schedule a service, or simply visit us. We are here to help you find your perfect ride.
          </p>
        </div>
      </section>

      {/* Contact Info + Map */}
      <section className="pt-10 pb-20 bg-charcoal-dark border-t border-white/5">
        <div className="container-premium section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Details */}
            <div>
              <div className="space-y-10">
                {/* Branches */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <svg className="w-5 h-5 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.7a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-white/40 text-sm tracking-wide uppercase">Our Locations</p>
                  </div>
                  <div className="space-y-6">
                    {siteConfig.branches.map((branch) => (
                      <div key={branch.name}>
                        <p className="text-white font-semibold text-base mb-1">{branch.name}</p>
                        <p className="text-white/50 text-sm leading-relaxed mb-1">{branch.address}</p>
                        <a href={`tel:${branch.phoneRaw}`} className="text-white/70 text-sm hover:text-honda-red transition-colors duration-300">
                          {branch.phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-5 h-5 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.137a11.042 11.042 0 005.516 5.516l1.137-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <p className="text-white/40 text-sm tracking-wide uppercase">Phone</p>
                  </div>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="text-white text-lg hover:text-honda-red transition-colors duration-300"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                {/* WhatsApp */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-5 h-5 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 14.926 3 13.535 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <p className="text-white/40 text-sm tracking-wide uppercase">WhatsApp</p>
                  </div>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-lg hover:text-honda-red transition-colors duration-300"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                {/* Email */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-5 h-5 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <p className="text-white/40 text-sm tracking-wide uppercase">Email</p>
                  </div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-white text-lg hover:text-honda-red transition-colors duration-300"
                  >
                    {siteConfig.email}
                  </a>
                </div>

                {/* Sales Hours */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-5 h-5 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-white/40 text-sm tracking-wide uppercase">Sales Hours</p>
                  </div>
                  <ul className="space-y-2">
                    {siteConfig.hours.map((h) => (
                      <li key={h.day} className="flex justify-between max-w-sm">
                        <span className="text-white/50 text-sm">{h.day}</span>
                        <span className="text-white/80 text-sm">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Hours */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-5 h-5 text-honda-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-white/40 text-sm tracking-wide uppercase">Service Hours</p>
                  </div>
                  <ul className="space-y-2">
                    {siteConfig.serviceHours.map((h) => (
                      <li key={h.day} className="flex justify-between max-w-sm">
                        <span className="text-white/50 text-sm">{h.day}</span>
                        <span className="text-white/80 text-sm">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-10 pt-10 border-t border-white/5">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Hello BigWing Vizag, I would like to book a test ride.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book a Test Ride
                </a>
              </div>
            </div>

            {/* Maps — one per branch */}
            <div className="space-y-6">
              {siteConfig.branches.map((branch) => (
                <div
                  key={branch.name}
                  className="border border-white/10 overflow-hidden bg-charcoal-light"
                >
                  <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-white/10">
                    <div className="min-w-0">
                      <p className="text-white text-sm font-semibold">{branch.name}</p>
                      <p className="text-white/40 text-xs leading-relaxed mt-0.5">
                        {branch.address}
                      </p>
                    </div>
                    <a
                      href={branch.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-honda-red text-xs font-semibold uppercase tracking-wide hover:underline"
                    >
                      Directions
                    </a>
                  </div>
                  <iframe
                    src={branch.mapEmbedUrl}
                    width="100%"
                    height="260"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${branch.name} location`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}