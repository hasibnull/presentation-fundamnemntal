import React from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface BlankSlideViewProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const BlankSlideView: React.FC<BlankSlideViewProps> = ({
  current,
}) => {
  return (
    <div className="col-span-12 w-full h-full min-h-[clamp(380px,min(68vh,50vw),780px)] relative pointer-events-auto flex flex-col justify-between p-[clamp(16px,min(3vw,4vh),48px)] apple-glass-card rounded-3xl">
      {/* 4 Elegant Corner Frame Crop Marks */}
      <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-white/20 pointer-events-none" />

      {/* Top Header: Minimal Eyebrow & Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-xs sm:text-[13px] 2xl:text-[14px] font-mono text-zinc-500 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400/50" />
          <span>{current.slideNumber} / BLANK PAGE</span>
        </div>
        <span className="text-[10px] sm:text-[11px] 2xl:text-[12px] font-mono text-zinc-600 uppercase tracking-widest">
          INTERMISSION · OPEN CANVAS
        </span>
      </div>

      {/* Center: Serene, Minimal Presence */}
      <div className="my-auto py-12 flex flex-col items-center justify-center text-center select-none pointer-events-none">
        <div className="w-12 h-12 2xl:w-16 2xl:h-16 rounded-full border border-white/10 flex items-center justify-center mb-4 text-zinc-600 bg-white/[0.02]">
          <svg
            className="w-5 h-5 2xl:w-6 2xl:h-6 text-zinc-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="9" x2="15" y2="15" />
            <line x1="15" y1="9" x2="9" y2="15" />
          </svg>
        </div>
        <p className="text-sm sm:text-base 2xl:text-lg font-mono uppercase tracking-[0.25em] text-zinc-500">
          Page {current.slideNumber} — Blank Canvas
        </p>
        <p className="text-xs sm:text-sm text-zinc-600 mt-1 max-w-sm 2xl:max-w-md">
          Speaker pause, open discussion, or notes space
        </p>
      </div>

      {/* Bottom Sub-info */}
      <div className="flex items-center justify-between text-[10px] sm:text-[11px] 2xl:text-[12px] font-mono text-zinc-600 border-t border-white/[0.04] pt-3">
        <span>SESSION NOTES</span>
        <span>SLIDE {current.slideNumber} OF 14</span>
      </div>
    </div>
  );
};
