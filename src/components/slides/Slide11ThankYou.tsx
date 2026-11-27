import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

const CAT_CHILLING_GIF =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795789329/Cat_Chilling_GIF_i0if3h.gif';

const CAT_STICKERS = [
  { id: 1, rotate: -14, yOffset: 8, scale: 0.9, flip: false, delay: 120 },
  { id: 2, rotate: 9, yOffset: -6, scale: 1.05, flip: true, delay: 180 },
  { id: 3, rotate: -6, yOffset: 10, scale: 0.95, flip: false, delay: 240 },
  { id: 4, rotate: 12, yOffset: -8, scale: 1.12, flip: true, delay: 300 },
  { id: 5, rotate: -4, yOffset: 4, scale: 1.18, flip: false, delay: 360 },
  { id: 6, rotate: 11, yOffset: -7, scale: 1.08, flip: true, delay: 420 },
  { id: 7, rotate: -10, yOffset: 9, scale: 0.96, flip: false, delay: 480 },
  { id: 8, rotate: 7, yOffset: -5, scale: 1.04, flip: true, delay: 540 },
  { id: 9, rotate: -13, yOffset: 7, scale: 0.9, flip: false, delay: 600 },
];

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
    <div className="col-span-12 pointer-events-auto w-full h-full flex flex-col items-center justify-center select-none py-6 px-4 sm:px-8 gap-6 sm:gap-8">
      <div
        className="transition-all duration-700 ease-out"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.97)',
        }}
      >
        {/* Subtle, refined Apple-inspired glass panel with generous negative space */}
        <div className="apple-glass-card px-12 sm:px-20 md:px-28 py-9 sm:py-12 md:py-14 rounded-3xl border-white/15 shadow-[0_16px_50px_rgba(0,0,0,0.45)] text-center relative overflow-hidden group hover:border-white/25 transition-all duration-500">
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

      {/* Playful chilling cat sticker cluster below Thank You */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 max-w-5xl px-2">
        {CAT_STICKERS.map((sticker) => (
          <div
            key={sticker.id}
            className="transition-all duration-500 ease-out hover:scale-125 hover:z-20 cursor-pointer"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted
                ? `translateY(${sticker.yOffset}px) rotate(${sticker.rotate}deg) scale(${sticker.scale})`
                : `translateY(${sticker.yOffset + 24}px) rotate(${sticker.rotate * 1.5}deg) scale(0.6)`,
              transitionDelay: reducedMotion ? '0ms' : `${sticker.delay}ms`,
            }}
          >
            <div className="p-1.5 sm:p-2 rounded-2xl bg-white/95 shadow-[0_8px_22px_rgba(0,0,0,0.55)] ring-2 ring-white/80">
              <img
                src={CAT_CHILLING_GIF}
                alt="Chilling cat sticker"
                draggable={false}
                className={`w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain rounded-xl ${
                  sticker.flip ? '-scale-x-100' : ''
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
