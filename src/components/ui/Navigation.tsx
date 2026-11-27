import React from 'react';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
}) => {
  const maxSlideId = totalSlides > 1 ? totalSlides - 1 : 10;
  const currentFormatted = currentSlide === 0 ? '0.1' : String(currentSlide).padStart(2, '0');
  const totalFormatted = String(maxSlideId).padStart(2, '0');
  const progressPercent = currentSlide === 0 ? 5 : (currentSlide / maxSlideId) * 100;
  const isPrevDisabled = currentSlide === 0;
  const isNextDisabled = currentSlide >= maxSlideId;

  return (
    <footer className="shrink-0 relative z-50 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] pb-[clamp(12px,min(2vw,3.2vh),36px)] pt-[clamp(6px,min(1vw,1.6vh),18px)] flex items-center justify-between select-none pointer-events-auto">
      {/* Left: Slide counter + electric blue progress bar */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="text-xs sm:text-[13px] font-mono tracking-widest text-zinc-400 tabular-nums apple-glass-pill px-2.5 py-1 rounded-lg">
          <span className="text-white font-semibold">{currentFormatted}</span>
          <span className="mx-1.5 text-zinc-600">/</span>
          <span className="text-zinc-400">{totalFormatted}</span>
        </div>

        {/* Sleek Apple Glass Indicator Bar */}
        <div className="w-16 sm:w-24 h-[3px] bg-white/[0.08] relative overflow-hidden rounded-full backdrop-blur-sm">
          <div
            className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-500 ease-out rounded-full shadow-[0_0_8px_rgba(56,189,248,0.7)]"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Right: Navigation Controls with Consistent Apple Frosted Glass Prev & Next Buttons */}
      <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-[13px] font-mono tracking-widest">
        <button
          onClick={onPrev}
          disabled={isPrevDisabled}
          className={`transition-all duration-300 flex items-center gap-2 px-4 py-2 rounded-full border ${
            isPrevDisabled
              ? 'opacity-25 cursor-not-allowed border-white/10 text-zinc-500 pointer-events-none'
              : 'apple-glass-pill hover:bg-white/[0.12] border-white/20 hover:border-white/35 text-white font-medium shadow-lg hover:shadow-cyan-500/15 active:scale-95 cursor-pointer'
          }`}
          title={isPrevDisabled ? 'First slide' : 'Previous (←)'}
        >
          <span>←</span>
          <span>Prev</span>
        </button>

        {!isNextDisabled && (
          <button
            onClick={onNext}
            className="transition-all duration-300 flex items-center gap-2 px-5 py-2 rounded-full border apple-glass-pill hover:bg-white/[0.12] border-white/20 hover:border-white/35 text-white font-medium shadow-lg hover:shadow-cyan-500/15 active:scale-95 cursor-pointer"
            title="Next (→ / Space)"
          >
            <span>Next</span>
            <span>→</span>
          </button>
        )}
      </div>
    </footer>
  );
};
