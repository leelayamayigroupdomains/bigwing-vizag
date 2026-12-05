import { useEffect, useCallback } from 'react';
import type { Motorcycle } from '../data/motorcycles';

function formatInr(n: number): string {
  return n.toLocaleString('en-IN');
}

interface PricingModalProps {
  motorcycle: Motorcycle;
  onClose: () => void;
}

export default function PricingModal({ motorcycle, onClose }: PricingModalProps) {
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const breakdown = motorcycle.priceBreakdown;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Pricing details for ${motorcycle.name}`}
    >
      {/* Backdrop — closes on click */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={handleBackdropClick}
      />

      {/* Floating card */}
      <div
        className="relative z-10 w-full max-w-md md:max-w-lg bg-charcoal-light rounded-xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-white text-lg font-bold tracking-tight">
            {motorcycle.name}
          </h3>
          <span className="text-honda-red text-xs font-semibold tracking-wider uppercase">
            On-Road Price
          </span>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white transition-colors"
            aria-label="Close pricing card"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto max-h-[70vh] px-6 py-4">
          <p className="text-white/40 text-sm mb-4 text-center leading-relaxed">
            Ex-showroom prices for Visakhapatnam. The on-road price includes road tax, registration, insurance, accessories and extended warranty.
          </p>

          {breakdown ? (
            <div className="space-y-3">
              {breakdown.map((row, i) => (
                <div key={i} className="border border-white/10 rounded-lg overflow-hidden">
                  <div className="bg-charcoal-dark px-4 py-3 border-b border-white/10">
                    <span className="text-white text-sm font-semibold">{row.variant}</span>
                  </div>
                  <div className="divide-y divide-white/5">
                    {([
                      ['Ex-Showroom', row.exShowroom],
                      ['Road Tax', row.roadTax],
                      ['Registration', row.regCharges],
                      ['Insurance (1yr Full Cov+4yrs TP)', row.insurance],
                      ['Accessories', row.accessories],
                      ['Extended Warranty', row.extendedWarranty],
                    ] as [string, number][]).map(([label, val]) => (
                      <div
                        key={label}
                        className="px-4 py-3 flex justify-between text-sm"
                      >
                        <span className="text-white/50">{label}</span>
                        <span className="text-white font-medium text-right">
                          Rs. {formatInr(val)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white/5 px-4 py-3 border-t border-white/10">
                    <div className="flex justify-between text-sm font-bold text-white">
                      <span>Total On-Road Price</span>
                      <span>Rs. {formatInr(row.onRoad)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-white/50">
              Detailed pricing breakdown is not available for this variant.
            </div>
          )}

          <p className="text-white/30 text-xs text-center mt-6 leading-relaxed">
            *Prices are indicative and may vary. Please contact the dealership for exact on-road pricing.
          </p>
        </div>
      </div>
    </div>
  );
}
