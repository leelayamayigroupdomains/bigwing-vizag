import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function FloatingButtons() {
  const [hideOnFooter, setHideOnFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setHideOnFooter(entry.isIntersecting),
      { rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`on-dark fixed bottom-6 right-6 z-40 flex flex-col gap-3 lg:hidden transition-all duration-300 ${
        hideOnFooter ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-black/30 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.262l-.999 3.648 3.978-1.609zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>

      {/* Phone */}
      <a
        href={`tel:${siteConfig.phoneRaw}`}
        className="w-14 h-14 rounded-full bg-honda-red flex items-center justify-center shadow-lg shadow-black/30 transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Call"
      >
        <svg className="w-6 h-6 text-[rgb(var(--on-accent))]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.487 17.14l-4.065-3.696a1.001 1.001 0 00-1.391.043l-2.393 2.461c-.576-.11-1.734-.471-2.926-1.66-1.192-1.188-1.553-2.349-1.66-2.926l2.459-2.394a1 1 0 00.043-1.391L6.859 3.514a1 1 0 00-1.391-.087l-2.17 1.861a1 1 0 00-.291.649c-.015.25-.301 6.172 4.291 10.766C11.783 20.535 16.748 21 18.099 21c.202 0 .326-.006.359-.008a.998.998 0 00.648-.291l1.86-2.17a1 1 0 00-.086-1.391z" />
        </svg>
      </a>
    </div>
  );
}
