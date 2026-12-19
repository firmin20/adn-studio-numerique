import React, { useState, useEffect } from 'react';
import { PRODUCT } from '../config/product';
import { ArrowRight } from 'lucide-react';

interface StickyMobileCTAProps {
  onOpenCheckout: () => void;
  isOfferExpired: boolean;
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({
  onOpenCheckout,
  isOfferExpired,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Afficher uniquement après avoir dépassé la première partie du Hero (> 280px)
      setIsVisible(window.scrollY > 280);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentPrice = isOfferExpired ? PRODUCT.regularPrice : PRODUCT.launchPrice;

  if (!isVisible) return null;

  return (
    <div
      className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0d0e17]/95 backdrop-blur-md border-t border-neutral-800/90 pt-2.5 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl shadow-black"
      style={{ touchAction: 'manipulation' }}
    >
      <div className="max-w-md mx-auto flex items-center justify-between gap-2.5">
        {/* Price & info */}
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-[11px] font-bold text-neutral-300 truncate font-display leading-tight">
            Formation IA Complète
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              {currentPrice.toLocaleString('fr-FR')} <span className="text-[10px] text-purple-400 font-bold">FCFA</span>
            </span>
            {!isOfferExpired && (
              <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/70 border border-emerald-500/20 px-1 py-0.2 rounded leading-none">
                -50%
              </span>
            )}
          </div>
        </div>

        {/* CTA Button: 48px minimum touch target height per WCAG standards */}
        <button
          onClick={onOpenCheckout}
          className="flex-shrink-0 min-h-[48px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white text-xs font-bold shadow-lg shadow-violet-900/40 flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer select-none"
          aria-label={`Obtenir la formation au tarif de ${currentPrice.toLocaleString('fr-FR')} FCFA`}
        >
          <span className="leading-none whitespace-nowrap">Obtenir ma formation</span>
          <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
        </button>
      </div>
    </div>
  );
};
