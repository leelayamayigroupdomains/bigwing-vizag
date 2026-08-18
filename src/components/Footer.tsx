export default function Footer() {
  return (
    <footer className="bg-charcoal-dark border-t border-white/5">
      <div className="container-premium section-padding py-12">
        <div className="flex flex-col items-center text-center gap-4">
          <img src="/BigwingLogo.png" alt="BigWing Logo" className="h-12 w-auto border-0 outline-none ring-0" />
          <p className="text-white/30 text-xs tracking-wide">
            (c) {new Date().getFullYear()} Honda BigWing Vizag. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}