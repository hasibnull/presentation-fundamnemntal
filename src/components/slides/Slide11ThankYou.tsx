import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide11ThankYouProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide11ThankYou: React.FC<Slide11ThankYouProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <div className="col-span-12 pointer-events-auto w-full h-full flex flex-col items-center justify-center select-none py-12 px-6">
      <div
        className="transition-all duration-700 ease-out"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.97)',
        }}
      >
        {/* Subtle, refined Apple-inspired glass panel with generous negative space */}
        <div className="apple-glass-card px-12 sm:px-20 md:px-28 py-10 sm:py-14 md:py-16 rounded-3xl border-white/15 shadow-[0_16px_50px_rgba(0,0,0,0.45)] text-center relative overflow-hidden group hover:border-white/25 transition-all duration-500">
          {/* Subtle top ambient glow hairline */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 opacity-70" />

          {/* Prominent centered headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white">
            <span className="bg-gradient-to-r from-blue-200 via-white to-cyan-200 bg-clip-text text-transparent">
              Thank You
            </span>
          </h1>
        </div>
      </div>
    </div>
  );
};
