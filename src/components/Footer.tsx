import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="container-premium section-padding py-8">
        <div className="flex flex-col items-center text-center gap-3 md:gap-4">
          <p className="text-white text-sm md:text-base font-semibold tracking-tight">
            {siteConfig.brandName}
          </p>
          <p className="text-white/50 text-[10px] sm:text-xs md:text-sm font-medium leading-tight">
            An Authorised Honda BigWing Dealership operated by{' '}
            <span className="text-honda-red font-medium">{siteConfig.dealerName}</span>
          </p>
          <p className="text-white/20 text-[10px] md:text-xs tracking-wide">
            (c) {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}