export default function ComingSoonCard() {
  return (
    <div className="block">
      <div className="relative overflow-hidden bg-charcoal-light aspect-[4/3] flex flex-col items-center justify-center text-center px-6 border border-white/10">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(circle at center, #ffffff 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <span className="relative text-honda-red text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          New Arrival
        </span>
        <h3 className="relative text-white text-2xl md:text-3xl font-bold tracking-tight mb-2">
          Coming Soon
        </h3>
        <p className="relative text-white/40 text-sm max-w-[16rem]">
          Something legendary is on its way to Vizag.
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <span className="text-white/40 text-sm">Stay Tuned</span>
        <span className="flex items-center gap-2 text-honda-red text-sm font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-honda-red animate-pulse" />
          Incoming
        </span>
      </div>
    </div>
  );
}
